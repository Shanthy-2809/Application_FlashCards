import { BaseSchema } from '@adonisjs/lucid/schema'

/**
 * Migration permettant d'ajouter les champs
 * question et answer à la table flashcards.
 *
 * La table existe déjà dans SQLite.
 * Nous utilisons donc alterTable() pour
 * modifier sa structure sans la recréer.
 */
export default class extends BaseSchema {
  // Nom de la table à modifier
  protected tableName = 'flashcards'

  /**
   * Méthode up()
   *
   * Exécutée lorsque nous lançons
   * la commande node ace migration:run.
   *
   * Elle ajoute les deux colonnes manquantes.
   */
  async up() {
    // Modifier la table flashcards existante
    this.schema.alterTable(this.tableName, (table) => {
      /**
       * Colonne question
       *
       * Contient la question affichée
       * sur la flashcard.
       *
       * text() accepte un texte.
       * notNullable() rend le champ obligatoire.
       */
      table.text('question').notNullable()

      /**
       * Colonne answer
       *
       * Contient la réponse correspondant
       * à la question de la flashcard.
       *
       * Ce champ est également obligatoire.
       */
      table.text('answer').notNullable()
    })
  }

  /**
   * Méthode down()
   *
   * Permet d'annuler cette migration.
   *
   * Elle supprime uniquement les colonnes
   * question et answer ajoutées par up().
   */
  async down() {
    // Revenir à la structure précédente
    this.schema.alterTable(this.tableName, (table) => {
      // Supprimer la colonne question
      table.dropColumn('question')

      // Supprimer la colonne answer
      table.dropColumn('answer')
    })
  }
}
