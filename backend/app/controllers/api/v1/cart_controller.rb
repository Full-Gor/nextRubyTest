class Api::V1::CartController < ApplicationController
  before_action :authorize_request

  def show
    render json: cart_json
  end

  def add_item
    product = Product.find(params[:product_id])
    cart_item = current_user.cart.cart_items.find_by(product_id: product.id)

    if cart_item
      cart_item.update(quantity: cart_item.quantity + (params[:quantity] || 1).to_i)
    else
      current_user.cart.cart_items.create(product: product, quantity: params[:quantity] || 1)
    end

    render json: cart_json
  rescue ActiveRecord::RecordNotFound
    render json: { error: 'Product not found' }, status: :not_found
  end

  def update_item
    cart_item = current_user.cart.cart_items.find(params[:item_id])
    if params[:quantity].to_i > 0
      cart_item.update(quantity: params[:quantity])
      render json: cart_json
    else
      cart_item.destroy
      render json: cart_json
    end
  rescue ActiveRecord::RecordNotFound
    render json: { error: 'Cart item not found' }, status: :not_found
  end

  def remove_item
    cart_item = current_user.cart.cart_items.find(params[:item_id])
    cart_item.destroy
    render json: cart_json
  rescue ActiveRecord::RecordNotFound
    render json: { error: 'Cart item not found' }, status: :not_found
  end

  def clear
    current_user.cart.cart_items.destroy_all
    render json: cart_json
  end

  private

  def cart_json
    {
      id: current_user.cart.id,
      items: current_user.cart.cart_items.includes(:product).map do |item|
        {
          id: item.id,
          quantity: item.quantity,
          product: {
            id: item.product.id,
            name: item.product.name,
            price: item.product.price,
            image_url: item.product.image_url
          }
        }
      end,
      total: current_user.cart.total,
      items_count: current_user.cart.items_count
    }
  end
end
