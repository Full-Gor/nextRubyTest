# Clear existing data
puts "Cleaning database..."
CartItem.destroy_all
Cart.destroy_all
Favorite.destroy_all
Product.destroy_all
Category.destroy_all
User.destroy_all
ContactMessage.destroy_all

# Create admin user
puts "Creating admin user..."
admin = User.create!(
  username: 'admin',
  password: 'admin123',
  role: 'admin'
)

# Create test user
puts "Creating test user..."
user = User.create!(
  username: 'user',
  password: 'user123',
  role: 'user'
)

# Create 5 categories
puts "Creating categories..."
categories = [
  {
    name: 'Alimentation Bio',
    description: 'Produits alimentaires biologiques et naturels',
    image_url: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400'
  },
  {
    name: 'Maison Ecologique',
    description: 'Produits pour une maison respectueuse de environnement',
    image_url: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400'
  },
  {
    name: 'Mode Durable',
    description: 'Vetements et accessoires eco-responsables',
    image_url: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400'
  },
  {
    name: 'Cosmetiques Naturels',
    description: 'Soins et beaute sans produits chimiques',
    image_url: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400'
  },
  {
    name: 'Zero Dechet',
    description: 'Produits pour reduire votre empreinte ecologique',
    image_url: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=400'
  }
].map { |cat| Category.create!(cat) }

# Create 30 products (6 per category)
puts "Creating products..."

# Alimentation Bio products
products_alimentation = [
  { name: 'Huile Olive Bio Extra Vierge', description: 'Huile olive premiere pression a froid, certifiee biologique', price: 12.99, stock: 50, eco_rating: 5 },
  { name: 'Miel de Fleurs Sauvages Bio', description: 'Miel pur recolte de maniere durable', price: 8.50, stock: 30, eco_rating: 5 },
  { name: 'Cafe Equitable Arabica', description: 'Cafe commerce equitable, torrefaction artisanale', price: 15.00, stock: 40, eco_rating: 4 },
  { name: 'The Vert Matcha Bio', description: 'Poudre de the matcha japonais certifie bio', price: 22.00, stock: 25, eco_rating: 5 },
  { name: 'Chocolat Noir 85% Equitable', description: 'Chocolat noir intense du commerce equitable', price: 4.50, stock: 60, eco_rating: 4 },
  { name: 'Quinoa Bio du Perou', description: 'Quinoa blanc biologique source de proteines', price: 6.99, stock: 45, eco_rating: 5 }
]

# Maison Ecologique products
products_maison = [
  { name: 'Lessive Ecologique Lavande', description: 'Lessive naturelle aux huiles essentielles', price: 9.99, stock: 35, eco_rating: 5 },
  { name: 'Eponge Naturelle Loofah', description: 'Eponge vegetale biodegradable', price: 3.50, stock: 80, eco_rating: 5 },
  { name: 'Bougie Soja Parfumee', description: 'Bougie artisanale cire de soja', price: 14.00, stock: 40, eco_rating: 4 },
  { name: 'Savon Vaisselle Solide', description: 'Savon zero dechet pour la vaisselle', price: 5.99, stock: 55, eco_rating: 5 },
  { name: 'Spray Nettoyant Multi-Usage', description: 'Nettoyant naturel sans produits chimiques', price: 7.50, stock: 45, eco_rating: 4 },
  { name: 'Sac a Vrac Coton Bio', description: 'Lot de 5 sacs reutilisables', price: 12.00, stock: 60, eco_rating: 5 }
]

# Mode Durable products
products_mode = [
  { name: 'T-shirt Coton Bio Unisexe', description: 'T-shirt basique en coton biologique', price: 25.00, stock: 100, eco_rating: 5 },
  { name: 'Jean Recycle Slim', description: 'Jean fabrique a partir de coton recycle', price: 65.00, stock: 30, eco_rating: 4 },
  { name: 'Sneakers Vegan', description: 'Chaussures sport en materiaux vegetaux', price: 89.00, stock: 25, eco_rating: 5 },
  { name: 'Sac a Dos Chanvre', description: 'Sac a dos durable en fibres de chanvre', price: 55.00, stock: 20, eco_rating: 5 },
  { name: 'Echarpe Laine Ethique', description: 'Echarpe en laine de moutons eleves en liberte', price: 35.00, stock: 35, eco_rating: 4 },
  { name: 'Casquette Bambou', description: 'Casquette legere en fibre de bambou', price: 28.00, stock: 40, eco_rating: 5 }
]

# Cosmetiques Naturels products
products_cosmetiques = [
  { name: 'Creme Visage Aloe Vera', description: 'Creme hydratante 100% naturelle', price: 18.00, stock: 45, eco_rating: 5 },
  { name: 'Shampoing Solide Ortie', description: 'Shampoing zero dechet fortifiant', price: 8.99, stock: 60, eco_rating: 5 },
  { name: 'Deodorant Pierre Alun', description: 'Deodorant naturel longue duree', price: 6.50, stock: 70, eco_rating: 5 },
  { name: 'Huile Visage Argan Bio', description: 'Huile pure argan du Maroc', price: 24.00, stock: 30, eco_rating: 4 },
  { name: 'Baume Levres Cire Abeille', description: 'Baume nourrissant naturel', price: 4.99, stock: 80, eco_rating: 5 },
  { name: 'Savon Surgras Karite', description: 'Savon doux pour peaux sensibles', price: 5.50, stock: 65, eco_rating: 5 }
]

# Zero Dechet products
products_zerodechet = [
  { name: 'Gourde Inox 750ml', description: 'Gourde reutilisable acier inoxydable', price: 19.99, stock: 50, eco_rating: 5 },
  { name: 'Pailles Bambou (lot de 6)', description: 'Pailles reutilisables avec brosse', price: 7.99, stock: 70, eco_rating: 5 },
  { name: 'Bee Wrap (lot de 3)', description: 'Emballages alimentaires a la cire abeille', price: 15.00, stock: 45, eco_rating: 5 },
  { name: 'Brosse a Dents Bambou', description: 'Brosse a dents biodegradable', price: 3.99, stock: 100, eco_rating: 5 },
  { name: 'Cup Menstruelle Silicone', description: 'Protection periodique reutilisable', price: 22.00, stock: 40, eco_rating: 5 },
  { name: 'Boite Repas Inox', description: 'Lunch box sans plastique', price: 25.00, stock: 35, eco_rating: 5 }
]

all_products = [
  { category: categories[0], products: products_alimentation },
  { category: categories[1], products: products_maison },
  { category: categories[2], products: products_mode },
  { category: categories[3], products: products_cosmetiques },
  { category: categories[4], products: products_zerodechet }
]

all_products.each do |group|
  group[:products].each_with_index do |product, index|
    Product.create!(
      name: product[:name],
      description: product[:description],
      price: product[:price],
      stock: product[:stock],
      eco_rating: product[:eco_rating],
      category: group[:category],
      image_url: "https://picsum.photos/seed/#{group[:category].id}#{index}/400/400"
    )
  end
end

puts "Seed completed!"
puts "- #{User.count} users created"
puts "- #{Category.count} categories created"
puts "- #{Product.count} products created"
puts ""
puts "Login credentials:"
puts "Admin: username='admin', password='admin123'"
puts "User: username='user', password='user123'"
