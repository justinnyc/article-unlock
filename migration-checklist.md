# Netlify to Bolt Migration Checklist

## Pre-Migration Assessment

### 1. Netlify-Specific Files to Review/Remove
- [ ] `netlify.toml` - Contains Netlify build and deploy settings
- [ ] `_redirects` - Netlify redirect rules
- [ ] `_headers` - Custom HTTP headers
- [ ] `netlify/functions/` - Serverless functions directory
- [ ] `.netlify/` - Netlify build cache and state

### 2. Build Configuration Analysis
- [ ] Review `package.json` scripts for Netlify-specific commands
- [ ] Check for Netlify plugins in dependencies
- [ ] Verify Node.js version compatibility
- [ ] Identify any Netlify-specific environment variables

## Migration Steps

### Step 1: Clean Up Netlify Configuration
```bash
# Remove Netlify-specific files
rm -f netlify.toml
rm -f _redirects
rm -f _headers
rm -rf .netlify/
rm -rf netlify/

# Remove Netlify-specific dependencies
npm uninstall @netlify/plugin-nextjs @netlify/functions
```

### Step 2: Update Package.json
Remove Netlify-specific build commands and dependencies:
- Remove any `build:netlify` scripts
- Remove Netlify plugins from devDependencies
- Ensure standard `build` script works for Bolt

### Step 3: Environment Variables Migration
1. Export environment variables from Netlify dashboard
2. Create `.env.local` file for local development
3. Configure environment variables in Bolt hosting dashboard

### Step 4: Routing Configuration
Convert Netlify redirects to Next.js routing:
- Use `next.config.js` for redirects
- Implement API routes for dynamic redirects
- Use Next.js middleware for complex routing logic

### Step 5: Serverless Functions Migration
Convert Netlify Functions to Next.js API routes:
- Move from `netlify/functions/` to `app/api/` or `pages/api/`
- Update function signatures and exports
- Test all API endpoints

### Step 6: Domain Configuration
1. Update DNS records to point to Bolt hosting
2. Configure custom domain in Bolt dashboard
3. Verify SSL certificate provisioning

## Verification Checklist

### Build Verification
- [ ] `npm run build` completes without errors
- [ ] All pages render correctly in production build
- [ ] Static assets load properly
- [ ] API routes respond correctly

### Functionality Testing
- [ ] All forms submit successfully
- [ ] Database connections work (if applicable)
- [ ] Third-party integrations function
- [ ] Authentication flows work (if applicable)

### Performance Verification
- [ ] Page load times are acceptable
- [ ] Images and assets optimize correctly
- [ ] SEO meta tags render properly
- [ ] Analytics tracking works

### Domain and SSL
- [ ] Custom domain resolves correctly
- [ ] SSL certificate is active and valid
- [ ] All redirects work as expected
- [ ] No mixed content warnings

## Common Issues and Solutions

### Issue: Build Fails on Bolt
**Symptoms:** Build process fails with dependency or configuration errors
**Solutions:**
1. Check Node.js version compatibility
2. Clear node_modules and reinstall dependencies
3. Remove Netlify-specific build configurations
4. Update build scripts in package.json

### Issue: Environment Variables Not Working
**Symptoms:** API calls fail, missing configuration values
**Solutions:**
1. Verify environment variable names (no NETLIFY_ prefixes)
2. Check variable accessibility (NEXT_PUBLIC_ for client-side)
3. Restart application after adding variables

### Issue: API Routes Not Working
**Symptoms:** 404 errors on API endpoints
**Solutions:**
1. Verify API route file structure matches Next.js conventions
2. Check for proper export statements
3. Ensure HTTP methods are correctly implemented

### Issue: Redirects Not Working
**Symptoms:** Old URLs return 404 instead of redirecting
**Solutions:**
1. Implement redirects in next.config.js
2. Use Next.js middleware for complex routing
3. Test all redirect rules

## Platform Differences Summary

| Feature | Netlify | Bolt |
|---------|---------|------|
| Build Command | Custom in netlify.toml | Standard npm scripts |
| Functions | netlify/functions/ | app/api/ (Next.js) |
| Redirects | _redirects file | next.config.js |
| Headers | _headers file | next.config.js |
| Environment Variables | Netlify dashboard | Bolt dashboard |
| Edge Functions | Netlify Edge | Next.js middleware |
| Forms | Netlify Forms | Custom API routes |

## Post-Migration Optimization

### Performance Optimization
- [ ] Enable Next.js Image Optimization
- [ ] Configure caching headers
- [ ] Optimize bundle size
- [ ] Enable compression

### Monitoring Setup
- [ ] Configure error tracking
- [ ] Set up performance monitoring
- [ ] Implement analytics
- [ ] Monitor uptime and availability

## Rollback Plan

If migration issues occur:
1. Keep Netlify deployment active during transition
2. Use DNS switching for quick rollback
3. Document all changes for easy reversal
4. Test thoroughly before final cutover