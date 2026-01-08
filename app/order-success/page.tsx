'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, Copy, MessageCircle } from 'lucide-react';
import { toast } from 'sonner';

const WHATSAPP_NUMBERS = [
  { label: 'Vendeur 1', number: '+213699081926' },
  { label: 'Vendeur 2', number: '+213670413655' },
  { label: 'Vendeur 3', number: '+213779124978' },
];

function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const orderId = searchParams.get('orderId');

  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!orderId) {
      setError('Numéro de commande manquant');
      setLoading(false);
      return;
    }

    const fetchOrder = async () => {
      try {
        const ref = doc(db, 'orders', orderId);
        const snap = await getDoc(ref);

        if (!snap.exists()) {
          setError('Commande introuvable');
          return;
        }

        setOrder({
          id: snap.id,
          ...snap.data(),
          createdAt: snap.data().createdAt?.toDate?.(),
        });
      } catch (e) {
        console.error(e);
        setError('Erreur lors du chargement de la commande');
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [orderId]);

  const customer = order?.customerInfo ?? {};
  const items = order?.items ?? [];
  const totalPrice = order?.totalPrice ?? 0;

  const generateMessage = () => {
    const itemsText = items
      .map(
        (i: any) =>
          `• ${i.title} x ${i.qty} = ${(i.price * i.qty).toFixed(2)} DA`
      )
      .join('\n');

    return `*Aura Cosmetic - Nouvelle Commande*

ID: ${order.id}

Client:
Nom: ${customer.fullName ?? '—'}
Téléphone: ${customer.phone ?? '—'}

Adresse:
${customer.wilaya ?? ''} ${customer.commune ?? ''}
${customer.address ?? ''}

Articles:
${itemsText}

*Total: ${totalPrice.toFixed(2)} DA*`;
  };

  const copyMessage = () => {
    navigator.clipboard.writeText(generateMessage());
    toast.success('Message copié');
  };

  const sendWhatsApp = (number: string) => {
    const msg = encodeURIComponent(generateMessage());
    window.open(`https://wa.me/${number.replace('+', '')}?text=${msg}`);
  };

  if (loading) {
    return (
      <>
        <Header />
        <main className="min-h-screen py-16 text-center">
          <p>Chargement de la commande...</p>
        </main>
        <Footer />
      </>
    );
  }

  if (error || !order) {
    return (
      <>
        <Header />
        <main className="min-h-screen py-16 text-center">
          <h1 className="text-2xl font-bold mb-4">Erreur</h1>
          <p className="mb-4">{error}</p>
          <Button onClick={() => router.push('/')}>Retour à l’accueil</Button>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="min-h-screen py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-8">
            <CheckCircle2 className="mx-auto h-14 w-14 text-green-600 mb-3" />
            <h1 className="text-3xl font-bold">Commande confirmée</h1>
            <p className="text-muted-foreground">
              Merci pour votre commande
            </p>
          </div>

          <Card className="mb-6">
            <CardContent className="p-6 space-y-4">
              <div className="flex justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Commande</p>
                  <p className="font-mono font-bold">{order.id}</p>
                </div>
                <Badge>EN ATTENTE</Badge>
              </div>

              <div>
                <p className="font-semibold mb-1">Client</p>
                <p>{customer.fullName ?? 'Client inconnu'}</p>
                <p>{customer.phone ?? '--'}</p>
              </div>

              <div>
                <p className="font-semibold mb-1">Adresse</p>
                <p>
                  {customer.wilaya} {customer.commune}
                </p>
                <p>{customer.address}</p>
              </div>

              <div>
                <p className="font-semibold mb-2">Articles</p>
                {items.map((i: any, idx: number) => (
                  <div key={idx} className="flex justify-between text-sm">
                    <span>
                      {i.title} x {i.qty}
                    </span>
                    <span>
                      {(i.price * i.qty).toFixed(2)} DA
                    </span>
                  </div>
                ))}
                <div className="flex justify-between font-bold mt-2">
                  <span>Total</span>
                  <span>{totalPrice.toFixed(2)} DA</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="mb-6">
            <CardContent className="p-6">
              <p className="font-semibold mb-4">
                Envoyer la commande par WhatsApp
              </p>

              <div className="grid md:grid-cols-3 gap-3 mb-4">
                {WHATSAPP_NUMBERS.map((w) => (
                  <Button
                    key={w.number}
                    onClick={() => sendWhatsApp(w.number)}
                    className="gap-2"
                  >
                    <MessageCircle className="h-4 w-4" />
                    {w.label}
                  </Button>
                ))}
              </div>

              <Button
                variant="outline"
                className="w-full gap-2"
                onClick={copyMessage}
              >
                <Copy className="h-4 w-4" />
                Copier le message
              </Button>
            </CardContent>
          </Card>

          <div className="text-center">
            <Button onClick={() => router.push('/products')}>
              Continuer mes achats
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={<p className="text-center py-20">Chargement…</p>}>
      <OrderSuccessContent />
    </Suspense>
  );
}