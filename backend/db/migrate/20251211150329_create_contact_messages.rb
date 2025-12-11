class CreateContactMessages < ActiveRecord::Migration[8.1]
  def change
    create_table :contact_messages do |t|
      t.string :name
      t.string :subject
      t.text :message

      t.timestamps
    end
  end
end
