import Deck from '#models/deck'
import Flashcard from '#models/flashcard'
import { flashcardValidator } from '#validators/flashcard'
import type { HttpContext } from '@adonisjs/core/http'

/**
 * Contrôleur permettant de gérer les flashcards.
 *
 * Une flashcard appartient à un deck.
 *
 * Ce contrôleur permet de consulter, créer,
 * modifier et supprimer les flashcards.
 */
export default class FlashcardsController {
  /**
   * Afficher les flashcards d'un deck.
   *
   * Récupère le deck grâce à son identifiant,
   * puis charge les flashcards qui lui appartiennent.
   */
  async index({ params, view }: HttpContext) {
    // Rechercher le deck et charger ses flashcards
    const deck = await Deck.query().where('id', params.deckId).preload('flashcards').firstOrFail()

    // Utiliser la vue de détail du deck existante
    return view.render('pages/decks/show', { deck })
  }

  /**
   * Afficher le formulaire d'ajout d'une flashcard.
   *
   * Le deck est récupéré pour savoir à quel
   * paquet la nouvelle carte sera associée.
   */
  async create({ params, view }: HttpContext) {
    // Vérifier que le deck existe dans SQLite
    const deck = await Deck.findOrFail(params.deckId)

    // Transmettre le deck au formulaire
    return view.render('pages/flashcards/create', { deck })
  }

  /**
   * Enregistrer une nouvelle flashcard.
   *
   * Vérifie les données saisies, puis crée
   * une carte associée au deck sélectionné.
   */
  async store({ params, request, response, session }: HttpContext) {
    // Vérifier que le deck sélectionné existe
    const deck = await Deck.findOrFail(params.deckId)

    // Valider la question et la réponse du formulaire
    const { question, answer } = await request.validateUsing(flashcardValidator)

    // Enregistrer la flashcard dans SQLite
    await Flashcard.create({
      question,
      answer,
      deckId: deck.id,
    })

    // Afficher un message de confirmation
    session.flash('success', 'La flashcard a été créée avec succès !')

    // Retourner sur la page de détail du deck
    return response.redirect().toRoute('decks.show', {
      id: deck.id,
    })
  }

  /**
   * Afficher le formulaire de modification.
   *
   * Récupère le deck ainsi que la flashcard
   * sélectionnée pour préremplir le formulaire.
   */
  async edit({ params, view }: HttpContext) {
    // Vérifier que le deck existe
    const deck = await Deck.findOrFail(params.deckId)

    // Récupérer la flashcard appartenant à ce deck
    const flashcard = await Flashcard.query()
      .where('id', params.id)
      .where('deck_id', deck.id)
      .firstOrFail()

    // Envoyer les données au formulaire de modification
    return view.render('pages/flashcards/edit', {
      deck,
      flashcard,
    })
  }

  /**
   * Modifier une flashcard existante.
   *
   * Valide les nouvelles informations,
   * modifie les propriétés de la carte,
   * puis enregistre les changements.
   */
  async update({ params, request, response, session }: HttpContext) {
    // Vérifier que le deck existe
    const deck = await Deck.findOrFail(params.deckId)

    // Récupérer la flashcard du deck sélectionné
    const flashcard = await Flashcard.query()
      .where('id', params.id)
      .where('deck_id', deck.id)
      .firstOrFail()

    // Valider les nouvelles données
    const { question, answer } = await request.validateUsing(flashcardValidator)

    // Modifier les informations en mémoire
    flashcard.merge({
      question,
      answer,
    })

    // Enregistrer les modifications dans SQLite
    await flashcard.save()

    // Afficher un message de confirmation
    session.flash('success', 'La flashcard a été modifiée avec succès !')

    // Retourner à la page de détail du deck
    return response.redirect().toRoute('decks.show', {
      id: deck.id,
    })
  }

  /**
   * Supprimer une flashcard.
   *
   * Recherche la carte appartenant au deck
   * sélectionné, puis la supprime de SQLite.
   */
  async destroy({ params, response, session }: HttpContext) {
    // Vérifier que le deck existe
    const deck = await Deck.findOrFail(params.deckId)

    // Rechercher la flashcard à supprimer
    const flashcard = await Flashcard.query()
      .where('id', params.id)
      .where('deck_id', deck.id)
      .firstOrFail()

    // Supprimer la flashcard de SQLite
    await flashcard.delete()

    // Afficher un message de confirmation
    session.flash('success', 'La flashcard a été supprimée avec succès !')

    // Retourner à la page de détail du deck
    return response.redirect().toRoute('decks.show', {
      id: deck.id,
    })
  }
}
