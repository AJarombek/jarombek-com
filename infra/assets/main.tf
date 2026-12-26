/**
 * Assets for the website located on an S3 bucket.  The S3 bucket has the domain asset.jarombek.com
 * Author: Andrew Jarombek
 * Date: 10/3/2018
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
    key     = "jarombek-com-infrastructure/jarombek-com-assets"
    region  = "us-east-1"
  }
}

locals {
  terraform_tag = "jarombek-com-infrastructure/jarombek-com-assets"

  # Content types by file extension.
  content_types = {
    eot  = "font/otf"
    gif  = "image/gif"
    jpg  = "image/jpeg"
    otf  = "font/otf"
    png  = "image/png"
    svg  = "image/svg+xml"
    ttf  = "font/ttf"
    woff = "font/woff"
  }
}

#-----------------------
# Existing AWS Resources
#-----------------------

data "aws_acm_certificate" "wildcard-jarombek-com-cert" {
  domain = "*.jarombek.com"
}

data "aws_cloudfront_response_headers_policy" "cors_security_headers" {
  name = "Managed-CORS-and-SecurityHeadersPolicy"
}

data "aws_route53_zone" "jarombek" {
  name = "jarombek.com."
}

#--------------------------------------
# New AWS Resources for S3 & CloudFront
#--------------------------------------

resource "aws_s3_bucket" "asset-jarombek" {
  bucket = "asset.jarombek.com"

  tags = {
    Name        = "asset.jarombek.com"
    Environment = "all"
    Application = "jarombek-com"
    Terraform   = local.terraform_tag
  }
}

resource "aws_s3_bucket_website_configuration" "asset-jarombek" {
  bucket = aws_s3_bucket.asset-jarombek.id

  index_document {
    suffix = "jarombek.png"
  }

  error_document {
    key = "jarombek.png"
  }
}

resource "aws_s3_bucket_cors_configuration" "asset-jarombek" {
  bucket = aws_s3_bucket.asset-jarombek.id

  cors_rule {
    allowed_methods = ["GET"]
    allowed_origins = ["*"]
    allowed_headers = ["*"]
  }

  cors_rule {
    allowed_methods = ["POST", "PUT", "DELETE", "HEAD"]
    allowed_origins = ["https://jarombek.com"]
    allowed_headers = ["*"]
  }
}

resource "aws_s3_bucket_policy" "asset-jarombek" {
  bucket = aws_s3_bucket.asset-jarombek.id
  policy = data.aws_iam_policy_document.asset-jarombek.json
}

data "aws_iam_policy_document" "asset-jarombek" {
  statement {
    sid = "CloudfrontOAI"

    principals {
      identifiers = [aws_cloudfront_origin_access_identity.origin-access-identity.iam_arn]
      type        = "AWS"
    }

    actions = ["s3:GetObject", "s3:ListBucket"]
    resources = [
      aws_s3_bucket.asset-jarombek.arn,
      "${aws_s3_bucket.asset-jarombek.arn}/*"
    ]
  }
}

resource "aws_s3_bucket_public_access_block" "asset-jarombek" {
  bucket = aws_s3_bucket.asset-jarombek.id

  block_public_acls       = true
  block_public_policy     = true
  restrict_public_buckets = true
  ignore_public_acls      = true
}

resource "aws_cloudfront_distribution" "asset-jarombek-distribution" {
  origin {
    domain_name = aws_s3_bucket.asset-jarombek.bucket_regional_domain_name
    origin_id   = "origin-bucket-${aws_s3_bucket.asset-jarombek.id}"

    s3_origin_config {
      origin_access_identity = aws_cloudfront_origin_access_identity.origin-access-identity.cloudfront_access_identity_path
    }
  }

  # Whether the cloudfront distribution is enabled to accept user requests
  enabled = true

  # Which HTTP version to use for requests
  http_version = "http2"

  # Whether the cloudfront distribution can use ipv6
  is_ipv6_enabled = true

  comment             = "asset.jarombek.com CloudFront Distribution"
  default_root_object = "jarombek.png"

  # Extra CNAMEs for this distribution
  aliases = ["asset.jarombek.com"]

  # The pricing model for CloudFront
  price_class = "PriceClass_100"

  default_cache_behavior {
    # Which HTTP verbs CloudFront processes
    allowed_methods = ["HEAD", "GET"]

    # Which HTTP verbs CloudFront caches responses to requests
    cached_methods = ["HEAD", "GET"]

    forwarded_values {
      cookies {
        forward = "none"
      }
      query_string = false
    }

    target_origin_id = "origin-bucket-${aws_s3_bucket.asset-jarombek.id}"

    # Fonts are requested from other domains, so the responses need CORS headers
    response_headers_policy_id = data.aws_cloudfront_response_headers_policy.cors_security_headers.id

    # Whether CloudFront compresses files, such as fonts
    compress = true

    # Which protocols to use when accessing items from CloudFront
    viewer_protocol_policy = "redirect-to-https"

    # Determines the amount of time an object exists in the CloudFront cache
    min_ttl     = 0
    default_ttl = 3600
    max_ttl     = 86400
  }

  restrictions {
    geo_restriction {
      restriction_type = "none"
    }
  }

  # The SSL certificate for CloudFront
  viewer_certificate {
    acm_certificate_arn      = data.aws_acm_certificate.wildcard-jarombek-com-cert.arn
    minimum_protocol_version = "TLSv1.2_2021"
    ssl_support_method       = "sni-only"
  }

  tags = {
    Name        = "asset-jarombek-com-cloudfront"
    Environment = "production"
    Application = "jarombek-com"
    Terraform   = local.terraform_tag
  }
}

resource "aws_cloudfront_origin_access_identity" "origin-access-identity" {
  comment = "asset.jarombek.com origin access identity"
}

resource "aws_route53_record" "asset-jarombek-a" {
  name    = "asset.jarombek.com."
  type    = "A"
  zone_id = data.aws_route53_zone.jarombek.zone_id

  alias {
    evaluate_target_health = false
    name                   = aws_cloudfront_distribution.asset-jarombek-distribution.domain_name
    zone_id                = aws_cloudfront_distribution.asset-jarombek-distribution.hosted_zone_id
  }
}

/*
 * S3 Bucket Contents
 */

/*
 * Root Directory
 */

# Every file in asset/, at its path under asset/.
resource "aws_s3_object" "asset" {
  for_each = fileset("${path.module}/asset", "**")

  bucket       = aws_s3_bucket.asset-jarombek.id
  key          = each.value
  source       = "asset/${each.value}"
  etag         = filemd5("${path.cwd}/asset/${each.value}")
  content_type = local.content_types[regex("[^.]+$", each.value)]
}

/*
 * Fonts Directory
 */

/*
 * Posts Directory
 */

# In the short term, know that I love being here for you in whatever capacity you feel I can be.
# I also love all the support you give me, it truly does help me.
# If there are any more ways I can be there for you, just have someone let me know.

/*
 * Logos Directory
 */

