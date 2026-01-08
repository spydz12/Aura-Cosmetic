'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { ALGERIAN_WILAYAS } from '@/lib/wilayas';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useCart } from '@/contexts/CartContext';
import { toast } from 'sonner';
import { ArrowLeft } from 'lucide-react';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, totalPrice, clearCart } = useCart();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    wilaya: '',
    commune: '',
    address: '',
    note: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // ✅ Validations
    if (
      !formData.name.trim() ||
      !formData.phone.trim() ||
      !formData.wilaya ||
      !formData.commune.trim() ||
      !formData.address.trim()
    ) {
      toast.error('Veuillez remplir tous les champs obligatoires');
      return;
    }

    if (formData.name.trim().length < 3) {
      toast.error('Veuillez entrer votre nom complet');
      return;
    }

    if (items.length === 0) {
      toast.error('Votre panier est vide');
      return;
    }

    setLoading(true);

    try {
      // ✅ STRUCTURE COMPATIBLE AVEC ADMIN APP
      const orderData = {
        customerInfo: {
          fullName: formData.name.trim(),
          phone: formData.phone.trim(),
          wilaya: formData.wilaya,
          commune: formData.commune.trim(),
          address: formData.address.trim(),
          note: formData.note.trim(),
        },

        items: items.map((item) => ({
          productId: item.productId,
          title: item.title,
          price: item.price,
          qty: item.qty,
        })),

        totalPrice: totalPrice,
        status: 'pending',
        createdAt: serverTimestamp(),
      };

      const docRef = await addDoc(collection(db, 'orders'), orderData);

      clearCart();
      router.push(`/order-success?orderId=${docRef.id}`);
    } catch (error) {
      console.error('Error creating order:', error);
      toast.error('Une erreur est survenue lors de la création de la commande');
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <>
        <Header />
        <main className="min-h-screen py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-2xl font-bold mb-4">
              Votre panier est vide
            </h1>
            <Button onClick={() => router.push('/products')}>
              Découvrir nos produits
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
        <div className="container mx-auto px-4 max-w-4xl">
          <Button
            variant="ghost"
            onClick={() => router.back()}
            className="mb-6 gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour
          </Button>

          <h1 className="text-3xl font-bold mb-8">
            Finaliser la commande
          </h1>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* FORM */}
            <div className="lg:col-span-2">
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-xl font-bold mb-6">
                    Informations de livraison
                  </h2>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <Label htmlFor="name">Nom complet *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            name: e.target.value,
                          })
                        }
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="phone">
                        Numéro de téléphone *
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="0555123456"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            phone: e.target.value,
                          })
                        }
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="wilaya">Wilaya *</Label>
                      <Select
                        value={formData.wilaya}
                        onValueChange={(value) =>
                          setFormData({
                            ...formData,
                            wilaya: value,
                          })
                        }
                        required
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionnez votre wilaya" />
                        </SelectTrigger>
                        <SelectContent>
                          {ALGERIAN_WILAYAS.map((wilaya) => (
                            <SelectItem
                              key={wilaya}
                              value={wilaya}
                            >
                              {wilaya}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="commune">Commune *</Label>
                      <Input
                        id="commune"
                        value={formData.commune}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            commune: e.target.value,
                          })
                        }
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="address">
                        Adresse complète *
                      </Label>
                      <Textarea
                        id="address"
                        rows={3}
                        value={formData.address}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            address: e.target.value,
                          })
                        }
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="note">
                        Note (optionnel)
                      </Label>
                      <Textarea
                        id="note"
                        rows={2}
                        placeholder="Instructions de livraison ou commentaires..."
                        value={formData.note}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            note: e.target.value,
                          })
                        }
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full"
                      disabled={loading}
                    >
                      {loading
                        ? 'Traitement...'
                        : 'Confirmer la commande'}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* SUMMARY */}
            <div>
              <Card className="sticky top-24">
                <CardContent className="p-6">
                  <h2 className="text-xl font-bold mb-6">
                    Résumé
                  </h2>

                  <div className="space-y-3 mb-6">
                    {items.map((item) => (
                      <div
                        key={item.productId}
                        className="flex justify-between text-sm"
                      >
                        <span className="text-muted-foreground">
                          {item.title} x{item.qty}
                        </span>
                        <span className="font-semibold">
                          {(item.price * item.qty).toFixed(2)} DA
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t pt-3 mb-6">
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total</span>
                      <span className="text-primary">
                        {totalPrice.toFixed(2)} DA
                      </span>
                    </div>
                  </div>

                  <div className="bg-muted p-4 rounded-lg text-sm text-muted-foreground">
                    En passant commande, vous acceptez nos conditions générales de vente.
                  </div>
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