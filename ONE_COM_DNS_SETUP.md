# 🚀 ONE.COM DNS Setup for airevenue.pro

## 🎯 **Domain: airevenue.pro (Purchased from one.com)**

Your SUGGESTLY ELITE platform will be accessible at **https://airevenue.pro** once DNS is configured!

## 📋 **One.com DNS Configuration Steps**

### **Step 1: Access One.com DNS Settings**

1. **Login to One.com**: Go to https://one.com
2. **Access Control Panel**: Click on your domain `airevenue.pro`
3. **DNS Settings**: Navigate to "DNS Settings" or "DNS Management"
4. **Edit DNS Records**: Look for "DNS Records" or "Manage DNS"

### **Step 2: Configure DNS Records for DigitalOcean**

#### **Option A: Use DigitalOcean Nameservers (Recommended)**

1. **Change Nameservers**:
   - In One.com control panel, find "Nameservers" or "DNS Servers"
   - Change from One.com nameservers to DigitalOcean nameservers:
     ```
     ns1.digitalocean.com
     ns2.digitalocean.com
     ns3.digitalocean.com
     ```
   - Save changes

2. **Add Domain to DigitalOcean**:
   - Go to DigitalOcean Dashboard → Networking → Domains
   - Click "Add Domain"
   - Enter: `airevenue.pro`
   - Click "Create Domain"

#### **Option B: Use One.com DNS with Custom Records**

If you prefer to keep One.com nameservers, add these records:

1. **Add A Record**:

   ```
   Type: A
   Name: @ (or leave blank)
   Value: [Your DigitalOcean App IP - will be provided after deployment]
   TTL: 3600 (or 1 hour)
   ```

2. **Add CNAME Record**:
   ```
   Type: CNAME
   Name: www
   Value: [Your DigitalOcean App URL - will be provided after deployment]
   TTL: 3600 (or 1 hour)
   ```

### **Step 3: One.com Specific Instructions**

#### **Finding DNS Settings in One.com**:

1. **Login**: https://one.com
2. **My Products**: Click on "My Products"
3. **Domain Management**: Find `airevenue.pro`
4. **DNS Settings**: Look for:
   - "DNS Settings"
   - "DNS Management"
   - "Manage DNS"
   - "DNS Records"

#### **One.com Interface Locations**:

- **Nameservers**: Usually under "Domain Settings" or "Advanced Settings"
- **DNS Records**: Under "DNS Management" or "DNS Settings"
- **TTL Settings**: May be called "Time to Live" or "TTL"

## 🔧 **Step-by-Step One.com Configuration**

### **Method 1: Nameserver Change (Easiest)**

1. **Login to One.com**:
   - Go to https://one.com
   - Enter your login credentials

2. **Access Domain Settings**:
   - Click on "My Products"
   - Find `airevenue.pro`
   - Click "Manage" or "Settings"

3. **Change Nameservers**:
   - Look for "Nameservers" or "DNS Servers"
   - Change from One.com servers to:
     ```
     ns1.digitalocean.com
     ns2.digitalocean.com
     ns3.digitalocean.com
     ```
   - Save changes

4. **Wait for Propagation**:
   - DNS changes can take 24-48 hours
   - Usually works within 1-2 hours

### **Method 2: Custom DNS Records**

1. **Keep One.com Nameservers**:
   - Don't change the nameservers
   - Use One.com's DNS management

2. **Add A Record**:
   - Type: A
   - Name: @ (or leave blank for root domain)
   - Value: [DigitalOcean App IP]
   - TTL: 3600

3. **Add CNAME Record**:
   - Type: CNAME
   - Name: www
   - Value: [DigitalOcean App URL]
   - TTL: 3600

## 🎯 **Expected Timeline**

| Step               | Duration     | Notes             |
| ------------------ | ------------ | ----------------- |
| Nameserver Change  | 5 minutes    | One.com interface |
| DNS Propagation    | 1-24 hours   | Usually 1-2 hours |
| DigitalOcean Setup | 5 minutes    | After propagation |
| SSL Certificate    | 5-10 minutes | Automatic         |

## 🔍 **Verification Steps**

### **Check DNS Propagation**:

1. **Online Tools**:
   - https://www.whatsmydns.net
   - https://dnschecker.org
   - Enter: `airevenue.pro`

2. **Command Line**:
   ```bash
   nslookup airevenue.pro
   dig airevenue.pro
   ```

### **Expected Results**:

- **Nameserver Method**: Should show DigitalOcean nameservers
- **Custom Records Method**: Should resolve to your app IP

## 🚨 **One.com Specific Troubleshooting**

### **Common Issues**:

1. **Can't Find DNS Settings**:
   - Look for "Advanced Settings" or "Domain Settings"
   - Contact One.com support if needed

2. **Nameserver Change Not Working**:
   - Wait 24-48 hours for full propagation
   - Check with online DNS tools

3. **TTL Settings**:
   - One.com may have different TTL options
   - Choose the lowest available (usually 3600 or 1 hour)

### **One.com Support**:

- **Support URL**: https://help.one.com
- **Live Chat**: Available in One.com control panel
- **Email Support**: support@one.com

## 🎉 **After DNS Configuration**

### **Next Steps**:

1. **Deploy to DigitalOcean** (if not already done)
2. **Add Domain to App**: In DigitalOcean app settings
3. **Wait for SSL**: Automatic certificate provisioning
4. **Test**: Visit https://airevenue.pro

### **Success Indicators**:

- ✅ Domain resolves to your app
- ✅ SSL certificate active
- ✅ Site loads correctly
- ✅ All features working

## 💰 **Cost Information**

### **One.com Domain Costs**:

- **airevenue.pro**: Already purchased
- **DNS Management**: Usually included
- **SSL Certificate**: Free with DigitalOcean

### **DigitalOcean Costs**:

- **App Platform**: $5/month (Basic XS)
- **Free Credit**: $200 (covers 40 months)
- **Effective Cost**: $0 for first 40 months

---

**🚀 Your airevenue.pro domain from One.com is ready to be connected to your SUGGESTLY ELITE platform!**

**Next Action**: Configure DNS records in One.com control panel, then deploy to DigitalOcean.
