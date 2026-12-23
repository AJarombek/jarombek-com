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

# Public key that verifies the DKIM signature of email sent by Google.  A string in a TXT record can't be longer than 255
# characters, so the key is split in two.
resource "aws_route53_record" "jarombek_google_dkim" {
  name    = "google._domainkey.jarombek.com."
  type    = "TXT"
  zone_id = aws_route53_zone.jarombek.zone_id
  ttl     = 300
  records = ["v=DKIM1; k=rsa; p=MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA3ALdvMSTYa9GjHcXCCPD5l/6djnYk/kq3e5Nf1CsGYYzazaZ3Gtsrbfy8FEvSYU86ott57FYkGrk0qFB9uZFXoRpd0+7qUkLHrUXfTiG+Vh9ZUby8zKF4/eJUsP6VFHE1NmhkugjVMMA0RlvSTepDe/lCKRiJaXvedPjJ7H/R3E/rsiVmhzG6JZlNHCrVqR26\"\"llv4PM7ud6dZovOT78AjW5Znl+h/PnYINrd///6gc2s5kpYajGaTG2rIsy8BxT/hdoTiULapJfU5cvgbVJTsSyMrNsuH/dRPfQ6hKXYnqWPpkx+jsIeaHk9GsxFTThE+XCCzyO53rUNHvKkbL18gQIDAQAB"]
}

# Mail providers send daily reports about email that claims to be from jarombek.com.  Once they show that all real email
# passes, change the policy to quarantine and then reject.
resource "aws_route53_record" "jarombek_dmarc" {
  name    = "_dmarc.jarombek.com."
  type    = "TXT"
  zone_id = aws_route53_zone.jarombek.zone_id
  ttl     = 300
  records = ["v=DMARC1; p=none; rua=mailto:dmarc@jarombek.com"]
}
