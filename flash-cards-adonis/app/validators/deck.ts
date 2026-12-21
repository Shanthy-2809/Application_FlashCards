import vine, { SimpleMessagesProvider } from '@vinejs/vine'

// Validation des informations du deck.
export const deckValidator = vine.create({
  title: vine.string().trim().minLength(3).maxLength(255),
  description: vine.string().trim().maxLength(1000).optional(),
})

// Messages de validation en français.
deckValidator.messagesProvider = new SimpleMessagesProvider({
  'title.required': 'Le titre est obligatoire.',
  'title.string': 'Le titre doit être du texte.',
  'title.minLength': 'Le titre doit contenir au moins 3 caractères.',
  'title.maxLength': 'Le titre ne doit pas dépasser 255 caractères.',
  'description.string': 'La description doit être du texte.',
  'description.maxLength': 'La description ne doit pas dépasser 1000 caractères.',
})
