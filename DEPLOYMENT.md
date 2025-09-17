# 🚀 Panduan Deployment MagangHub

Panduan lengkap untuk deploy aplikasi MagangHub ke berbagai platform hosting.

## 📋 Pre-Deployment Checklist

### ✅ Persiapan Kode
- [ ] Semua fitur telah ditest di development
- [ ] Build berhasil tanpa error (`pnpm build`)
- [ ] Environment variables sudah dikonfigurasi
- [ ] Database schema sudah disetup (jika menggunakan database)
- [ ] Kode sudah di-commit ke Git repository

### ✅ Environment Variables
Pastikan environment variables berikut sudah disiapkan:

\`\`\`env
# Required untuk production
NODE_ENV=production

# Database (jika menggunakan)
DATABASE_URL="your-production-database-url"
NEXT_PUBLIC_SUPABASE_URL="your-supabase-url"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-supabase-anon-key"

# Auth redirect URLs
NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL="https://your-domain.com"

# Analytics (opsional)
NEXT_PUBLIC_VERCEL_ANALYTICS_ID="your-analytics-id"
\`\`\`

## 🌐 Platform Deployment

### 1. Vercel (Recommended)

**Mengapa Vercel?**
- Optimized untuk Next.js
- Automatic deployments dari Git
- Built-in analytics
- Edge functions support
- Zero configuration

**Steps:**

1. **Persiapan Repository**
\`\`\`bash
# Pastikan kode sudah di GitHub
git add .
git commit -m "Ready for deployment"
git push origin main
\`\`\`

2. **Deploy via Vercel Dashboard**
   - Kunjungi [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import dari GitHub repository
   - Vercel akan auto-detect Next.js settings
   - Click "Deploy"

3. **Configure Environment Variables**
   - Masuk ke Project Settings
   - Pilih "Environment Variables"
   - Tambahkan semua env vars yang diperlukan
   - Pilih environment: Production, Preview, Development

4. **Custom Domain (Opsional)**
   - Masuk ke Project Settings > Domains
   - Tambahkan custom domain
   - Update DNS records sesuai instruksi

**Vercel CLI Alternative:**
\`\`\`bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel --prod
\`\`\`

### 2. Netlify

**Steps:**

1. **Build Configuration**
   Buat file `netlify.toml`:
\`\`\`toml
[build]
  command = "pnpm build"
  publish = ".next"

[build.environment]
  NODE_VERSION = "18"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
\`\`\`

2. **Deploy via Netlify Dashboard**
   - Kunjungi [netlify.com](https://netlify.com)
   - "New site from Git"
   - Connect repository
   - Set build settings:
     - Build command: `pnpm build`
     - Publish directory: `.next`

3. **Environment Variables**
   - Site settings > Environment variables
   - Tambahkan semua env vars

**Netlify CLI:**
\`\`\`bash
# Install CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod --dir=.next
\`\`\`

### 3. Railway

**Steps:**

1. **Connect Repository**
   - Kunjungi [railway.app](https://railway.app)
   - "New Project" > "Deploy from GitHub repo"
   - Select repository

2. **Configuration**
   Railway akan auto-detect Next.js. Jika perlu custom:
   - Build Command: `pnpm build`
   - Start Command: `pnpm start`

3. **Environment Variables**
   - Project settings > Variables
   - Tambahkan env vars

### 4. DigitalOcean App Platform

**Steps:**

1. **Create App**
   - Masuk ke DigitalOcean dashboard
   - Apps > Create App
   - Connect GitHub repository

2. **Configure Build**
   - Build Command: `pnpm build`
   - Run Command: `pnpm start`
   - HTTP Port: 3000

3. **Environment Variables**
   - App Settings > Components > Environment Variables

## 🐳 Docker Deployment

### Dockerfile
\`\`\`dockerfile
# Multi-stage build untuk optimasi size
FROM node:18-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:18-alpine AS runner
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
\`\`\`

### Docker Compose
\`\`\`yaml
version: '3.8'
services:
  maganghub:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - DATABASE_URL=${DATABASE_URL}
      - NEXT_PUBLIC_SUPABASE_URL=${NEXT_PUBLIC_SUPABASE_URL}
      - NEXT_PUBLIC_SUPABASE_ANON_KEY=${NEXT_PUBLIC_SUPABASE_ANON_KEY}
    restart: unless-stopped
\`\`\`

### Deploy Commands
\`\`\`bash
# Build image
docker build -t maganghub .

# Run container
docker run -p 3000:3000 --env-file .env.production maganghub

# Dengan Docker Compose
docker-compose up -d
\`\`\`

## ☁️ Cloud Providers

### AWS (EC2 + PM2)

1. **Setup EC2 Instance**
\`\`\`bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PM2
sudo npm install -g pm2
\`\`\`

2. **Deploy Application**
\`\`\`bash
# Clone repository
git clone <your-repo-url>
cd maganghub

# Install dependencies
npm install

# Build application
npm run build

# Start with PM2
pm2 start npm --name "maganghub" -- start
pm2 startup
pm2 save
\`\`\`

### Google Cloud Platform (Cloud Run)

1. **Buat cloudbuild.yaml**
\`\`\`yaml
steps:
  - name: 'gcr.io/cloud-builders/docker'
    args: ['build', '-t', 'gcr.io/$PROJECT_ID/maganghub', '.']
  - name: 'gcr.io/cloud-builders/docker'
    args: ['push', 'gcr.io/$PROJECT_ID/maganghub']
  - name: 'gcr.io/cloud-builders/gcloud'
    args: ['run', 'deploy', 'maganghub', '--image', 'gcr.io/$PROJECT_ID/maganghub', '--platform', 'managed', '--region', 'asia-southeast1']
\`\`\`

2. **Deploy**
\`\`\`bash
gcloud builds submit --config cloudbuild.yaml
\`\`\`

## 🔧 Post-Deployment

### 1. Health Check
\`\`\`bash
# Test aplikasi
curl https://your-domain.com/api/health

# Check logs (Vercel)
vercel logs

# Check logs (Docker)
docker logs container-name
\`\`\`

### 2. Performance Monitoring
- Setup monitoring (Vercel Analytics, Google Analytics)
- Configure error tracking (Sentry)
- Monitor performance metrics

### 3. Security
- Enable HTTPS
- Configure security headers
- Setup rate limiting jika diperlukan

### 4. Backup Strategy
- Database backup automation
- Code repository backup
- Environment variables backup

## 🚨 Troubleshooting

### Common Issues

**Build Errors:**
\`\`\`bash
# Clear cache
rm -rf .next node_modules
npm install
npm run build
\`\`\`

**Environment Variables:**
- Pastikan semua env vars tersedia di production
- Check prefix `NEXT_PUBLIC_` untuk client-side vars

**Database Connection:**
- Verify connection string
- Check firewall settings
- Ensure database is accessible from deployment platform

**Memory Issues:**
\`\`\`bash
# Increase Node.js memory limit
NODE_OPTIONS="--max-old-space-size=4096" npm run build
\`\`\`

## 📊 Monitoring & Maintenance

### Automated Deployments
Setup GitHub Actions untuk CI/CD:

\`\`\`yaml
# .github/workflows/deploy.yml
name: Deploy to Vercel
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
\`\`\`

### Regular Maintenance
- Update dependencies secara berkala
- Monitor performance metrics
- Backup database regular
- Security updates

---

**Selamat! MagangHub sudah siap production! 🎉**

Untuk support lebih lanjut, silakan buat issue di GitHub repository.
