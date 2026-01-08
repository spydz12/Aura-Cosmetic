'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Product } from '@/lib/types';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useCart } from '@/contexts/CartContext';
import { toast } from 'sonner';
import { ArrowLeft, Minus, Plus, ShoppingCart, Sparkles } from 'lucide-react';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { addToCart } = useCart();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    if (!params?.id) {
      setLoading(false);
      return;
    }

    const fetchProduct = async () => {
      try {
        const docRef = doc(db, 'products', params.id as string);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setProduct({
            id: docSnap.id,
            ...docSnap.data(),
            createdAt: docSnap.data().createdAt?.toDate?.(),
          } as Product);
        }
      } catch (error) {
        console.error('Error fetching product:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [params.id]);

  const handleBuyNow = () => {
    if (!product) return;

    if (product.stock === 0) {
      toast.error('Ce produit est en rupture de stock');
      return;
    }

    if (quantity > product.stock) {
      toast.error('Quantité demandée non disponible');
      return;
    }

    addToCart({
      productId: product.id,
      title: product.title,
      price: product.price,
      image: product.images?.[0] || '',
      qty: quantity,
      stock: product.stock,
    });

    router.push('/checkout'); // 🔥 تحويل مباشر للشراء
  };

  if (loading) {
    return (
      <>
        <Header />
        <main className="min-h-screen py-8">
          <div className="container mx-auto px-4 animate-pulse">
            <div className="h-8 bg-muted rounded w-32 mb-8" />
            <div className="grid md:grid-cols-2 gap-8">
              <div className="h-96 bg-muted rounded" />
              <div className="space-y-4">
                <div className="h-8 bg-muted rounded" />
                <div className="h-4 bg-muted rounded w-2/3" />
                <div className="h-24 bg-muted rounded" />
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  if (!product) {
    return (
      <>
        <Header />
        <main className="min-h-screen py-8">
          <div className="container mx-auto px-4 text-center">
            <p className="text-muted-foreground">Produit non trouvé</p>
            <Button onClick={() => router.push('/products')} className="mt-4">
              Retour aux produits
            </Button>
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
          <Button
            variant="ghost"
            onClick={() => router.back()}
            className="mb-6 gap-2 h-10"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour
          </Button>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Images */}
            <div>
              <Card className="overflow-hidden mb-4">
                <div className="relative h-[350px] md:h-[500px] bg-muted">
                  {product.images?.[selectedImage] ? (
                    <Image
                      src={product.images[selectedImage]}
                      alt={product.title}
                      fill
                      className="object-cover"
                      priority
                    />
                  ) : (
                    <div className="h-full flex items-center justify-center">
                      <Sparkles className="h-32 w-32 text-muted-foreground/30" />
                    </div>
                  )}
                </div>
              </Card>

              {product.images && product.images.length > 1 && (
                <div className="grid grid-cols-4 gap-2">
                  {product.images.map((img, idx) => (
                    <Card
                      key={idx}
                      className={`cursor-pointer ${
                        selectedImage === idx ? 'ring-2 ring-primary' : ''
                      }`}
                      onClick={() => setSelectedImage(idx)}
                    >
                      <div className="relative h-20 bg-muted">
                        <Image src={img} alt="" fill className="object-cover" />
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </div>

            {/* Details */}
            <div className="space-y-4">
              {product.oldPrice && product.oldPrice > product.price && (
                <Badge className="bg-primary">Promo</Badge>
              )}

              <h1 className="text-3xl font-bold">{product.title}</h1>

              <div className="flex gap-3 items-center">
                <span className="text-3xl font-bold text-primary">
                  {product.price.toFixed(2)} DA
                </span>
                {product.oldPrice && (
                  <span className="line-through text-muted-foreground">
                    {product.oldPrice.toFixed(2)} DA
                  </span>
                )}
              </div>

              <Card>
                <CardContent className="p-4">
                  <p className="font-medium mb-2">Disponibilité</p>
                  {product.stock > 0 ? (
                    <Badge className="bg-green-100 text-green-700">
                      En stock ({product.stock})
                    </Badge>
                  ) : (
                    <Badge className="bg-red-100 text-red-700">Épuisé</Badge>
                  )}
                </CardContent>
              </Card>

              <p className="text-muted-foreground">{product.description}</p>

              {product.stock > 0 && (
                <>
                  <div>
                    <p className="font-medium mb-2">Quantité</p>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <span className="w-12 text-center font-semibold">
                        {quantity}
                      </span>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() =>
                          setQuantity(Math.min(product.stock, quantity + 1))
                        }
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <Button
                    size="lg"
                    className="w-full h-12 gap-2"
                    onClick={handleBuyNow}
                  >
                    <ShoppingCart className="h-5 w-5" />
                    Acheter maintenant
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}