class Api::V1::AuthenticationController < ApplicationController
  skip_before_action :authorize_request, only: [:login, :register]

  def login
    user = User.find_by(username: params[:username])
    if user&.authenticate(params[:password])
      token = JsonWebToken.encode(user_id: user.id)
      render json: {
        token: token,
        user: {
          id: user.id,
          username: user.username,
          role: user.role
        }
      }, status: :ok
    else
      render json: { error: 'Invalid username or password' }, status: :unauthorized
    end
  end

  def register
    user = User.new(user_params)
    user.role = 'user'
    if user.save
      token = JsonWebToken.encode(user_id: user.id)
      render json: {
        token: token,
        user: {
          id: user.id,
          username: user.username,
          role: user.role
        }
      }, status: :created
    else
      render json: { errors: user.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def me
    render json: {
      id: current_user.id,
      username: current_user.username,
      role: current_user.role
    }
  end

  private

  def user_params
    params.permit(:username, :password, :password_confirmation)
  end
end
