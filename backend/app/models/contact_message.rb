class ContactMessage < ApplicationRecord
  validates :name, presence: true
  validates :subject, presence: true
  validates :message, presence: true
end
