# RoadMate Deployment Guide

## Production Deployment Checklist

### Pre-Deployment

- [ ] Environment variables configured
- [ ] Firebase project set up in production mode
- [ ] Database security rules configured
- [ ] Storage security rules configured
- [ ] API keys secured
- [ ] Error tracking set up (Sentry, etc.)
- [ ] Analytics configured (Google Analytics, etc.)
- [ ] Performance monitoring enabled

### Deployment Options

## 1. Vercel (Recommended)

### Why Vercel?
- Zero-config Next.js deployments
- Automatic HTTPS
- Global CDN
- Serverless functions
- Preview deployments
- Built-in analytics

### Steps:

1. **Install Vercel CLI**
```bash
npm i -g vercel
```

2. **Login to Vercel**
```bash
vercel login
```

3. **Deploy**
```bash
vercel
```

4. **Set Environment Variables**

Go to your project on Vercel Dashboard:
- Settings → Environment Variables
- Add all variables from `.env.example`
- Separate variables for Production, Preview, and Development

5. **Connect Git Repository**
- Push to GitHub/GitLab/Bitbucket
- Import project in Vercel
- Auto-deploy on push

### Custom Domain

```bash
vercel domains add yourdomain.com
```

## 2. Firebase Hosting

### Setup:

1. **Install Firebase CLI**
```bash
npm install -g firebase-tools
```

2. **Login to Firebase**
```bash
firebase login
```

3. **Initialize Firebase Hosting**
```bash
firebase init hosting
```

4. **Build the project**
```bash
npm run build
```

5. **Deploy**
```bash
firebase deploy --only hosting
```

### firebase.json Configuration:
```json
{
  "hosting": {
    "public": "out",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**"
    ],
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ]
  }
}
```

## 3. Docker Deployment

### Dockerfile:
```dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json yarn.lock* package-lock.json* pnpm-lock.yaml* ./
RUN \
  if [ -f yarn.lock ]; then yarn --frozen-lockfile; \
  elif [ -f package-lock.json ]; then npm ci; \
  elif [ -f pnpm-lock.yaml ]; then yarn global add pnpm && pnpm i --frozen-lockfile; \
  else echo "Lockfile not found." && exit 1; \
  fi

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

ENV NEXT_TELEMETRY_DISABLED 1
RUN npm run build

# Production image
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production
ENV NEXT_TELEMETRY_DISABLED 1

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 9002

ENV PORT 9002
ENV HOSTNAME "0.0.0.0"

CMD ["node", "server.js"]
```

### Build and Run:
```bash
docker build -t roadmate .
docker run -p 9002:9002 --env-file .env.local roadmate
```

### Docker Compose:
```yaml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "9002:9002"
    env_file:
      - .env.local
    restart: unless-stopped
```

## 4. AWS (EC2 + Amplify)

### EC2 Deployment:

1. **Launch EC2 Instance**
   - Ubuntu 22.04 LTS
   - t2.micro or larger
   - Security group: HTTP (80), HTTPS (443), SSH (22)

2. **Connect and Setup**
```bash
ssh -i your-key.pem ubuntu@your-ec2-ip

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PM2
sudo npm install -g pm2

# Clone repository
git clone https://github.com/yourusername/roadmate.git
cd roadmate

# Install dependencies
npm install

# Build
npm run build

# Start with PM2
pm2 start npm --name "roadmate" -- start
pm2 save
pm2 startup
```

3. **Setup Nginx**
```bash
sudo apt-get install nginx

# Configure nginx
sudo nano /etc/nginx/sites-available/roadmate
```

```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:9002;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/roadmate /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

4. **Setup SSL with Let's Encrypt**
```bash
sudo apt-get install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com
```

## 5. DigitalOcean App Platform

1. Create new App in DigitalOcean
2. Connect GitHub repository
3. Configure build settings:
   - Build Command: `npm run build`
   - Run Command: `npm start`
4. Add environment variables
5. Deploy

## Environment Variables for Production

### Required:
```env
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
GOOGLE_GENAI_API_KEY=
NEXT_PUBLIC_APP_URL=https://yourdomain.com
```

### Optional:
```env
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
EMAIL_SERVICE_API_KEY=
SENTRY_DSN=
GOOGLE_ANALYTICS_ID=
```

## Firebase Security Rules

### Firestore Rules:
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Users can only read/write their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Vehicles
    match /vehicles/{vehicleId} {
      allow read, write: if request.auth != null && 
        resource.data.userId == request.auth.uid;
      allow create: if request.auth != null && 
        request.resource.data.userId == request.auth.uid;
    }
    
    // Logbook
    match /logbook/{entryId} {
      allow read, write: if request.auth != null && 
        resource.data.userId == request.auth.uid;
      allow create: if request.auth != null && 
        request.resource.data.userId == request.auth.uid;
    }
    
    // Reminders
    match /reminders/{reminderId} {
      allow read, write: if request.auth != null && 
        resource.data.userId == request.auth.uid;
      allow create: if request.auth != null && 
        request.resource.data.userId == request.auth.uid;
    }
    
    // SOS Requests
    match /sosRequests/{requestId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && 
        (resource.data.userId == request.auth.uid || 
         resource.data.vendorId == request.auth.uid);
      allow create: if request.auth != null && 
        request.resource.data.userId == request.auth.uid;
    }
    
    // Vendors
    match /vendors/{vendorId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && 
        (request.auth.token.admin == true || 
         resource.id == request.auth.uid);
    }
  }
}
```

### Storage Rules:
```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    
    // User uploads
    match /users/{userId}/{allPaths=**} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Vehicle images
    match /vehicles/{vehicleId}/{allPaths=**} {
      allow read: if request.auth != null;
      allow write: if request.auth != null;
    }
    
    // Documents
    match /documents/{userId}/{allPaths=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## Performance Optimization

### 1. Next.js Configuration:
```typescript
// next.config.ts
const nextConfig = {
  images: {
    domains: ['firebasestorage.googleapis.com', 'lh3.googleusercontent.com'],
    formats: ['image/webp', 'image/avif'],
  },
  compress: true,
  poweredByHeader: false,
  generateEtags: true,
  swcMinify: true,
};
```

### 2. Enable Compression:
```bash
npm install compression
```

### 3. Implement Caching:
- Use Next.js Image Optimization
- Configure CDN caching
- Implement service workers (PWA)

## Monitoring & Analytics

### 1. Error Tracking (Sentry):
```bash
npm install @sentry/nextjs
```

```typescript
// sentry.client.config.ts
import * as Sentry from '@sentry/nextjs';

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  environment: process.env.NODE_ENV,
  tracesSampleRate: 1.0,
});
```

### 2. Google Analytics:
```typescript
// lib/gtag.ts
export const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GA_ID;

export const pageview = (url: string) => {
  window.gtag('config', GA_TRACKING_ID, {
    page_path: url,
  });
};
```

### 3. Firebase Performance:
```typescript
import { getPerformance } from 'firebase/performance';
const perf = getPerformance(app);
```

## CI/CD Pipeline

### GitHub Actions:
```yaml
# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Run tests
        run: npm test
        
      - name: Build
        run: npm run build
        env:
          NEXT_PUBLIC_FIREBASE_API_KEY: ${{ secrets.FIREBASE_API_KEY }}
          # Add other env vars
          
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          vercel-args: '--prod'
```

## Post-Deployment

1. **Test all features**
2. **Monitor performance**
3. **Check error logs**
4. **Verify analytics**
5. **Test on multiple devices**
6. **Check SEO**
7. **Test payment integration** (if applicable)
8. **Backup database**

## Rollback Plan

### Vercel:
```bash
vercel rollback
```

### Firebase:
```bash
firebase hosting:clone SOURCE_SITE_ID:SOURCE_CHANNEL_ID TARGET_SITE_ID:live
```

### Git:
```bash
git revert HEAD
git push origin main
```

## Support

For deployment issues, contact:
- Email: deploy@roadmate.com
- Slack: #roadmate-deploy
- Documentation: https://roadmate.com/docs

---

Last Updated: November 2025
