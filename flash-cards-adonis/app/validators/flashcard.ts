import vine, { SimpleMessagesProvider } from '@vinejs/vine'

// Validation de la question et de la réponse.
export const flashcardValidator = vine.create({
  question: vine.string().trim().minLength(1),
  answer: vine.string().trim().minLength(1),
})

// Messages de validation en français.
flashcardValidator.messagesProvider = new SimpleMessagesProvider({
  'question.required': 'La question est obligatoire.',
  'question.string': 'La question doit être du texte.',
  'question.minLength': 'La question ne peut pas être vide.',
  'answer.required': 'La réponse est obligatoire.',
  'answer.string': 'La réponse doit être du texte.',
  'answer.minLength': 'La réponse ne peut pas être vide.',
})
