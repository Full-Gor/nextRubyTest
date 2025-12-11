import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-green-800 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">EcoShop</h3>
            <p className="text-green-200">
              Votre marketplace pour des produits ecologiques et durables.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2">
              <li><Link href="/" className="text-green-200 hover:text-white">Accueil</Link></li>
              <li><Link href="/products" className="text-green-200 hover:text-white">Produits</Link></li>
              <li><Link href="/categories" className="text-green-200 hover:text-white">Categories</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Information</h4>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-green-200 hover:text-white">A propos</Link></li>
              <li><Link href="/contact" className="text-green-200 hover:text-white">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <p className="text-green-200">contact@ecoshop.fr</p>
            <p className="text-green-200">01 23 45 67 89</p>
          </div>
        </div>
        <div className="border-t border-green-700 mt-8 pt-8 text-center text-green-200">
          <p>&copy; {new Date().getFullYear()} EcoShop. Tous droits reserves.</p>
        </div>
      </div>
    </footer>
  );
}
