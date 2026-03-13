# Deployment Guide - Meridian Estates

Complete guide for deploying the Meridian Estates website to various hosting platforms.

---

## 📋 Pre-Deployment Checklist

- [ ] All dependencies installed (`npm install`)
- [ ] Build succeeds locally (`npm run build`)
- [ ] No TypeScript errors
- [ ] All images optimized
- [ ] Environment variables configured
- [ ] Git repository initialized

---

## 🚀 Vercel Deployment (Recommended)

### Why Vercel?
- Built by Next.js creators
- Zero configuration
- Automatic HTTPS
- Global CDN
- Free tier available

### Steps:

1. **Install Vercel CLI**
```bash
npm install -g vercel
```

2. **Login to Vercel**
```bash
vercel login
```

3. **Deploy**
```bash
cd "e:\VS CODE\WEB DEV\NEXT JS\fundamentum"
vercel
```

4. **Follow Prompts**
- Set up and deploy? Yes
- Which scope? Your account
- Link to existing project? No
- Project name? meridian-estates
- Directory? ./
- Override settings? No

5. **Production Deployment**
```bash
vercel --prod
```

### Custom Domain
1. Go to Vercel Dashboard
2. Select your project
3. Settings → Domains
4. Add your domain
5. Configure DNS records

---

## 🌐 Netlify Deployment

### Steps:

1. **Install Netlify CLI**
```bash
npm install -g netlify-cli
```

2. **Build the Project**
```bash
npm run build
```

3. **Deploy**
```bash
netlify deploy
```

4. **Production Deploy**
```bash
netlify deploy --prod
```

### Configuration File
Create `netlify.toml`:
```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

---

## 🔷 Azure Static Web Apps

### Steps:

1. **Install Azure CLI**
```bash
npm install -g @azure/static-web-apps-cli
```

2. **Build**
```bash
npm run build
```

3. **Deploy via GitHub Actions**
- Push to GitHub
- Connect repository in Azure Portal
- Auto-deployment configured

### Configuration
Create `.github/workflows/azure-static-web-apps.yml`:
```yaml
name: Azure Static Web Apps CI/CD

on:
  push:
    branches:
      - main

jobs:
  build_and_deploy_job:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Build And Deploy
        uses: Azure/static-web-apps-deploy@v1
        with:
          azure_static_web_apps_api_token: ${{ secrets.AZURE_STATIC_WEB_APPS_API_TOKEN }}
          repo_token: ${{ secrets.GITHUB_TOKEN }}
          action: "upload"
          app_location: "/"
          api_location: ""
          output_location: ".next"
```

---

## 🐳 Docker Deployment

### Dockerfile
Create `Dockerfile`:
```dockerfile
FROM node:18-alpine AS base

# Install dependencies
FROM base AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

# Build
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# Production
FROM base AS runner
WORKDIR /app
ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000
ENV PORT 3000

CMD ["node", "server.js"]
```

### Build & Run
```bash
docker build -t meridian-estates .
docker run -p 3000:3000 meridian-estates
```

---

## 📦 Self-Hosted (VPS/Dedicated Server)

### Requirements
- Node.js 18+
- PM2 (process manager)
- Nginx (reverse proxy)

### Steps:

1. **Install PM2**
```bash
npm install -g pm2
```

2. **Build Project**
```bash
npm run build
```

3. **Start with PM2**
```bash
pm2 start npm --name "meridian-estates" -- start
pm2 save
pm2 startup
```

4. **Nginx Configuration**
Create `/etc/nginx/sites-available/meridian-estates`:
```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

5. **Enable Site**
```bash
sudo ln -s /etc/nginx/sites-available/meridian-estates /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

6. **SSL with Let's Encrypt**
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com
```

---

## 🌍 Environment Variables

### Create `.env.local`
```env
# Site Configuration
NEXT_PUBLIC_SITE_URL=https://meridianestates.com
NEXT_PUBLIC_SITE_NAME=Meridian Estates

# Contact Form (if using email service)
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=your-email@example.com
SMTP_PASS=your-password

# Analytics (optional)
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

### Platform-Specific Setup

**Vercel:**
- Dashboard → Settings → Environment Variables

**Netlify:**
- Dashboard → Site Settings → Environment Variables

**Azure:**
- Portal → Configuration → Application Settings

---

## 🔧 Build Optimization

### Next.js Config
Update `next.config.ts`:
```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'standalone', // For Docker
  images: {
    domains: ['images.unsplash.com'], // Add your image domains
    formats: ['image/avif', 'image/webp'],
  },
  compress: true,
  poweredByHeader: false,
};

export default nextConfig;
```

### Performance Optimizations
```bash
# Analyze bundle
npm install -g @next/bundle-analyzer
```

Add to `next.config.ts`:
```typescript
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

module.exports = withBundleAnalyzer(nextConfig);
```

Run analysis:
```bash
ANALYZE=true npm run build
```

---

## 📊 Monitoring & Analytics

### Google Analytics
1. Get tracking ID from Google Analytics
2. Add to `.env.local`:
```env
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

3. Create `src/lib/gtag.ts`:
```typescript
export const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GA_ID;

export const pageview = (url: string) => {
  window.gtag('config', GA_TRACKING_ID!, {
    page_path: url,
  });
};
```

4. Add to `layout.tsx`:
```tsx
<Script
  src={`https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`}
  strategy="afterInteractive"
/>
```

---

## 🔒 Security Headers

### Add to `next.config.ts`:
```typescript
async headers() {
  return [
    {
      source: '/:path*',
      headers: [
        {
          key: 'X-DNS-Prefetch-Control',
          value: 'on'
        },
        {
          key: 'Strict-Transport-Security',
          value: 'max-age=63072000; includeSubDomains; preload'
        },
        {
          key: 'X-Frame-Options',
          value: 'SAMEORIGIN'
        },
        {
          key: 'X-Content-Type-Options',
          value: 'nosniff'
        },
        {
          key: 'Referrer-Policy',
          value: 'origin-when-cross-origin'
        }
      ]
    }
  ];
}
```

---

## 🎯 Post-Deployment

### Checklist
- [ ] Test all pages load correctly
- [ ] Verify animations work smoothly
- [ ] Check mobile responsiveness
- [ ] Test contact form (if implemented)
- [ ] Verify custom domain
- [ ] Check SSL certificate
- [ ] Test loading speed (PageSpeed Insights)
- [ ] Verify SEO meta tags
- [ ] Test on multiple browsers
- [ ] Check console for errors

### Performance Testing
- [Google PageSpeed Insights](https://pagespeed.web.dev/)
- [GTmetrix](https://gtmetrix.com/)
- [WebPageTest](https://www.webpagetest.org/)

### SEO Testing
- [Google Search Console](https://search.google.com/search-console)
- [Bing Webmaster Tools](https://www.bing.com/webmasters)

---

## 🐛 Troubleshooting

### Build Fails
```bash
# Clear cache
rm -rf .next
npm run build
```

### GSAP Not Working in Production
- Ensure GSAP is in `dependencies`, not `devDependencies`
- Check ScrollTrigger is registered

### Images Not Loading
- Add image domains to `next.config.ts`
- Use Next.js Image component

### Slow Performance
- Enable compression in `next.config.ts`
- Optimize images
- Check bundle size with analyzer

---

## 📞 Support Resources

- [Next.js Deployment Docs](https://nextjs.org/docs/deployment)
- [Vercel Support](https://vercel.com/support)
- [Netlify Docs](https://docs.netlify.com/)
- [GSAP Forums](https://greensock.com/forums/)

---

## 🎉 Success!

Your Meridian Estates website is now live and accessible to the world.

**Next Steps:**
1. Share your URL
2. Monitor analytics
3. Gather user feedback
4. Iterate and improve

---

**Meridian Estates** - Deployed with excellence.
