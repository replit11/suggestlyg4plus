
## 🔍 VERIFICATION COMMANDS

### **Check Domain Status**
```bash
# Check domain resolution
nslookup suggestlyg4plus.io
nslookup www.suggestlyg4plus.io

# Check DNS records
dig suggestlyg4plus.io
dig www.suggestlyg4plus.io

# Check SSL certificate
curl -I https://suggestlyg4plus.io
curl -I https://www.suggestlyg4plus.io
```

### **Check Vercel Configuration**
```bash
# List domains in account
vercel domains ls

# List project domains
vercel project ls

# Check current account
vercel whoami
```

### **Test Application**
```bash
# Test both URLs
curl -I https://suggestlyg4plus.io
curl -I https://www.suggestlyg4plus.io

# Check if AI features work
# Visit the URLs in browser and test:
# - Voice synthesis
# - AI learning
# - Sales enquiry bot
```

### **Expected Results**
- ✅ Domain resolves to Vercel IP
- ✅ SSL certificate active
- ✅ Both URLs work
- ✅ AI features functional
- ✅ No 403 errors
