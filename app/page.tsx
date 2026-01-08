'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { collection, getDocs, query, where, limit } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Product } from '@/lib/types';
import { useLanguage } from '@/contexts/LanguageContext';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function HomePage() {
  const { t, formatCurrency } = useLanguage();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (typeof window === 'undefined' || !db) {
      setLoading(false);
      return;
    }

    const fetchProducts = async () => {
      try {
        const q = query(
          collection(db, 'products'),
          where('isActive', '==', true),
          limit(6)
        );
        const snapshot = await getDocs(q);
        const productsData = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
          createdAt: doc.data().createdAt?.toDate(),
        })) as Product[];
        setProducts(productsData);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <>
      <Header />
      <main className="min-h-screen">
        <section className="relative bg-gradient-to-br from-background via-secondary/20 to-background py-12 sm:py-16 md:py-24 lg:py-32">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
              <div>
                <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
                  <Sparkles className="h-3 w-3 ltr:mr-1 rtl:ml-1" />
                  {t('home.hero.badge')}
                </Badge>
                <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                  {t('home.hero.title')}
                  <span className="text-primary"> {t('home.hero.titleHighlight')}</span>
                </h1>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  {t('home.hero.description')}
                </p>
                <div className="flex gap-4">
                  <Link href="/products">
                    <Button size="lg" className="gap-2">
                      {t('home.hero.cta')}
                      <ArrowRight className="h-4 w-4 ltr:ml-1 rtl:mr-1 rtl:rotate-180" />
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="relative h-[300px] sm:h-[350px] md:h-[450px] lg:h-[500px] rounded-3xl overflow-hidden bg-gradient-to-br from-secondary/30 to-accent/30 flex items-center justify-center">
                <div className="text-center">
                  <Sparkles className="h-32 w-32 text-primary/20 mx-auto mb-4" />
                  <p className="text-muted-foreground">Aura Cosmetic</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                {t('home.featured.title')}
              </h2>
              <p className="text-muted-foreground">
                {t('home.featured.subtitle')}
              </p>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <Card key={i} className="overflow-hidden">
                    <div className="h-64 bg-muted animate-pulse" />
                    <CardContent className="p-4">
                      <div className="h-4 bg-muted rounded animate-pulse mb-2" />
                      <div className="h-3 bg-muted rounded animate-pulse w-2/3 mb-2" />
                      <div className="h-6 bg-muted rounded animate-pulse w-1/2" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : products.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product, index) => (
                  <Link key={product.id} href={`/products/${product.id}`}>
                    <Card className="overflow-hidden hover:shadow-lg transition-all duration-200 hover:-translate-y-1 cursor-pointer h-full group">
                      <div className="relative h-64 bg-muted overflow-hidden">
                        {product.images?.[0] ? (
                          <Image
                            src={product.images[0]}
                            alt={product.title}
                            fill
                            priority={index < 3}
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        ) : (
                          <div className="h-full flex items-center justify-center">
                            <Sparkles className="h-16 w-16 text-muted-foreground/30" />
                          </div>
                        )}
                        {product.oldPrice && product.oldPrice > product.price && (
                          <Badge className="absolute top-3 ltr:right-3 rtl:left-3 bg-primary">
                            {t('products.promo')}
                          </Badge>
                        )}
                      </div>
                      <CardContent className="p-4">
                        <h3 className="font-semibold mb-2 line-clamp-2">
                          {product.title}
                        </h3>
                        <div className="flex items-center gap-2">
                          <span className="text-lg font-bold text-primary">
                            {formatCurrency(product.price)}
                          </span>
                          {product.oldPrice && product.oldPrice > product.price && (
                            <span className="text-sm text-muted-foreground line-through">
                              {formatCurrency(product.oldPrice)}
                            </span>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground">
                  {t('home.featured.noProducts')}
                </p>
              </div>
            )}

            {products.length > 0 && (
              <div className="text-center mt-12">
                <Link href="/products">
                  <Button variant="outline" size="lg">
                    {t('home.featured.viewAll')}
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </section>

        <section className="py-12 sm:py-16 bg-secondary/20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
              <div>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">{t('home.features.quality.title')}</h3>
                <p className="text-sm text-muted-foreground">
                  {t('home.features.quality.description')}
                </p>
              </div>
              <div>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">{t('home.features.delivery.title')}</h3>
                <p className="text-sm text-muted-foreground">
                  {t('home.features.delivery.description')}
                </p>
              </div>
              <div>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">{t('home.features.service.title')}</h3>
                <p className="text-sm text-muted-foreground">
                  {t('home.features.service.description')}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
