# Article Unlocker Project

## Build Cache Configuration

This project uses Next.js build caching to optimize build times and improve development efficiency.

### Cache Configuration

The project is configured with the following caching mechanisms:

1. **Next.js Build Cache**
   - Local caching in `.next/cache` directory
   - Remote caching via Netlify's build cache
   - Cache TTL set to 7 days (604800 seconds)

2. **Dependency Caching**
   - Node modules are cached between builds
   - NPM cache is configured for faster installs

3. **Static Asset Caching**
   - Static assets are cached with appropriate headers
   - Images are cached for 1 week
   - Static JS/CSS files are cached for 1 year with immutable flag

### Cache Invalidation

The cache is automatically invalidated when:
- Dependencies change in package.json
- Next.js configuration changes
- Environment variables change
- Build ID changes

### Cache Storage Requirements

- Local development: ~500MB for the `.next/cache` directory
- CI/CD: Handled by Netlify's build cache system

### Performance Improvements

With build caching enabled, you can expect:
- ~40-60% faster subsequent builds
- Reduced CI/CD build times
- Faster development server startup

### Commands

```bash
# Normal build with caching
npm run build

# Build with remote caching (CI/CD)
npm run build:cache

# Build with local caching only
npm run build:local

# Clean cache
npm run clean
```

### Cache Sharing

For team environments, the cache is shared via Netlify's build cache system, ensuring consistent build times across team members.