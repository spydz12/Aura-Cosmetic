# Aura Cosmetic - E-Commerce Platform

A full-featured e-commerce website for cosmetics with customer storefront and admin dashboard, built with Next.js and Firebase.

## Features

### Customer Storefront
- Beautiful homepage with hero section and featured products
- Products listing with categories and search functionality
- Product details page with image gallery
- Shopping cart with quantity management
- Checkout with Algerian wilaya selection
- Order confirmation with WhatsApp invoice sending to 3 seller numbers
- Responsive design with elegant cosmetic brand theme

### Admin Dashboard
- Secure authentication with Firebase Auth
- Products management (CRUD operations)
  - Create, edit, and delete products
  - Upload multiple product images
  - Manage stock levels
  - Set active/inactive status
  - Pricing with old price for promotions
- Orders management
  - View all orders with filtering by status
  - Update order status (pending, confirmed, shipped, delivered, canceled)
  - View detailed order information
- Dashboard with statistics

## Tech Stack

- **Framework**: Next.js 13 with App Router
- **Authentication**: Firebase Auth
- **Database**: Cloud Firestore
- **Storage**: Firebase Storage (for product images)
- **UI Components**: shadcn/ui + Tailwind CSS
- **Icons**: Lucide React
- **Notifications**: Sonner

## Brand Colors

- **Background**: Soft beige/blush (#F6E6DF)
- **Primary**: Cherry red (#8B1E2D)
- **Secondary**: Soft pink ribbon (#E9A7B7)
- **Text**: Dark brown/black (#2B1B1B)

## Setup Instructions

### 1. Prerequisites

- Node.js 18+ installed
- A Firebase account
- Git

### 2. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project"
3. Enter project name (e.g., "aura-cosmetic")
4. Disable Google Analytics (optional)
5. Click "Create project"

### 3. Enable Firebase Services

#### Enable Authentication
1. In Firebase Console, go to "Authentication"
2. Click "Get started"
3. Enable "Email/Password" sign-in method
4. Click "Save"

#### Enable Firestore Database
1. Go to "Firestore Database"
2. Click "Create database"
3. Select "Start in production mode"
4. Choose a location close to your users (e.g., europe-west)
5. Click "Enable"

#### Enable Storage
1. Go to "Storage"
2. Click "Get started"
3. Click "Next" for security rules
4. Choose same location as Firestore
5. Click "Done"

### 4. Get Firebase Configuration

1. In Firebase Console, go to Project Settings (gear icon)
2. Scroll down to "Your apps"
3. Click the web icon (</>)
4. Register your app with a nickname
5. Copy the configuration values

### 5. Configure the Project

1. Clone the repository:
```bash
git clone <your-repo-url>
cd aura-cosmetic
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env.local` file in the root directory:
```bash
cp .env.example .env.local
```

4. Edit `.env.local` and add your Firebase configuration:
```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 6. Configure Firestore Security Rules

1. In Firebase Console, go to "Firestore Database"
2. Click on "Rules" tab
3. Copy the contents from `firestore.rules` file
4. Paste into the rules editor
5. Click "Publish"

### 7. Configure Storage Security Rules

1. In Firebase Console, go to "Storage"
2. Click on "Rules" tab
3. Copy the contents from `storage.rules` file
4. Paste into the rules editor
5. Click "Publish"

### 8. Create Admin User

1. Go to Firebase Console > Authentication
2. Click "Add user"
3. Enter email and password for your admin account
4. Click "Add user"
5. Copy the User UID

6. Go to Firestore Database
7. Click "Start collection"
8. Collection ID: `admins`
9. Document ID: Paste the User UID you copied
10. Add field:
    - Field: `role`
    - Type: `string`
    - Value: `admin`
11. Click "Save"

### 9. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 10. Login to Admin Dashboard

1. Go to [http://localhost:3000/admin](http://localhost:3000/admin)
2. Login with the admin credentials you created
3. You should be redirected to the admin dashboard

### 11. Add Products

1. Go to "Products" in the admin sidebar
2. Click "New Product"
3. Fill in product details:
   - Title
   - Description
   - Price (in DA)
   - Old Price (optional, for promotions)
   - Category
   - Stock quantity
   - Upload images
   - Set active status
4. Click "Create"

## Deployment

### Deploy to Vercel

1. Push your code to GitHub

2. Go to [Vercel](https://vercel.com)

3. Click "New Project"

4. Import your repository

5. Add environment variables:
   - Copy all variables from `.env.local`
   - Paste them in Vercel's environment variables section

6. Click "Deploy"

### Deploy to Netlify

1. Push your code to GitHub

2. Go to [Netlify](https://netlify.com)

3. Click "Add new site" > "Import an existing project"

4. Choose your repository

5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`

6. Add environment variables (same as Vercel)

7. Click "Deploy"

## Project Structure

```
aura-cosmetic/
├── app/
│   ├── admin/              # Admin pages
│   │   ├── dashboard/      # Admin dashboard
│   │   ├── products/       # Products management
│   │   └── orders/         # Orders management
│   ├── cart/               # Shopping cart
│   ├── checkout/           # Checkout page
│   ├── products/           # Products listing & details
│   ├── order-success/      # Order confirmation with WhatsApp
│   └── page.tsx            # Homepage
├── components/
│   ├── ui/                 # shadcn/ui components
│   ├── AdminLayout.tsx     # Admin layout wrapper
│   ├── Header.tsx          # Site header
│   ├── Footer.tsx          # Site footer
│   └── Logo.tsx            # Brand logo component
├── contexts/
│   ├── AuthContext.tsx     # Firebase auth context
│   └── CartContext.tsx     # Shopping cart context
├── lib/
│   ├── firebase.ts         # Firebase initialization
│   ├── types.ts            # TypeScript types
│   ├── utils.ts            # Utility functions
│   └── wilayas.ts          # Algerian wilayas list
├── firestore.rules         # Firestore security rules
├── storage.rules           # Storage security rules
└── README.md              # This file
```

## WhatsApp Integration

The order confirmation page includes 3 buttons to send the order details to different seller WhatsApp numbers:

- Seller 1: +213699081926
- Seller 2: +213670413655
- Seller 3: +213779124978

The invoice includes:
- Order ID
- Customer information
- Delivery address
- Items list with quantities and prices
- Total amount

## Firestore Collections

### products
```
{
  title: string
  description: string
  price: number
  oldPrice?: number
  category: string
  images: string[]
  stock: number
  isActive: boolean
  createdAt: timestamp
}
```

### orders
```
{
  customer: {
    name: string
    phone: string
    wilaya: string
    commune: string
    address: string
    note?: string
  }
  items: [{
    productId: string
    title: string
    price: number
    qty: number
  }]
  total: number
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'canceled'
  createdAt: timestamp
}
```

### admins
```
{
  role: 'admin'
}
```

## Security Notes

1. **Firestore Rules**: Only active products are visible to public. Admin operations require authentication and admin role.

2. **Storage Rules**: Product images are publicly readable but only authenticated users can write.

3. **Admin Access**: Admin pages check for authentication and admin role on every page load.

4. **Order Creation**: Anyone can create orders (for checkout), but only admins can read and update them.

## Customization

### Change Brand Colors

Edit `app/globals.css` to modify the CSS variables:

```css
:root {
  --background: 14 42% 93%;      /* Soft beige */
  --primary: 351 66% 33%;        /* Cherry red */
  --secondary: 348 52% 78%;      /* Pink ribbon */
  --accent: 348 52% 78%;         /* Pink accent */
}
```

### Update Logo

Replace the Logo component in `components/Logo.tsx` with your actual logo image.

### Add More Categories

Categories are automatically generated from products. Add products with different category values to create new categories.

## Support

For issues or questions, please open an issue on the repository.

## License

This project is licensed under the MIT License.
