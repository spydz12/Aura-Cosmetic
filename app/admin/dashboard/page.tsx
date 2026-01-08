'use client';

import { useEffect, useState, useMemo } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { initializeFirebaseData, checkIfInitialized } from '@/lib/firebaseInit';
import { useLanguage } from '@/contexts/LanguageContext';
import { AdminLayout } from '@/components/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Package, ShoppingBag, AlertCircle, TrendingUp, Loader2, Sparkles } from 'lucide-react';
import { toast } from 'sonner';

export default function AdminDashboardPage() {
  const { t } = useLanguage();
  const [stats, setStats] = useState({
    totalProducts: 0,
    activeProducts: 0,
    totalOrders: 0,
    pendingOrders: 0,
  });
  const [isInitializing, setIsInitializing] = useState(true);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !db) {
      setIsInitializing(false);
      return;
    }

    const initializeAndFetch = async () => {
      try {
        const initialized = await checkIfInitialized();

        if (!initialized) {
          setIsInitializing(true);
          await initializeFirebaseData();
          setIsInitialized(true);
          await new Promise(resolve => setTimeout(resolve, 1000));
        }

        const productsSnapshot = await getDocs(collection(db, 'products'));
        const activeProductsCount = productsSnapshot.docs.filter(
          (doc) => doc.data().isActive === true
        ).length;

        const ordersSnapshot = await getDocs(collection(db, 'orders'));
        const pendingOrdersCount = ordersSnapshot.docs.filter(
          (doc) => doc.data().status === 'pending'
        ).length;

        setStats({
          totalProducts: productsSnapshot.size,
          activeProducts: activeProductsCount,
          totalOrders: ordersSnapshot.size,
          pendingOrders: pendingOrdersCount,
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
        toast.error('Erreur lors de l\'initialisation');
      } finally {
        setIsInitializing(false);
      }
    };

    initializeAndFetch();
  }, []);

  const statsCards = useMemo(() => [
    {
      title: t('admin.dashboard.totalProducts'),
      value: stats.totalProducts,
      icon: Package,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      title: t('admin.dashboard.activeProducts'),
      value: stats.activeProducts,
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      title: t('admin.dashboard.totalOrders'),
      value: stats.totalOrders,
      icon: ShoppingBag,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      title: t('admin.dashboard.pendingOrders'),
      value: stats.pendingOrders,
      icon: AlertCircle,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
    },
  ], [stats, t]);

  if (isInitializing) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <Card className="w-full max-w-md">
            <CardContent className="p-12">
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="relative">
                  <Sparkles className="h-16 w-16 text-primary animate-pulse" />
                  <Loader2 className="h-8 w-8 text-primary/60 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-spin" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">
                    {t('admin.initialization.title')}
                  </h3>
                  <p className="text-muted-foreground">
                    {t('admin.initialization.message')}
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    {t('admin.initialization.description')}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div>
        <h1 className="text-3xl font-bold mb-8">{t('admin.dashboard.title')}</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statsCards.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.title}>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {stat.title}
                  </CardTitle>
                  <div className={`p-2 rounded-full ${stat.bgColor}`}>
                    <Icon className={`h-4 w-4 ${stat.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{stat.value}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle>{t('admin.dashboard.welcome')}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                {t('admin.dashboard.welcomeText')}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}
