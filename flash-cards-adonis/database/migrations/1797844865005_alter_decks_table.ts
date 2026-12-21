import { BaseSchema } from '@adonisjs/lucid/schema'

/**
 * Rend l'utilisateur facultatif pour les decks.
 *
 * L'application peut ainsi créer des decks
 * sans inscription ni connexion.
 */
export default class extends BaseSchema {
  protected tableName = 'decks'

  /**
   * Autoriser une valeur NULL dans user_id.
   */
  async up() {
    this.schema.alterTable(this.tableName, (table) => {
      table.integer('user_id').unsigned().nullable().alter()
    })
  }

  /**
   * Revenir à la contrainte précédente.
   *
   * Ce retour suppose que chaque deck possède
   * de nouveau un utilisateur associé.
   */
  async down() {
    this.schema.alterTable(this.tableName, (table) => {
      table.integer('user_id').unsigned().notNullable().alter()
    })
  }
}
