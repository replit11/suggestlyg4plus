const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Starting deployment and domain configuration...\n');

try {
  // Step 1: Build the project
  console.log('📦 Building project...');
  execSync('npm run build', { stdio: 'inherit' });
  console.log('✅ Build completed successfully\n');

  // Step 2: Deploy to Vercel
  console.log('🚀 Deploying to Vercel...');
  execSync('vercel --prod --yes', { stdio: 'inherit' });
  console.log('✅ Deployment completed successfully\n');

  // Step 3: Add custom domain
  console.log('🌐 Adding custom domain...');
  try {
    execSync('vercel domains add suggestlyg4plus.io', { stdio: 'inherit' });
    console.log('✅ Domain suggestlyg4plus.io added successfully');
  } catch (error) {
    console.log('⚠️ Domain might already be added or needs manual configuration');
  }

  // Step 4: Add www subdomain
  console.log('🌐 Adding www subdomain...');
  try {
    execSync('vercel domains add www.suggestlyg4plus.io', { stdio: 'inherit' });
    console.log('✅ Domain www.suggestlyg4plus.io added successfully');
  } catch (error) {
    console.log('⚠️ www subdomain might already be added or needs manual configuration');
  }

  // Step 5: Verify domains
  console.log('\n🔍 Verifying domain configuration...');
  try {
    const domainsOutput = execSync('vercel domains ls', { encoding: 'utf8' });
    console.log('Current domains:');
    console.log(domainsOutput);
  } catch (error) {
    console.log('⚠️ Could not list domains, checking project status...');
  }

  // Step 6: Get deployment URLs
  console.log('\n📋 Getting deployment information...');
  try {
    const projectOutput = execSync('vercel project ls', { encoding: 'utf8' });
    console.log('Project information:');
    console.log(projectOutput);
  } catch (error) {
    console.log('⚠️ Could not get project information');
  }

  console.log('\n🎉 Deployment and domain configuration completed!');
  console.log('\n📱 Your website should be available at:');
  console.log('   • https://suggestlyg4plus.io');
  console.log('   • https://www.suggestlyg4plus.io');
  console.log('   • https://suggestlyg4plus.vercel.app');
  
  console.log('\n🔧 If domains are not working, you may need to:');
  console.log('   1. Configure DNS records in your domain registrar');
  console.log('   2. Add domains manually in Vercel dashboard');
  console.log('   3. Wait for DNS propagation (up to 48 hours)');

} catch (error) {
  console.error('❌ Error during deployment:', error.message);
  process.exit(1);
}
