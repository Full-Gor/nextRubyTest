'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { api, Product, Category } from '@/lib/api';
import ProductCard from '@/components/ProductCard';
import { useAuth } from '@/contexts/AuthContext';

export default function CategoryDetailPage() {
  const params = useParams();
  const { user } = useAuth();
  const [category, setCategory] = useState<Category | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [favorites, setFavorites] = useState<Set<number>>(new Set());
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const categoryData = await api.getCategory(Number(params.id));
        setCategory(categoryData);
        setProducts(categoryData.products || []);

        if (user) {
          const favoritesData = await api.getFavorites();
          setFavorites(new Set(favoritesData.map(f => f.product.id)));
        }
      } catch (error) {
        console.error('Error fetching category:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [params.id, user]);

  const handleFavoriteToggle = async (productId: number, isFavorite: boolean) => {
    try {
      if (isFavorite) {
        await api.removeFavorite(productId);
        setFavorites(prev => {
          const next = new Set(prev);
          next.delete(productId);
          return next;
        });
      } else {
        await api.addFavorite(productId);
        setFavorites(prev => new Set(prev).add(productId));
      }
    } catch (error) {
      console.error('Error toggling favorite:', error);
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  if (!category) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <p>Categorie non trouvee</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link href="/categories" className="text-green-600 hover:text-green-700 mb-6 inline-block">
        ← Retour aux categories
      </Link>

      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">{category.name}</h1>
        <p className="text-gray-600">{category.description}</p>
      </div>

      {products.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">Aucun produit dans cette categorie</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isFavorite={favorites.has(product.id)}
              onFavoriteToggle={user ? handleFavoriteToggle : undefined}
            />
          ))}
        </div>
      )}
    </div>
  );
}
