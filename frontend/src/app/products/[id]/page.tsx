'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { api, Product } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';
import { useCart } from '@/contexts/CartContext';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [isAddingToCart, setIsAddingToCart] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const productData = await api.getProduct(Number(params.id));
        setProduct(productData);

        if (user) {
          const { is_favorite } = await api.checkFavorite(Number(params.id));
          setIsFavorite(is_favorite);
        }
      } catch (error) {
        console.error('Error fetching product:', error);
        router.push('/products');
      } finally {
        setIsLoading(false);
      }
    };
    fetchProduct();
  }, [params.id, user, router]);

  const handleAddToCart = async () => {
    if (!user || !product) return;
    setIsAddingToCart(true);
    try {
      await addToCart(product.id, quantity);
      alert('Produit ajoute au panier !');
    } catch (error) {
      console.error('Error adding to cart:', error);
    } finally {
      setIsAddingToCart(false);
    }
  };

  const handleFavoriteToggle = async () => {
    if (!user || !product) return;
    try {
      if (isFavorite) {
        await api.removeFavorite(product.id);
        setIsFavorite(false);
      } else {
        await api.addFavorite(product.id);
        setIsFavorite(true);
      }
    } catch (error) {
      console.error('Error toggling favorite:', error);
    }
  };

  const renderEcoRating = (rating: number) => {
    return (
      <div className="flex items-center">
        {[...Array(5)].map((_, i) => (
          <svg
            key={i}
            className={`w-6 h-6 ${i < rating ? 'text-green-500' : 'text-gray-300'}`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
        <span className="ml-2 text-gray-600">Note Eco</span>
      </div>
    );
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  if (!product) {
    return null;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link href="/products" className="text-green-600 hover:text-green-700 mb-6 inline-block">
        ← Retour aux produits
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Product Image */}
        <div className="relative h-96 md:h-[500px] bg-gray-100 rounded-lg overflow-hidden">
          <Image
            src={product.image_url || '/placeholder.png'}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

        {/* Product Info */}
        <div>
          <div className="mb-2">
            <Link
              href={`/categories/${product.category_id}`}
              className="text-green-600 hover:text-green-700"
            >
              {product.category?.name}
            </Link>
          </div>
          <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
          <div className="mb-4">
            {renderEcoRating(product.eco_rating)}
          </div>
          <p className="text-gray-600 mb-6">{product.description}</p>
          <div className="text-3xl font-bold text-green-700 mb-6">
            {Number(product.price).toFixed(2)} EUR
          </div>

          {product.stock > 0 ? (
            <p className="text-green-600 mb-6">
              En stock ({product.stock} disponibles)
            </p>
          ) : (
            <p className="text-red-600 mb-6">Rupture de stock</p>
          )}

          {user ? (
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <label className="text-gray-700">Quantite:</label>
                <div className="flex items-center border rounded">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-1 hover:bg-gray-100"
                  >
                    -
                  </button>
                  <span className="px-4 py-1 border-x">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    className="px-3 py-1 hover:bg-gray-100"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={handleAddToCart}
                  disabled={isAddingToCart || product.stock === 0}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded-lg font-semibold transition disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  {isAddingToCart ? 'Ajout...' : 'Ajouter au panier'}
                </button>
                <button
                  onClick={handleFavoriteToggle}
                  className={`p-3 rounded-lg border-2 transition ${
                    isFavorite
                      ? 'border-red-500 text-red-500'
                      : 'border-gray-300 text-gray-400 hover:border-red-500 hover:text-red-500'
                  }`}
                >
                  <svg
                    className="w-6 h-6"
                    fill={isFavorite ? 'currentColor' : 'none'}
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-gray-100 p-4 rounded-lg">
              <p className="text-gray-600">
                <Link href="/login" className="text-green-600 hover:text-green-700 font-semibold">
                  Connectez-vous
                </Link>{' '}
                pour ajouter ce produit au panier
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
