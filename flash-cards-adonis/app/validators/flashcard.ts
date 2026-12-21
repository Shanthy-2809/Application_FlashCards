import vine from '@vinejs/vine'

/**
 * Validateur des flashcards.
 *
 * Il permet de vérifier les informations
 * saisies dans les formulaires de création
 * et de modification d'une flashcard.
 *
 * Les champs question et answer sont
 * obligatoires et ne peuvent pas être vides.
 */
export const flashcardValidator = vine.create({
  /**
   * Validation de la question.
   *
   * string() : la valeur doit être du texte.
   *
   * trim() : supprime les espaces inutiles
   * au début et à la fin du texte.
   *
   * minLength(1) : exige au moins un caractère
   * après la suppression des espaces.
   */
  question: vine.string().trim().minLength(1),

  /**
   * Validation de la réponse.
   *
   * Les mêmes règles sont utilisées
   * pour empêcher l'enregistrement
   * d'une flashcard sans réponse.
   */
  answer: vine.string().trim().minLength(1),
})
