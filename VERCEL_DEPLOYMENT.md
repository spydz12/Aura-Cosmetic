# Vercel Deployment Guide - Aura Cosmetic

This guide provides comprehensive instructions for deploying Aura Cosmetic to Vercel with full Firebase integration.

## ✅ Pre-Deployment Checklist

The project has been optimized for Vercel deployment with the following:

- ✅ All Firebase calls wrapped with SSR guards (`typeof window !== 'undefined'`)
- ✅ Firebase initialization only happens client-side
- ✅ No Firebase logic in build-time or server-side rendering
- ✅ Admin pages work on direct access and browser refresh
- ✅ Auth state properly managed with loading states
- ✅ Environment variables configured with `NEXT_PUBLIC_` prefix

## 🚀 Deployment Steps

### 1. Prepare Firebase Project

Before deploying, ensure your Firebase project is set up:

1. **Create Firebase Project**
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Create a new project
   - Note down your project ID

2. **Enable Firebase Services**
   - **Authentication**: Enable Email/Password
   - **Firestore**: Create database in production mode
   - **Storage**: Enable Firebase Storage

3. **Get Firebase Configuration**
   - Go to Project Settings
   - Under "Your apps", click the web icon
   - Copy your Firebase configuration values

4. **Deploy Security Rules**
   - In Firestore, go to Rules tab
   - Copy rules from `firestore.rules` file
   - Publish the rules
   - In Storage, go to Rules tab
   - Copy rules from `storage.rules` file
   - Publish the rules

5. **Create Admin User**
   - Go to Authentication
   - Add a user with email/password
   - Copy the User UID
   - In Firestore, create collection `admins`
   - Add document with ID = User UID
   - Set field `role: "admin"`

### 2. Deploy to Vercel

#### Option A: Deploy via Vercel Dashboard

1. **Push to Git**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin YOUR_REPO_URL
   git push -u origin main
   ```

2. **Import to Vercel**
   - Go to [Vercel Dashboard](https://vercel.com/dashboard)
   - Click "Add New" → "Project"
   - Import your Git repository
   - Vercel will auto-detect Next.js

3. **Configure Environment Variables**

   Add these environment variables in Vercel:

   ```
   NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
   ```

4. **Deploy**
   - Click "Deploy"
   - Wait for build to complete
   - Your site will be live!

#### Option B: Deploy via Vercel CLI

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
   vercel
   ```

4. **Add Environment Variables**
   ```bash
   vercel env add NEXT_PUBLIC_FIREBASE_API_KEY
   vercel env add NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
   vercel env add NEXT_PUBLIC_FIREBASE_PROJECT_ID
   vercel env add NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
   vercel env add NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
   vercel env add NEXT_PUBLIC_FIREBASE_APP_ID
   ```

5. **Redeploy with Environment Variables**
   ```bash
   vercel --prod
   ```

### 3. Post-Deployment Setup

1. **Test Admin Access**
   - Go to `https://your-domain.vercel.app/admin`
   - Login with your admin credentials
   - System will auto-initialize demo products (first time only)

2. **Verify All Routes**
   - Test homepage: `/`
   - Test products: `/products`
   - Test product details: `/products/[id]`
   - Test cart: `/cart`
   - Test checkout: `/checkout`
   - Test admin dashboard: `/admin/dashboard`
   - Test admin products: `/admin/products`
   - Test admin orders: `/admin/orders`

3. **Test Language Switching**
   - Click FR | AR toggle in header
   - Verify RTL layout works in Arabic
   - Verify currency formatting (دج)

4. **Test Order Flow**
   - Add product to cart
   - Complete checkout
   - Verify order success page
   - Test WhatsApp buttons

## 🔒 Security Best Practices

### Environment Variables

- ✅ All Firebase keys use `NEXT_PUBLIC_` prefix (required for client-side)
- ✅ Never commit `.env` file to Git
- ✅ Keep `.env.example` updated for reference
- ✅ Firebase keys are safe to expose (protected by Firestore rules)

### Firestore Security

Your Firestore rules protect your data:

```
- Products: Public read (active only), Admin write
- Orders: Public create, Admin read/update
- Admins: Self-read only, No write
```

### Firebase Storage

Your Storage rules:

```
- Products folder: Public read, Authenticated write
```

## 🐛 Troubleshooting

### Build Fails on Vercel

**Problem**: `Firebase is not defined` or similar errors

**Solution**:
- All Firebase imports now have SSR guards
- Rebuild the project: `npm run build`
- If still failing, check environment variables are set

### Admin Pages Show 404

**Problem**: Direct URL access to `/admin` returns 404

**Solution**:
- This is now fixed with proper SSR guards
- Admin pages are client-side rendered
- Ensure all environment variables are set in Vercel

### Firebase Not Initialized

**Problem**: `Firebase app not initialized` error

**Solution**:
- Check all `NEXT_PUBLIC_FIREBASE_*` variables are set
- Verify Firebase configuration values are correct
- Clear browser cache and try again

### Demo Products Not Created

**Problem**: Admin dashboard doesn't auto-initialize

**Solution**:
- Check Firestore rules are deployed
- Verify admin user exists in `admins` collection
- Check browser console for errors
- Try deleting `config/initialization` document in Firestore

### Orders Not Saving

**Problem**: Checkout completes but order doesn't save

**Solution**:
- Verify Firestore rules allow public create on `orders`
- Check Firebase project quota (free tier limits)
- Check browser console for errors

### WhatsApp Buttons Not Working

**Problem**: WhatsApp buttons don't open chat

**Solution**:
- Verify phone numbers are correct format (+213...)
- Test on mobile device (works better than desktop)
- Check browser allows opening external apps

## 📊 Performance Optimization

### Vercel Settings

Recommended Vercel configuration:

- **Build Command**: `npm run build` (default)
- **Output Directory**: `.next` (default)
- **Install Command**: `npm install` (default)
- **Node Version**: 18.x or higher

### Next.js Optimization

The project is configured for optimal performance:

- Static pages pre-rendered where possible
- Images optimized with Next.js Image component
- Code splitting automatic
- Firebase loaded client-side only

### Monitoring

Track your deployment:

- **Vercel Analytics**: Enable in Project Settings
- **Firebase Usage**: Monitor in Firebase Console
- **Error Tracking**: Check Vercel Function Logs

## 🔄 Continuous Deployment

Vercel automatically deploys when you push to Git:

1. **Push to Main Branch**
   ```bash
   git add .
   git commit -m "Update features"
   git push origin main
   ```

2. **Automatic Deployment**
   - Vercel detects the push
   - Runs build automatically
   - Deploys if build succeeds
   - Updates production URL

3. **Preview Deployments**
   - Push to feature branch
   - Vercel creates preview URL
   - Test before merging to main

## 📱 Custom Domain

To add a custom domain:

1. Go to Project Settings → Domains
2. Add your domain (e.g., `auracosmetic.dz`)
3. Configure DNS records as shown
4. Wait for DNS propagation (up to 48 hours)

## 🌍 Multi-Language Support

The site is fully bilingual (French/Arabic):

- Language preference saved in browser
- RTL automatically enabled for Arabic
- All pages translated
- Currency formatted correctly (دج)

Test both languages after deployment:
- Click FR | AR toggle in header
- Verify text changes
- Verify layout direction (RTL for Arabic)

## 📝 Additional Resources

- [Next.js Deployment Docs](https://nextjs.org/docs/deployment)
- [Vercel Documentation](https://vercel.com/docs)
- [Firebase Documentation](https://firebase.google.com/docs)

## ✅ Success Checklist

After deployment, verify:

- [ ] Homepage loads correctly
- [ ] Products page shows demo products
- [ ] Product details page works
- [ ] Cart functionality works
- [ ] Checkout saves orders
- [ ] Order success page shows WhatsApp buttons
- [ ] Admin login works
- [ ] Admin dashboard shows stats
- [ ] Products management works (CRUD)
- [ ] Orders management works
- [ ] Language switcher works (FR/AR)
- [ ] RTL layout works in Arabic
- [ ] Currency shows correctly (دج)
- [ ] All routes work on direct access
- [ ] All routes work on browser refresh

## 🎉 You're Done!

Your Aura Cosmetic e-commerce site is now live on Vercel with full Firebase integration, bilingual support, and automatic initialization!

**Production URL**: `https://your-project.vercel.app`

**Admin URL**: `https://your-project.vercel.app/admin`

Share your site and start selling!
