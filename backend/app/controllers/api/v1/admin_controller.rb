class Api::V1::AdminController < ApplicationController
  before_action :authorize_request
  before_action :admin_only

  def dashboard
    render json: {
      stats: {
        total_users: User.count,
        total_products: Product.count,
        total_categories: Category.count,
        total_messages: ContactMessage.count
      },
      recent_users: User.order(created_at: :desc).limit(5).map { |u|
        { id: u.id, username: u.username, role: u.role, created_at: u.created_at }
      },
      recent_messages: ContactMessage.order(created_at: :desc).limit(5)
    }
  end

  def users
    users = User.order(created_at: :desc)
    render json: users.map { |u|
      { id: u.id, username: u.username, role: u.role, created_at: u.created_at }
    }
  end

  def update_user
    user = User.find(params[:id])
    if user.update(role: params[:role])
      render json: { id: user.id, username: user.username, role: user.role }
    else
      render json: { errors: user.errors.full_messages }, status: :unprocessable_entity
    end
  rescue ActiveRecord::RecordNotFound
    render json: { error: 'User not found' }, status: :not_found
  end

  def delete_user
    user = User.find(params[:id])
    if user.id == current_user.id
      render json: { error: 'Cannot delete yourself' }, status: :unprocessable_entity
    else
      user.destroy
      head :no_content
    end
  rescue ActiveRecord::RecordNotFound
    render json: { error: 'User not found' }, status: :not_found
  end
end
