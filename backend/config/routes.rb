Rails.application.routes.draw do
  namespace :api do
    namespace :v1 do
      # Authentication
      post 'auth/login', to: 'authentication#login'
      post 'auth/register', to: 'authentication#register'
      get 'auth/me', to: 'authentication#me'

      # Categories
      resources :categories, only: [:index, :show, :create, :update, :destroy]

      # Products
      resources :products, only: [:index, :show, :create, :update, :destroy]

      # Cart
      get 'cart', to: 'cart#show'
      post 'cart/add', to: 'cart#add_item'
      patch 'cart/items/:item_id', to: 'cart#update_item'
      delete 'cart/items/:item_id', to: 'cart#remove_item'
      delete 'cart/clear', to: 'cart#clear'

      # Favorites
      resources :favorites, only: [:index, :create, :destroy]
      get 'favorites/check/:product_id', to: 'favorites#check'

      # Contact
      resources :contact, only: [:index, :show, :create, :destroy]

      # Admin
      get 'admin/dashboard', to: 'admin#dashboard'
      get 'admin/users', to: 'admin#users'
      patch 'admin/users/:id', to: 'admin#update_user'
      delete 'admin/users/:id', to: 'admin#delete_user'
    end
  end

  get "up" => "rails/health#show", as: :rails_health_check
end
