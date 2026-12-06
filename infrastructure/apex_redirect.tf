# sebastiansigl.com (without www) redirects to https://www.sebastiansigl.com.
#
# The site runs on Cloudflare Pages. Pages serves an apex domain only when the DNS
# zone is on Cloudflare, and DNS allows no CNAME at the apex. So a CloudFront
# distribution answers for the apex and a function redirects every request.

locals {
  apex_domain = "sebastiansigl.com"
  www_domain  = "www.sebastiansigl.com"
}

# CloudFront reads its certificates from us-east-1.
resource "aws_acm_certificate" "apex" {
  provider = aws.us_east_1

  domain_name       = local.apex_domain
  validation_method = "DNS"

  tags = {
    Name        = "${local.apex_domain} Certificate"
    Environment = "prod"
  }

  lifecycle {
    create_before_destroy = true
  }
}

resource "aws_route53_record" "apex_certificate_validation" {
  for_each = {
    for dvo in aws_acm_certificate.apex.domain_validation_options : dvo.domain_name => {
      name   = dvo.resource_record_name
      record = dvo.resource_record_value
      type   = dvo.resource_record_type
    }
  }

  name    = each.value.name
  records = [each.value.record]
  ttl     = 60
  type    = each.value.type
  zone_id = aws_route53_zone.primary.zone_id
}

# Waits until the certificate is issued, so the distribution can use it.
resource "aws_acm_certificate_validation" "apex" {
  provider = aws.us_east_1

  certificate_arn         = aws_acm_certificate.apex.arn
  validation_record_fqdns = [for record in aws_route53_record.apex_certificate_validation : record.fqdn]
}

resource "aws_cloudfront_function" "apex_redirect" {
  name    = "apex-redirect-to-www"
  runtime = "cloudfront-js-1.0"
  comment = "Redirects ${local.apex_domain} to ${local.www_domain}"
  publish = true
  code    = <<-EOT
    function handler(event) {
      var request = event.request;
      var parts = [];
      for (var name in request.querystring) {
        var entry = request.querystring[name];
        var values = entry.multiValue || [entry];
        for (var i = 0; i < values.length; i++) {
          parts.push(values[i].value === '' ? name : name + '=' + values[i].value);
        }
      }
      var query = parts.length > 0 ? '?' + parts.join('&') : '';
      return {
        statusCode: 301,
        statusDescription: 'Moved Permanently',
        headers: {
          location: { value: 'https://${local.www_domain}' + request.uri + query },
          'cache-control': { value: 'public, max-age=3600' }
        }
      };
    }
  EOT
}

resource "aws_cloudfront_distribution" "apex_redirect" {
  enabled         = true
  is_ipv6_enabled = true
  comment         = "Redirects ${local.apex_domain} to ${local.www_domain}"
  aliases         = [local.apex_domain]
  price_class     = "PriceClass_100"

  # CloudFront requires an origin. The function answers every request, so it is never called.
  origin {
    domain_name = local.www_domain
    origin_id   = "www"

    custom_origin_config {
      http_port              = 80
      https_port             = 443
      origin_protocol_policy = "https-only"
      origin_ssl_protocols   = ["TLSv1.2"]
    }
  }

  default_cache_behavior {
    target_origin_id       = "www"
    viewer_protocol_policy = "allow-all"
    allowed_methods        = ["GET", "HEAD"]
    cached_methods         = ["GET", "HEAD"]

    # AWS managed cache policy "CachingDisabled".
    cache_policy_id = "4135ea2d-6df8-44a3-9df3-4b5a84be39ad"

    function_association {
      event_type   = "viewer-request"
      function_arn = aws_cloudfront_function.apex_redirect.arn
    }
  }

  restrictions {
    geo_restriction {
      restriction_type = "none"
    }
  }

  viewer_certificate {
    acm_certificate_arn      = aws_acm_certificate_validation.apex.certificate_arn
    ssl_support_method       = "sni-only"
    minimum_protocol_version = "TLSv1.2_2021"
  }
}

resource "aws_route53_record" "apex_ipv6" {
  zone_id = aws_route53_zone.primary.zone_id
  name    = ""
  type    = "AAAA"

  alias {
    name                   = aws_cloudfront_distribution.apex_redirect.domain_name
    zone_id                = aws_cloudfront_distribution.apex_redirect.hosted_zone_id
    evaluate_target_health = false
  }
}
