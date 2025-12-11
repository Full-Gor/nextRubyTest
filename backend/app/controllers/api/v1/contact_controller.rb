class Api::V1::ContactController < ApplicationController
  skip_before_action :authorize_request, only: [:create]
  before_action :admin_only, only: [:index, :show, :destroy]

  def index
    messages = ContactMessage.order(created_at: :desc)
    render json: messages
  end

  def show
    message = ContactMessage.find(params[:id])
    render json: message
  rescue ActiveRecord::RecordNotFound
    render json: { error: 'Message not found' }, status: :not_found
  end

  def create
    message = ContactMessage.new(contact_params)
    if message.save
      render json: { message: 'Message sent successfully' }, status: :created
    else
      render json: { errors: message.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def destroy
    message = ContactMessage.find(params[:id])
    message.destroy
    head :no_content
  rescue ActiveRecord::RecordNotFound
    render json: { error: 'Message not found' }, status: :not_found
  end

  private

  def contact_params
    params.permit(:name, :subject, :message)
  end
end
