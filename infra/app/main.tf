/**
 * S3 and CloudFront infrastructure for the jarombek.com website.
 * Author: Andrew Jarombek
 * Date: 12/22/2026
 */

provider "aws" {
  region = "us-east-1"
}

terraform {
  required_version = "~> 1.17.3"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 6.75.0"
    }
  }

  backend "s3" {
    bucket  = "andrew-jarombek-terraform-state"
    encrypt = true
    key     = "jarombek-com/infra/app"
    region  = "us-east-1"
  }
}

locals {
  domains = toset(["jarombek.com", "www.jarombek.com"])

  tags = {
    Application = "jarombek-com"
    Environment = "production"
    Terraform   = "jarombek-com/infra/app"
  }
}

data "aws_route53_zone" "jarombek_com" {
  name         = "jarombek.com."
  private_zone = false
}

data "aws_cloudfront_cache_policy" "caching_optimized" {
  name = "Managed-CachingOptimized"
}

#----------------
# ACM Certificate
#----------------

# CloudFront distributions only support a single certificate, so it must cover both domains.
resource "aws_acm_certificate" "website" {
  domain_name               = "jarombek.com"
  subject_alternative_names = ["www.jarombek.com"]
  validation_method         = "DNS"
  tags                      = local.tags

  lifecycle {
    create_before_destroy = true
  }
}

# The validation record for jarombek.com is the same for every certificate, and already exists in ../acm.
resource "aws_route53_record" "www_cert_validation" {
  for_each = {
    for option in aws_acm_certificate.website.domain_validation_options : option.domain_name => option
    if option.domain_name == "www.jarombek.com"
  }

  zone_id = data.aws_route53_zone.jarombek_com.zone_id
  name    = each.value.resource_record_name
  type    = each.value.resource_record_type
  records = [each.value.resource_record_value]
  ttl     = 60
}

resource "aws_acm_certificate_validation" "website" {
  certificate_arn = aws_acm_certificate.website.arn
  depends_on      = [aws_route53_record.www_cert_validation]
}

#----------
# S3 Bucket
#----------

resource "aws_s3_bucket" "website" {
  bucket = "jarombek.com"
  tags   = local.tags
}

resource "aws_s3_bucket_public_access_block" "website" {
  bucket = aws_s3_bucket.website.id

  block_public_acls       = true
  block_public_policy     = true
  restrict_public_buckets = true
  ignore_public_acls      = true
}

resource "aws_s3_bucket_policy" "website" {
  bucket = aws_s3_bucket.website.id
  policy = data.aws_iam_policy_document.website.json
}

data "aws_iam_policy_document" "website" {
  # Without ListBucket, S3 responds to requests for missing files with a 403 instead of a 404.
  statement {
    actions   = ["s3:GetObject", "s3:ListBucket"]
    resources = [aws_s3_bucket.website.arn, "${aws_s3_bucket.website.arn}/*"]

    principals {
      type        = "Service"
      identifiers = ["cloudfront.amazonaws.com"]
    }

    condition {
      test     = "StringEquals"
      variable = "AWS:SourceArn"
      values   = [aws_cloudfront_distribution.website.arn]
    }
  }
}

#------------------------
# CloudFront Distribution
#------------------------

resource "aws_cloudfront_origin_access_control" "website" {
  name                              = "jarombek-com"
  origin_access_control_origin_type = "s3"
  signing_behavior                  = "always"
  signing_protocol                  = "sigv4"
}

resource "aws_cloudfront_response_headers_policy" "website" {
  name = "jarombek-com"

  security_headers_config {
    content_security_policy {
      override = true
      content_security_policy = join("; ", [
        "default-src 'none'",
        "script-src 'self' https://www.googletagmanager.com",
        # styled-components, charts and math notation use inline styles
        "style-src 'self' 'unsafe-inline'",
        "font-src 'self' https://asset.jarombek.com",
        "img-src 'self' data: https://asset.jarombek.com https://*.google-analytics.com https://*.googletagmanager.com",
        "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com",
        "base-uri 'none'",
        "form-action 'none'",
        "frame-ancestors 'self'",
      ])
    }

    content_type_options {
      override = true
    }

    frame_options {
      frame_option = "SAMEORIGIN"
      override     = true
    }

    referrer_policy {
      referrer_policy = "strict-origin-when-cross-origin"
      override        = true
    }

    strict_transport_security {
      access_control_max_age_sec = 31536000
      override                   = true
    }
  }
}

# Pages are rendered by React Router in the browser, so every page is served by index.html.
resource "aws_cloudfront_function" "rewrite_pages" {
  name    = "jarombek-com-rewrite-pages"
  runtime = "cloudfront-js-2.0"
  publish = true
  code    = <<-EOT
    function handler(event) {
      var request = event.request;

      if (!request.uri.includes('.')) {
        request.uri = '/index.html';
      }

      return request;
    }
  EOT
}

resource "aws_cloudfront_distribution" "website" {
  enabled             = true
  comment             = "jarombek.com CloudFront Distribution"
  aliases             = local.domains
  default_root_object = "index.html"
  http_version        = "http2and3"
  is_ipv6_enabled     = true
  price_class         = "PriceClass_100"
  tags                = local.tags

  origin {
    domain_name              = aws_s3_bucket.website.bucket_regional_domain_name
    origin_id                = "website"
    origin_access_control_id = aws_cloudfront_origin_access_control.website.id
  }

  default_cache_behavior {
    target_origin_id           = "website"
    allowed_methods            = ["HEAD", "GET"]
    cached_methods             = ["HEAD", "GET"]
    compress                   = true
    viewer_protocol_policy     = "redirect-to-https"
    cache_policy_id            = data.aws_cloudfront_cache_policy.caching_optimized.id
    response_headers_policy_id = aws_cloudfront_response_headers_policy.website.id

    function_association {
      event_type   = "viewer-request"
      function_arn = aws_cloudfront_function.rewrite_pages.arn
    }
  }

  restrictions {
    geo_restriction {
      restriction_type = "none"
    }
  }

  viewer_certificate {
    acm_certificate_arn      = aws_acm_certificate_validation.website.certificate_arn
    minimum_protocol_version = "TLSv1.2_2021"
    ssl_support_method       = "sni-only"
  }
}

#------------
# DNS Records
#------------

resource "aws_route53_record" "jarombek_com_alias" {
  zone_id = data.aws_route53_zone.jarombek_com.zone_id
  name    = "jarombek.com"
  type    = "A"

  alias {
    name                   = aws_cloudfront_distribution.website.domain_name
    zone_id                = aws_cloudfront_distribution.website.hosted_zone_id
    evaluate_target_health = false
  }
}

resource "aws_route53_record" "www_jarombek_com_alias" {
  zone_id = data.aws_route53_zone.jarombek_com.zone_id
  name    = "www.jarombek.com"
  type    = "A"

  alias {
    name                   = aws_cloudfront_distribution.website.domain_name
    zone_id                = aws_cloudfront_distribution.website.hosted_zone_id
    evaluate_target_health = false
  }
}

#---------------------------
# GitHub Actions Deploy Role
#---------------------------

# Created manually in the AWS console.
data "aws_iam_openid_connect_provider" "github" {
  url = "https://token.actions.githubusercontent.com"
}

# Assumed by the Deploy Website workflow.  Only runs on the main branch can deploy.
resource "aws_iam_role" "github_deploy" {
  name = "jarombek-com-github-deploy"
  tags = local.tags

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect    = "Allow"
        Principal = { Federated = data.aws_iam_openid_connect_provider.github.arn }
        Action    = "sts:AssumeRoleWithWebIdentity"
        Condition = {
          StringEquals = {
            "token.actions.githubusercontent.com:aud" = "sts.amazonaws.com"
            "token.actions.githubusercontent.com:sub" = "repo:AJarombek/jarombek-com:ref:refs/heads/main"
          }
        }
      }
    ]
  })
}

resource "aws_iam_role_policy" "github_deploy" {
  name = "jarombek-com-github-deploy"
  role = aws_iam_role.github_deploy.id

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect   = "Allow"
        Action   = "s3:ListBucket"
        Resource = aws_s3_bucket.website.arn
      },
      {
        Effect   = "Allow"
        Action   = ["s3:GetObject", "s3:PutObject", "s3:DeleteObject"]
        Resource = "${aws_s3_bucket.website.arn}/*"
      },
      {
        Effect   = "Allow"
        Action   = ["cloudfront:CreateInvalidation", "cloudfront:GetInvalidation"]
        Resource = aws_cloudfront_distribution.website.arn
      }
    ]
  })
}

output "distribution_id" {
  value = aws_cloudfront_distribution.website.id
}

output "distribution_domain" {
  value = aws_cloudfront_distribution.website.domain_name
}

output "github_deploy_role_arn" {
  value = aws_iam_role.github_deploy.arn
}
