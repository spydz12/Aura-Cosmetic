'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useCart } from '@/contexts/CartContext';
import { Minus, Plus, Trash2, ShoppingBag, Sparkles } from 'lucide-react';

export default function CartPage() {
  const router = useRouter();
  const { items, updateQuantity, removeFromCart, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <>
        <Header />
        <main className="min-h-screen py-16">
          <div className="container mx-auto px-4 text-center">
            <ShoppingBag className="h-24 w-24 text-muted-foreground/30 mx-auto mb-6" />
            <h1 className="text-2xl font-bold mb-4">Votre panier est vide</h1>
            <p className="text-muted-foreground mb-8">
              Découvrez nos produits et ajoutez-les à votre panier
            </p>
            <Link href="/products">
              <Button size="lg">Découvrir nos produits</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="min-h-screen py-8">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold mb-8">Mon Panier</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <Card key={item.productId} className="transition-all duration-200">
                  <CardContent className="p-4 sm:p-6">
                    <div className="flex flex-col sm:flex-row gap-4">
                      <div className="relative w-20 h-20 sm:w-24 sm:h-24 bg-muted rounded flex-shrink-0 overflow-hidden">
                        {item.image ? (
                          <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            className="object-cover rounded"
                          />
                        ) : (
                          <div className="h-full flex items-center justify-center">
                            <Sparkles className="h-8 w-8 text-muted-foreground/30" />
                          </div>
                        )}
                      </div>

                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <h3 className="font-semibold mb-1 sm:mb-2 line-clamp-2">{item.title}</h3>
                          <p className="text-base sm:text-lg font-bold text-primary transition-all duration-200">
                            {item.price.toFixed(2)} DA
                          </p>
                        </div>

                        <div className="flex flex-row items-center justify-between gap-3 mt-3 sm:mt-4">
                          <div className="flex items-center gap-2">
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-10 w-10 sm:h-9 sm:w-9 touch-manipulation"
                              onClick={() =>
                                updateQuantity(item.productId, item.qty - 1)
                              }
                            >
                              <Minus className="h-4 w-4" />
                            </Button>
                            <span className="w-10 text-center font-semibold">
                              {item.qty}
                            </span>
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-10 w-10 sm:h-9 sm:w-9 touch-manipulation"
                              onClick={() =>
                                updateQuantity(item.productId, item.qty + 1)
                              }
                              disabled={item.qty >= item.stock}
                            >
                              <Plus className="h-4 w-4" />
                            </Button>
                          </div>

                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-destructive hover:text-destructive hover:bg-destructive/10 h-10 sm:h-9 touch-manipulation"
                            onClick={() => removeFromCart(item.productId)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>

                      <div className="text-right sm:flex sm:flex-col sm:justify-center sm:min-w-[100px]">
                        <p className="font-bold text-lg transition-all duration-200">
                          {(item.price * item.qty).toFixed(2)} DA
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div>
              <Card className="lg:sticky lg:top-20">
                <CardContent className="p-6">
                  <h2 className="text-xl font-bold mb-6">Résumé</h2>

                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Sous-total</span>
                      <span className="font-semibold transition-all duration-200">
                        {totalPrice.toFixed(2)} DA
                      </span>
                    </div>
                    <div className="flex justify-between text-lg font-bold border-t pt-3">
                      <span>Total</span>
                      <span className="text-primary transition-all duration-200">
                        {totalPrice.toFixed(2)} DA
                      </span>
                    </div>
                  </div>

                  <Button
                    size="lg"
                    className="w-full h-12 text-base touch-manipulation"
                    onClick={() => router.push('/checkout')}
                  >
                    Passer la commande
                  </Button>

                  <Link href="/products">
                    <Button variant="ghost" className="w-full mt-2 h-11 touch-manipulation">
                      Continuer mes achats
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
