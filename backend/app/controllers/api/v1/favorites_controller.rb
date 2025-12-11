class Api::V1::FavoritesController < ApplicationController
  before_action :authorize_request

  def index
    favorites = current_user.favorites.includes(:product)
    render json: favorites.map { |f|
      {
        id: f.id,
        product: f.product.as_json(include: { category: { only: [:id, :name] } })
      }
    }
  end

  def create
    product = Product.find(params[:product_id])
    favorite = current_user.favorites.find_or_create_by(product: product)
    render json: { id: favorite.id, product_id: product.id }, status: :created
  rescue ActiveRecord::RecordNotFound
    render json: { error: 'Product not found' }, status: :not_found
  end

  def destroy
    favorite = current_user.favorites.find_by(product_id: params[:id])
    if favorite
      favorite.destroy
      head :no_content
    else
      render json: { error: 'Favorite not found' }, status: :not_found
    end
  end

  def check
    exists = current_user.favorites.exists?(product_id: params[:product_id])
    render json: { is_favorite: exists }
  end
end
