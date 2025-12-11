'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { api, AdminDashboard, AdminUser, Product, Category, ContactMessage } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';

type Tab = 'dashboard' | 'products' | 'categories' | 'users' | 'messages';

export default function AdminPage() {
  const router = useRouter();
  const { user, isAdmin, isLoading: authLoading } = useAuth();
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [dashboard, setDashboard] = useState<AdminDashboard | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Form states
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);
  const [editingCategory, setEditingCategory] = useState<Partial<Category> | null>(null);

  useEffect(() => {
    if (!authLoading && (!user || !isAdmin)) {
      router.push('/');
      return;
    }

    if (isAdmin) {
      fetchData();
    }
  }, [user, isAdmin, authLoading, router]);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [dashboardData, productsData, categoriesData, usersData, messagesData] = await Promise.all([
        api.getAdminDashboard(),
        api.getProducts(),
        api.getCategories(),
        api.getAdminUsers(),
        api.getContactMessages()
      ]);
      setDashboard(dashboardData);
      setProducts(productsData);
      setCategories(categoriesData);
      setUsers(usersData);
      setMessages(messagesData);
    } catch (error) {
      console.error('Error fetching admin data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveProduct = async () => {
    if (!editingProduct) return;
    try {
      if (editingProduct.id) {
        await api.updateProduct(editingProduct.id, editingProduct);
      } else {
        await api.createProduct(editingProduct);
      }
      setEditingProduct(null);
      fetchData();
    } catch (error) {
      console.error('Error saving product:', error);
    }
  };

  const handleDeleteProduct = async (id: number) => {
    if (!confirm('Supprimer ce produit ?')) return;
    try {
      await api.deleteProduct(id);
      fetchData();
    } catch (error) {
      console.error('Error deleting product:', error);
    }
  };

  const handleSaveCategory = async () => {
    if (!editingCategory) return;
    try {
      if (editingCategory.id) {
        await api.updateCategory(editingCategory.id, editingCategory);
      } else {
        await api.createCategory(editingCategory);
      }
      setEditingCategory(null);
      fetchData();
    } catch (error) {
      console.error('Error saving category:', error);
    }
  };

  const handleDeleteCategory = async (id: number) => {
    if (!confirm('Supprimer cette categorie ?')) return;
    try {
      await api.deleteCategory(id);
      fetchData();
    } catch (error) {
      console.error('Error deleting category:', error);
    }
  };

  const handleToggleUserRole = async (userId: number, currentRole: string) => {
    const newRole = currentRole === 'admin' ? 'user' : 'admin';
    try {
      await api.updateUserRole(userId, newRole);
      fetchData();
    } catch (error) {
      console.error('Error updating user role:', error);
    }
  };

  const handleDeleteUser = async (userId: number) => {
    if (!confirm('Supprimer cet utilisateur ?')) return;
    try {
      await api.deleteUser(userId);
      fetchData();
    } catch (error) {
      console.error('Error deleting user:', error);
    }
  };

  const handleDeleteMessage = async (id: number) => {
    if (!confirm('Supprimer ce message ?')) return;
    try {
      await api.deleteContactMessage(id);
      fetchData();
    } catch (error) {
      console.error('Error deleting message:', error);
    }
  };

  if (authLoading || isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  if (!isAdmin) {
    return null;
  }

  const tabs: { key: Tab; label: string }[] = [
    { key: 'dashboard', label: 'Tableau de bord' },
    { key: 'products', label: 'Produits' },
    { key: 'categories', label: 'Categories' },
    { key: 'users', label: 'Utilisateurs' },
    { key: 'messages', label: 'Messages' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold mb-8">Administration</h1>

      {/* Tabs */}
      <div className="border-b mb-6">
        <nav className="flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.key
                  ? 'border-green-600 text-green-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Dashboard Tab */}
      {activeTab === 'dashboard' && dashboard && (
        <div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-gray-500 text-sm">Utilisateurs</h3>
              <p className="text-3xl font-bold text-green-600">{dashboard.stats.total_users}</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-gray-500 text-sm">Produits</h3>
              <p className="text-3xl font-bold text-green-600">{dashboard.stats.total_products}</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-gray-500 text-sm">Categories</h3>
              <p className="text-3xl font-bold text-green-600">{dashboard.stats.total_categories}</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-gray-500 text-sm">Messages</h3>
              <p className="text-3xl font-bold text-green-600">{dashboard.stats.total_messages}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="font-semibold mb-4">Derniers utilisateurs</h3>
              <ul className="space-y-2">
                {dashboard.recent_users.map((u) => (
                  <li key={u.id} className="flex justify-between">
                    <span>{u.username}</span>
                    <span className="text-gray-500 text-sm">{u.role}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="font-semibold mb-4">Derniers messages</h3>
              <ul className="space-y-2">
                {dashboard.recent_messages.map((m) => (
                  <li key={m.id}>
                    <p className="font-medium">{m.subject}</p>
                    <p className="text-gray-500 text-sm">De: {m.name}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Products Tab */}
      {activeTab === 'products' && (
        <div>
          <button
            onClick={() => setEditingProduct({ stock: 0, eco_rating: 5 })}
            className="mb-4 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
          >
            Ajouter un produit
          </button>

          {editingProduct && (
            <div className="bg-white p-6 rounded-lg shadow mb-6">
              <h3 className="font-semibold mb-4">{editingProduct.id ? 'Modifier' : 'Nouveau'} produit</h3>
              <div className="grid grid-cols-2 gap-4">
                <input
                  placeholder="Nom"
                  className="border p-2 rounded"
                  value={editingProduct.name || ''}
                  onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                />
                <select
                  className="border p-2 rounded"
                  value={editingProduct.category_id || ''}
                  onChange={(e) => setEditingProduct({ ...editingProduct, category_id: Number(e.target.value) })}
                >
                  <option value="">Categorie</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
                <input
                  placeholder="Prix"
                  type="number"
                  step="0.01"
                  className="border p-2 rounded"
                  value={editingProduct.price || ''}
                  onChange={(e) => setEditingProduct({ ...editingProduct, price: Number(e.target.value) })}
                />
                <input
                  placeholder="Stock"
                  type="number"
                  className="border p-2 rounded"
                  value={editingProduct.stock || ''}
                  onChange={(e) => setEditingProduct({ ...editingProduct, stock: Number(e.target.value) })}
                />
                <input
                  placeholder="Note eco (1-5)"
                  type="number"
                  min="1"
                  max="5"
                  className="border p-2 rounded"
                  value={editingProduct.eco_rating || ''}
                  onChange={(e) => setEditingProduct({ ...editingProduct, eco_rating: Number(e.target.value) })}
                />
                <input
                  placeholder="URL image"
                  className="border p-2 rounded"
                  value={editingProduct.image_url || ''}
                  onChange={(e) => setEditingProduct({ ...editingProduct, image_url: e.target.value })}
                />
                <textarea
                  placeholder="Description"
                  className="border p-2 rounded col-span-2"
                  value={editingProduct.description || ''}
                  onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                />
              </div>
              <div className="mt-4 flex gap-2">
                <button onClick={handleSaveProduct} className="bg-green-600 text-white px-4 py-2 rounded">Enregistrer</button>
                <button onClick={() => setEditingProduct(null)} className="bg-gray-300 px-4 py-2 rounded">Annuler</button>
              </div>
            </div>
          )}

          <div className="bg-white rounded-lg shadow overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left">Nom</th>
                  <th className="px-4 py-3 text-left">Categorie</th>
                  <th className="px-4 py-3 text-left">Prix</th>
                  <th className="px-4 py-3 text-left">Stock</th>
                  <th className="px-4 py-3 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id} className="border-t">
                    <td className="px-4 py-3">{product.name}</td>
                    <td className="px-4 py-3">{product.category?.name}</td>
                    <td className="px-4 py-3">{Number(product.price).toFixed(2)} EUR</td>
                    <td className="px-4 py-3">{product.stock}</td>
                    <td className="px-4 py-3">
                      <button onClick={() => setEditingProduct(product)} className="text-blue-600 mr-2">Modifier</button>
                      <button onClick={() => handleDeleteProduct(product.id)} className="text-red-600">Supprimer</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Categories Tab */}
      {activeTab === 'categories' && (
        <div>
          <button
            onClick={() => setEditingCategory({})}
            className="mb-4 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
          >
            Ajouter une categorie
          </button>

          {editingCategory && (
            <div className="bg-white p-6 rounded-lg shadow mb-6">
              <h3 className="font-semibold mb-4">{editingCategory.id ? 'Modifier' : 'Nouvelle'} categorie</h3>
              <div className="space-y-4">
                <input
                  placeholder="Nom"
                  className="border p-2 rounded w-full"
                  value={editingCategory.name || ''}
                  onChange={(e) => setEditingCategory({ ...editingCategory, name: e.target.value })}
                />
                <textarea
                  placeholder="Description"
                  className="border p-2 rounded w-full"
                  value={editingCategory.description || ''}
                  onChange={(e) => setEditingCategory({ ...editingCategory, description: e.target.value })}
                />
                <input
                  placeholder="URL image"
                  className="border p-2 rounded w-full"
                  value={editingCategory.image_url || ''}
                  onChange={(e) => setEditingCategory({ ...editingCategory, image_url: e.target.value })}
                />
              </div>
              <div className="mt-4 flex gap-2">
                <button onClick={handleSaveCategory} className="bg-green-600 text-white px-4 py-2 rounded">Enregistrer</button>
                <button onClick={() => setEditingCategory(null)} className="bg-gray-300 px-4 py-2 rounded">Annuler</button>
              </div>
            </div>
          )}

          <div className="bg-white rounded-lg shadow overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left">Nom</th>
                  <th className="px-4 py-3 text-left">Description</th>
                  <th className="px-4 py-3 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((category) => (
                  <tr key={category.id} className="border-t">
                    <td className="px-4 py-3">{category.name}</td>
                    <td className="px-4 py-3">{category.description}</td>
                    <td className="px-4 py-3">
                      <button onClick={() => setEditingCategory(category)} className="text-blue-600 mr-2">Modifier</button>
                      <button onClick={() => handleDeleteCategory(category.id)} className="text-red-600">Supprimer</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Users Tab */}
      {activeTab === 'users' && (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left">Pseudo</th>
                <th className="px-4 py-3 text-left">Role</th>
                <th className="px-4 py-3 text-left">Inscription</th>
                <th className="px-4 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} className="border-t">
                  <td className="px-4 py-3">{u.username}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded text-sm ${u.role === 'admin' ? 'bg-green-100 text-green-800' : 'bg-gray-100'}`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="px-4 py-3">{new Date(u.created_at).toLocaleDateString()}</td>
                  <td className="px-4 py-3">
                    <button onClick={() => handleToggleUserRole(u.id, u.role)} className="text-blue-600 mr-2">
                      {u.role === 'admin' ? 'Retirer admin' : 'Rendre admin'}
                    </button>
                    <button onClick={() => handleDeleteUser(u.id)} className="text-red-600">Supprimer</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Messages Tab */}
      {activeTab === 'messages' && (
        <div className="space-y-4">
          {messages.length === 0 ? (
            <p className="text-gray-500">Aucun message</p>
          ) : (
            messages.map((message) => (
              <div key={message.id} className="bg-white p-6 rounded-lg shadow">
                <div className="flex justify-between mb-2">
                  <h3 className="font-semibold">{message.subject}</h3>
                  <button onClick={() => handleDeleteMessage(message.id)} className="text-red-600">Supprimer</button>
                </div>
                <p className="text-gray-500 text-sm mb-2">De: {message.name} - {new Date(message.created_at).toLocaleString()}</p>
                <p>{message.message}</p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
