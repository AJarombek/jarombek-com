/*
 * DNS and Domain Name Registration for all environments
 * Author: Andrew Jarombek
 * Date: 4/8/2019
 */

provider "aws" {
  region = "us-east-1"
}

terraform {
  required_version = "~> 1.14.5"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 6.75.0"
    }
  }

  backend "s3" {
    bucket  = "andrew-jarombek-terraform-state"
    encrypt = true
    key     = "jarombek-com-infrastructure/route53"
    region  = "us-east-1"
  }
}

#------------------------------
# New AWS Resources for Route53
#------------------------------

resource "aws_route53_zone" "jarombek" {
  name = "jarombek.com."
}

resource "aws_route53_record" "jarombek_mx" {
  name    = "jarombek.com."
  type    = "MX"
  zone_id = aws_route53_zone.jarombek.zone_id
  ttl     = 300

  records = [
    "1 ASPMX.L.GOOGLE.COM.",
    "5 ALT1.ASPMX.L.GOOGLE.COM.",
    "5 ALT2.ASPMX.L.GOOGLE.COM.",
    "10 ALT3.ASPMX.L.GOOGLE.COM.",
    "10 ALT4.ASPMX.L.GOOGLE.COM."
  ]
}

# Only Google sends email with a return path at jarombek.com.  Amazon SES uses mail.jarombek.com, which has its own SPF
# record.
resource "aws_route53_record" "jarombek_spf" {
  name    = "jarombek.com."
  type    = "TXT"
  zone_id = aws_route53_zone.jarombek.zone_id
  ttl     = 300
  records = ["v=spf1 include:_spf.google.com ~all"]
}

# Only Amazon can issue certificates for jarombek.com and its subdomains
resource "aws_route53_record" "jarombek_caa" {
  name    = "jarombek.com."
  type    = "CAA"
  zone_id = aws_route53_zone.jarombek.zone_id
  ttl     = 300
  records = ["0 issue \"amazon.com\""]
}
