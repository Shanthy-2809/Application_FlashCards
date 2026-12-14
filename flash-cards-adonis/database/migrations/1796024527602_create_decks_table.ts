import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'decks'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      // Identifiant unique du deck
      table.increments('id')

      // Informations du deck
      table.string('title').notNullable()
      table.text('description').nullable()

      // État de publication
      table.boolean('is_published').notNullable().defaultTo(false)

      // Relation : un deck appartient à un utilisateur
      table
        .integer('user_id')
        .unsigned()
        .notNullable()
        .references('id')
        .inTable('users')
        .onDelete('CASCADE')

      // Dates
      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
