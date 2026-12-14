import { DeckSchema } from '#database/schema'
import { belongsTo, hasMany } from '@adonisjs/lucid/orm'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import User from '#models/user'
import Flashcard from '#models/flashcard'

export default class Deck extends DeckSchema {
  // Un deck appartient à un utilisateur
  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>

  // Un deck contient plusieurs flashcards
  @hasMany(() => Flashcard)
  declare flashcards: HasMany<typeof Flashcard>
}
