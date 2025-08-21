
## 🔧 MANUAL DNS CONFIGURATION

### **Step 1: Access Domain Provider**
1. **Login** to your domain provider (where you purchased the domain)
2. **Navigate** to DNS management section
3. **Find** DNS records for suggestlyg4plus.io

### **Step 2: Configure DNS Records**
Add these exact DNS records:

**Record 1: A Record**
- Type: A
- Name: @ (or leave blank)
- Value: 76.76.19.19
- TTL: 3600 (or default)

**Record 2: CNAME Record**
- Type: CNAME
- Name: www
- Value: cname.vercel-dns.com
- TTL: 3600 (or default)

### **Step 3: Remove Conflicting Records**
If you see any existing A or CNAME records for @ or www, remove them first.

### **Step 4: Wait for Propagation**
- **Time**: Up to 48 hours (usually 1-2 hours)
- **Check**: Use nslookup or dig to verify
- **Monitor**: DNS propagation tools

### **Step 5: Add Domain to Vercel**
After DNS propagation:
```bash
# Add root domain
vercel domains add suggestlyg4plus.io

# Add www subdomain
vercel domains add www.suggestlyg4plus.io

# Verify domain
vercel domains verify suggestlyg4plus.io
```

### **Step 6: Verify Configuration**
```bash
# Check DNS resolution
nslookup suggestlyg4plus.io
nslookup www.suggestlyg4plus.io

# Check SSL certificate
curl -I https://suggestlyg4plus.io
curl -I https://www.suggestlyg4plus.io
```

### **Common DNS Providers**
- **Vercel Domains**: Usually auto-configured
- **GoDaddy**: DNS Management → DNS Records
- **Namecheap**: Domain List → Manage → Advanced DNS
- **Google Domains**: DNS → Manage Custom Records
- **Cloudflare**: DNS → Records

### **Troubleshooting**
- **If domain doesn't resolve**: Wait longer for propagation
- **If SSL doesn't work**: Wait for Vercel to provision certificate
- **If www doesn't work**: Ensure CNAME record is correct
- **If still 403 error**: Contact Vercel Support

### **Expected Timeline**
- **DNS Propagation**: 1-48 hours
- **SSL Certificate**: 1-24 hours after DNS
- **Full Configuration**: 24-72 hours total
