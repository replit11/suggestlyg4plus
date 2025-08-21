# 🚀 Programmatic Domain Configuration with Vercel SDK

## 📋 **PREREQUISITES**

### **1. Get Your Vercel Token**

1. **Go to**: https://vercel.com/account/tokens
2. **Click**: "Create Token"
3. **Name**: "Domain Configuration"
4. **Scope**: Select "Full Account" or "Project" (suggestlyg4plus)
5. **Copy** the token (you won't see it again!)

### **2. Install Vercel SDK**

```bash
npm install @vercel/sdk
```

### **3. Set Environment Variable**

```bash
# Windows PowerShell
$env:VERCEL_TOKEN="your_token_here"

# Or add to your .env file
echo "VERCEL_TOKEN=your_token_here" >> .env
```

---

## 🎯 **QUICK START**

### **Step 1: Install Dependencies**

```bash
npm install @vercel/sdk
```

### **Step 2: Set Your Token**

Replace `<your_bearer_token_here>` in the script with your actual token, or set the environment variable.

### **Step 3: Run the Script**

```bash
node add-domain-programmatically.js
```

---

## 🔧 **SCRIPT FEATURES**

### **What the Script Does:**

1. ✅ **Adds root domain**: `suggestlyg4plus.io`
2. ✅ **Adds www subdomain**: `www.suggestlyg4plus.io`
3. ✅ **Configures redirects**: www → root
4. ✅ **Verifies configuration**: Lists all domains
5. ✅ **Error handling**: Provides troubleshooting tips

### **Expected Output:**

```
🚀 Starting domain configuration...
📋 Project: suggestlyg4plus
🌐 Domain: suggestlyg4plus.io

1️⃣ Adding root domain...
✅ Root domain added: { name: 'suggestlyg4plus.io', ... }

2️⃣ Adding www subdomain...
✅ WWW subdomain added: { name: 'www.suggestlyg4plus.io', ... }

3️⃣ Configuring redirects...
✅ WWW to root redirect configured

🎉 Domain configuration complete!

📱 Test your domains:
   https://suggestlyg4plus.io
   https://www.suggestlyg4plus.io
```

---

## ⚠️ **TROUBLESHOOTING**

### **Error: "Invalid token"**

- ✅ Check token is correct
- ✅ Ensure token has proper permissions
- ✅ Verify token hasn't expired

### **Error: "Domain not found"**

- ✅ Verify domain is in your Vercel account
- ✅ Check domain is active and not expired
- ✅ Ensure you're using the correct account

### **Error: "Domain already in use"**

- ✅ Check if domain is assigned to another project
- ✅ Remove from other project first
- ✅ Contact Vercel support if needed

### **Error: "Project not found"**

- ✅ Verify project ID is correct
- ✅ Check project exists in your account
- ✅ Ensure token has access to the project

---

## 🎯 **ALTERNATIVE APPROACHES**

### **Option A: Direct API Calls**

If SDK doesn't work, you can use direct API calls:

```bash
curl -X POST "https://api.vercel.com/v9/projects/suggestlyg4plus/domains" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name": "suggestlyg4plus.io"}'
```

### **Option B: Vercel CLI**

```bash
npm install -g vercel
vercel domains add suggestlyg4plus.io
```

### **Option C: Dashboard (Manual)**

- Go to Vercel Dashboard
- Navigate to project settings
- Add domain manually

---

## ✅ **VERIFICATION STEPS**

### **After Running the Script:**

1. **Check Vercel Dashboard**:
   - Go to project settings
   - Verify domains are listed
   - Check status is "Valid Configuration"

2. **Test URLs**:
   - `https://suggestlyg4plus.io`
   - `https://www.suggestlyg4plus.io`

3. **Verify SSL**:
   - Green lock in browser
   - No security warnings

4. **Test Features**:
   - All AI features work
   - No broken links
   - Proper redirects

---

## 🚀 **NEXT STEPS**

### **After Successful Configuration:**

1. **Update your app** to use the new domain
2. **Set up monitoring** for the domain
3. **Configure analytics** for the new domain
4. **Update marketing materials**

### **Long-term Maintenance:**

1. **Monitor domain expiration**
2. **Set up renewal reminders**
3. **Configure email forwarding** if needed
4. **Plan for domain scaling**

---

## 🎉 **SUCCESS METRICS**

### **Technical Success:**

- ✅ Domain resolves to your app
- ✅ SSL certificate active
- ✅ Both URLs work
- ✅ No redirect loops

### **Business Success:**

- ✅ Professional custom domain
- ✅ Brand consistency
- ✅ Better SEO
- ✅ All features working

---

**🚀 Ready to run? Install the SDK and execute the script!**
