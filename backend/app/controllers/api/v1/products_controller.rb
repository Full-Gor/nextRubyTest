class Api::V1::ProductsController < ApplicationController
  skip_before_action :authorize_request, only: [:index, :show]
  before_action :admin_only, only: [:create, :update, :destroy]
  before_action :set_product, only: [:show, :update, :destroy]

  def index
    @products = Product.includes(:category)
    @products = @products.where(category_id: params[:category_id]) if params[:category_id]
    @products = @products.where('name ILIKE ?', "%#{params[:search]}%") if params[:search]
    render json: @products.as_json(include: { category: { only: [:id, :name] } })
  end

  def show
    render json: @product.as_json(include: { category: { only: [:id, :name] } })
  end

  def create
    @product = Product.new(product_params)
    if @product.save
      render json: @product.as_json(include: { category: { only: [:id, :name] } }), status: :created
    else
      render json: { errors: @product.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def update
    if @product.update(product_params)
      render json: @product.as_json(include: { category: { only: [:id, :name] } })
    else
      render json: { errors: @product.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def destroy
    @product.destroy
    head :no_content
  end

  private

  def set_product
    @product = Product.find(params[:id])
  rescue ActiveRecord::RecordNotFound
    render json: { error: 'Product not found' }, status: :not_found
  end

  def product_params
    params.permit(:name, :description, :price, :image_url, :category_id, :stock, :eco_rating)
  end
end
