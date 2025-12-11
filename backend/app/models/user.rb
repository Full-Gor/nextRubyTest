class User < ApplicationRecord
  has_secure_password

  has_one :cart, dependent: :destroy
  has_many :favorites, dependent: :destroy
  has_many :favorite_products, through: :favorites, source: :product

  validates :username, presence: true, uniqueness: true, length: { minimum: 3 }
  validates :password, length: { minimum: 6 }, on: :create
  validates :role, inclusion: { in: %w[user admin] }

  after_create :create_cart

  def admin?
    role == 'admin'
  end

  private

  def create_cart
    Cart.create(user: self)
  end
end
