# DNS Configuration Guide for suggestlyg4plus.io

## Overview

This guide provides the DNS configuration needed to set up suggestlyg4plus.io for the SuggestlyG4Plus Elite Business Platform.

## DNS Records Required

### A Records

| Name | Value       | TTL  |
| ---- | ----------- | ---- |
| @    | 76.76.19.19 | 3600 |
| www  | 76.76.19.19 | 3600 |

### CNAME Records

| Name    | Value                | TTL  |
| ------- | -------------------- | ---- |
| api     | cname.vercel-dns.com | 3600 |
| cdn     | cname.vercel-dns.com | 3600 |
| admin   | cname.vercel-dns.com | 3600 |
| app     | cname.vercel-dns.com | 3600 |
| docs    | cname.vercel-dns.com | 3600 |
| blog    | cname.vercel-dns.com | 3600 |
| support | cname.vercel-dns.com | 3600 |

### MX Records (for email)

| Name | Value                   | Priority | TTL  |
| ---- | ----------------------- | -------- | ---- |
| @    | mail.suggestlyg4plus.io | 10       | 3600 |

### TXT Records

| Name     | Value                                  | TTL  |
| -------- | -------------------------------------- | ---- |
| @        | "v=spf1 include:\_spf.google.com ~all" | 3600 |
| \_vercel | "vercel-verification"                  | 3600 |

## Vercel Configuration

1. Add domain in Vercel dashboard
2. Configure environment variables
3. Set up SSL certificates
4. Configure redirects

## SSL Certificate

Vercel will automatically provision SSL certificates for your domain.

## Verification

After setting up DNS records, verify domain ownership:

- Visit: https://suggestlyg4plus.io/domain-verification.html
- Check SSL certificate status
- Test all subdomains

## Support

For DNS issues, contact your domain registrar or Vercel support.
