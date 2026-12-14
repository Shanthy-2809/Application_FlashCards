import vine from '@vinejs/vine'

export const deckValidator = vine.create({
  title: vine.string().trim().minLength(3).maxLength(255),
  description: vine.string().trim().maxLength(1000).optional(),
})
