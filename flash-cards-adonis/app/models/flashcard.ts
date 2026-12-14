import { FlashcardSchema } from '#database/schema'
import { belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import Deck from '#models/deck'

export default class Flashcard extends FlashcardSchema {
  // Une flashcard appartient à un deck
  @belongsTo(() => Deck)
  declare deck: BelongsTo<typeof Deck>
}
