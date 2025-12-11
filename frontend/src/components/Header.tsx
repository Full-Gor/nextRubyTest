'use client';

import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { useCart } from '@/contexts/CartContext';
import { useState } from 'react';

export default function Header() {
  const { user, logout, isAdmin } = useAuth();
  const { cart } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-green-700 text-white shadow-lg">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold">
              EcoShop
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <Link href="/" className="hover:text-green-200 transition">
              Accueil
            </Link>
            <Link href="/products" className="hover:text-green-200 transition">
              Produits
            </Link>
            <Link href="/categories" className="hover:text-green-200 transition">
              Categories
            </Link>
            <Link href="/about" className="hover:text-green-200 transition">
              A propos
            </Link>
            <Link href="/contact" className="hover:text-green-200 transition">
              Contact
            </Link>

            {user ? (
              <>
                <Link href="/favorites" className="hover:text-green-200 transition">
                  Favoris
                </Link>
                <Link href="/cart" className="hover:text-green-200 transition relative">
                  Panier
                  {cart && cart.items_count > 0 && (
                    <span className="absolute -top-2 -right-4 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {cart.items_count}
                    </span>
                  )}
                </Link>
                {isAdmin && (
                  <Link href="/admin" className="hover:text-green-200 transition">
                    Admin
                  </Link>
                )}
                <span className="text-green-200">Bonjour, {user.username}</span>
                <button
                  onClick={logout}
                  className="bg-green-600 hover:bg-green-500 px-4 py-2 rounded transition"
                >
                  Deconnexion
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="hover:text-green-200 transition"
                >
                  Connexion
                </Link>
                <Link
                  href="/register"
                  className="bg-green-600 hover:bg-green-500 px-4 py-2 rounded transition"
                >
                  Inscription
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-white hover:text-green-200"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col space-y-3">
              <Link href="/" className="hover:text-green-200 transition">Accueil</Link>
              <Link href="/products" className="hover:text-green-200 transition">Produits</Link>
              <Link href="/categories" className="hover:text-green-200 transition">Categories</Link>
              <Link href="/about" className="hover:text-green-200 transition">A propos</Link>
              <Link href="/contact" className="hover:text-green-200 transition">Contact</Link>
              {user ? (
                <>
                  <Link href="/favorites" className="hover:text-green-200 transition">Favoris</Link>
                  <Link href="/cart" className="hover:text-green-200 transition">
                    Panier {cart && cart.items_count > 0 && `(${cart.items_count})`}
                  </Link>
                  {isAdmin && <Link href="/admin" className="hover:text-green-200 transition">Admin</Link>}
                  <button onClick={logout} className="text-left hover:text-green-200 transition">Deconnexion</button>
                </>
              ) : (
                <>
                  <Link href="/login" className="hover:text-green-200 transition">Connexion</Link>
                  <Link href="/register" className="hover:text-green-200 transition">Inscription</Link>
                </>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
