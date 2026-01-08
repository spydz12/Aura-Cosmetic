# Multi-Language & Auto-Initialization Features

This document describes the new features added to Aura Cosmetic.

## 🌍 Multi-Language Support (French & Arabic)

### Features Implemented

1. **Dual Language System**
   - French (default)
   - Arabic with full RTL (Right-to-Left) support

2. **Language Switcher**
   - Located in the header
   - Toggle between FR | AR with one click
   - Automatically saves preference to localStorage
   - Updates page direction (LTR/RTL) dynamically

3. **RTL Support**
   - Automatic text direction switching
   - RTL-aware spacing classes (e.g., `ltr:mr-2 rtl:ml-2`)
   - Icon rotation for Arabic (e.g., arrows flip direction)
   - Custom Arabic font (Cairo) for better readability

4. **Currency Formatting**
   - All prices display in Algerian Dinar (DZD / دج)
   - Locale-aware number formatting
   - French format: `3,500.00 دج`
   - Arabic format: `3.500,00 دج`

### Translation Coverage

All text throughout the application is translated:
- **Storefront**: Homepage, products, cart, checkout, order success
- **Admin Panel**: Dashboard, products management, orders management
- **UI Elements**: Buttons, forms, labels, error messages
- **Toast Notifications**: Success/error messages

### How It Works

The language system uses a context provider (`LanguageContext`) that provides:
- `language`: Current language ('fr' | 'ar')
- `setLanguage`: Function to change language
- `t()`: Translation function (e.g., `t('home.hero.title')`)
- `formatCurrency()`: Currency formatting function
- `isRTL`: Boolean indicating if current language is RTL

Example usage:
```tsx
import { useLanguage } from '@/contexts/LanguageContext';

function MyComponent() {
  const { t, formatCurrency, language, setLanguage } = useLanguage();

  return (
    <div>
      <h1>{t('home.hero.title')}</h1>
      <p>{formatCurrency(3500)}</p>
      <button onClick={() => setLanguage('ar')}>العربية</button>
    </div>
  );
}
```

## 🚀 Auto-Initialization System

### What It Does

When an admin logs in for the first time, the system automatically:
1. Checks if the store has been initialized
2. If not initialized, displays a loading screen with message
3. Creates necessary Firestore collections:
   - `products`
   - `orders`
   - `admins`
   - `config`
4. Seeds 5 demo products using the uploaded product images
5. Sets initialization flag to prevent re-initialization

### Demo Products Seeded

The system creates 5 demo products from your uploaded images:

1. **Moroccan Centella Ampoule** - Sérum hydratant
   - Price: 3,500 DZD (was 4,200 DZD)
   - Category: Sérums
   - Stock: 15 units

2. **Anua Serum Minis Set** - Coffret découverte
   - Price: 4,800 DZD (was 5,500 DZD)
   - Category: Sets & Coffrets
   - Stock: 8 units

3. **The Ordinary Glycolic Acid 7% + Retinol 0.5%**
   - Price: 5,200 DZD (was 6,000 DZD)
   - Category: Soins Anti-âge
   - Stock: 12 units

4. **Medicube TXA Niacinamide Set**
   - Price: 6,500 DZD (was 7,800 DZD)
   - Category: Sets & Coffrets
   - Stock: 6 units

5. **Stridex Maximum Pads** - Tampons exfoliants
   - Price: 2,800 DZD
   - Category: Soins Acné
   - Stock: 20 units

All products include:
- French and Arabic titles/descriptions
- Product images from your uploads
- Category classifications
- Stock levels
- Active status
- Promotional pricing

### User Experience

The admin sees:
- **Loading Screen**: "Initialisation du magasin" / "تهيئة المتجر"
- **Message**: "Configuration initiale en cours..." / "جاري الإعداد الأولي..."
- **Description**: Explains what's happening
- **Animation**: Sparkle icon with loading spinner

This runs **only once** per Firebase project. After initialization, admins see the normal dashboard immediately.

### How It Works

The initialization system uses:
- `lib/firebaseInit.ts`: Core initialization logic
- `lib/demoProducts.ts`: Demo product data
- `checkIfInitialized()`: Checks `config/initialization` doc
- `initializeFirebaseData()`: Seeds products and sets flag

## 📁 New Files Added

### Language System
- `/lib/i18n/translations.ts` - All French and Arabic translations
- `/contexts/LanguageContext.tsx` - Language context provider

### Initialization System
- `/lib/firebaseInit.ts` - Firebase initialization service
- `/lib/demoProducts.ts` - Demo products data with images

### Updated Files
- `/app/layout.tsx` - Added LanguageProvider and Arabic font (Cairo)
- `/tailwind.config.ts` - Added font family configuration
- `/components/Header.tsx` - Added language switcher button
- `/app/page.tsx` - Updated with translations and currency formatting
- `/app/admin/dashboard/page.tsx` - Added initialization flow

## 🎨 RTL CSS Classes

Use these Tailwind classes for RTL-aware layouts:

```tsx
// Margins
<div className="ltr:mr-4 rtl:ml-4">  // Right margin in LTR, left in RTL

// Padding
<div className="ltr:pl-6 rtl:pr-6">  // Left padding in LTR, right in RTL

// Icons
<Icon className="ltr:ml-2 rtl:mr-2" />  // Icon spacing

// Arrow rotation
<ArrowRight className="rtl:rotate-180" />  // Flip arrows in RTL
```

## 🔧 Configuration

### Adding New Translations

Edit `/lib/i18n/translations.ts`:

```typescript
export const translations = {
  fr: {
    mySection: {
      myKey: 'French text',
    },
  },
  ar: {
    mySection: {
      myKey: 'Arabic text',
    },
  },
};
```

### Adding New Demo Products

Edit `/lib/demoProducts.ts`:

```typescript
{
  title: 'Product Name',
  titleAr: 'اسم المنتج',
  description: 'Description in French',
  descriptionAr: 'الوصف بالعربية',
  price: 3500,
  oldPrice: 4000,
  category: 'Category Name',
  categoryAr: 'اسم الفئة',
  stock: 10,
  isActive: true,
  images: ['/path/to/image.jpeg'],
}
```

## 📱 Testing

1. **Language Switching**: Click FR | AR in header, verify:
   - Text changes to Arabic/French
   - Page direction changes (RTL/Arabic)
   - Currency format updates
   - Icons flip direction in Arabic

2. **First Admin Login**:
   - Delete `config/initialization` document in Firestore
   - Login to admin
   - Should see initialization screen
   - After completion, should see 5 demo products

3. **Currency Formatting**:
   - All prices should show format: `X,XXX.XX دج`
   - No "DA" or other currency symbols

## 🌟 Benefits

1. **Reach More Customers**: Arabic speakers can shop in their native language
2. **Professional Experience**: Proper RTL support, not just translated text
3. **Easy Setup**: Admin doesn't need to manually create products
4. **Consistent Branding**: Demo products showcase your actual catalog
5. **Zero Manual Work**: Everything initializes automatically

## 🚨 Important Notes

- Language preference saved in localStorage
- Initialization runs only once per Firebase project
- Demo products use your actual uploaded images
- All prices in Algerian Dinar (DZD)
- RTL CSS classes must be used for proper Arabic layout
- Cairo font loads automatically for Arabic text

## 📝 Future Enhancements

Consider adding:
- More languages (English, Spanish, etc.)
- Dynamic product translations (stored in Firestore)
- Language-specific SEO meta tags
- Customizable demo products from admin panel
- Regional pricing by wilaya
