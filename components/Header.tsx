'use client';

import Link from 'next/link';
import { ShoppingCart, User, Languages } from 'lucide-react';
import { Logo } from './Logo';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from './ui/button';

export function Header() {
  const { totalItems } = useCart();
  const { isAdmin } = useAuth();
  const { language, setLanguage, t } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === 'fr' ? 'ar' : 'fr');
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="container mx-auto px-4">
        <div className="flex h-20 items-center justify-between">
          <Link href="/">
            <Logo />
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-foreground/80 hover:text-primary transition-colors">
              {t('common.home')}
            </Link>
            <Link href="/products" className="text-foreground/80 hover:text-primary transition-colors">
              {t('common.products')}
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleLanguage}
              className="gap-2 font-semibold"
            >
              <Languages className="h-4 w-4" />
              {language === 'fr' ? 'FR' : 'AR'}
            </Button>

            {isAdmin && (
              <Link href="/admin">
                <Button variant="outline" size="sm">
                  <User className="h-4 w-4 ltr:mr-2 rtl:ml-2" />
                  {t('common.admin')}
                </Button>
              </Link>
            )}
            <Link href="/cart" className="relative">
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 ltr:-right-1 rtl:-left-1 h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-bold">
                    {totalItems}
                  </span>
                )}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
