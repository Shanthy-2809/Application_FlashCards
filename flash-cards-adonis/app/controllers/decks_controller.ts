import Deck from '#models/deck'
import User from '#models/user'
import { deckValidator } from '#validators/deck'
import type { HttpContext } from '@adonisjs/core/http'

export default class DecksController {
  /**
   * Afficher la liste de tous les decks.
   *
   * Les decks sont récupérés dans la base de données
   * et triés du plus récent au plus ancien.
   */
  async index({ view }: HttpContext) {
    // Récupérer les decks avec Lucid ORM
    const decks = await Deck.query().orderBy('created_at', 'desc')

    // Transmettre les decks à la vue Edge
    return view.render('pages/decks/index', { decks })
  }

  /**
   * Afficher les détails d'un deck.
   *
   * Récupère le deck correspondant à l'identifiant
   * de l'URL ainsi que toutes ses flashcards.
   */
  async show({ params, view }: HttpContext) {
    // Chercher le deck demandé et charger ses flashcards
    const deck = await Deck.query().where('id', params.id).preload('flashcards').firstOrFail()

    // Afficher la page de détail
    return view.render('pages/decks/show', { deck })
  }

  /**
   * Afficher le formulaire de création d'un deck.
   *
   * Cette méthode affiche uniquement le formulaire.
   * L'enregistrement est effectué par store().
   */
  async create({ view }: HttpContext) {
    return view.render('pages/decks/create')
  }

  /**
   * Créer un nouveau deck.
   *
   * Valide les données du formulaire, récupère
   * l'utilisateur de test et enregistre le deck.
   */
  async store({ request, response, session }: HttpContext) {
    // Valider le titre et la description
    const { title, description } = await request.validateUsing(deckValidator)

    // Utilisateur de test nécessaire à la clé étrangère
    const user = await User.firstOrFail()

    // Enregistrer le nouveau deck dans SQLite
    const deck = await Deck.create({
      title,
      description: description ?? null,
      isPublished: false,
      userId: user.id,
    })

    // Afficher un message de confirmation
    session.flash('success', `Le deck ${deck.title} a été créé avec succès !`)

    // Retourner à la liste des decks
    return response.redirect().toRoute('decks.index')
  }

  /**
   * Afficher le formulaire de modification d'un deck.
   *
   * Récupère le deck sélectionné pour préremplir
   * les champs du formulaire.
   */
  async edit({ params, view }: HttpContext) {
    // Rechercher le deck à modifier
    const deck = await Deck.findOrFail(params.id)

    // Transmettre le deck au formulaire de modification
    return view.render('pages/decks/edit', { deck })
  }

  /**
   * Modifier un deck existant.
   *
   * Vérifie les données reçues, modifie les propriétés
   * du deck et enregistre les changements dans SQLite.
   */
  async update({ params, request, response, session }: HttpContext) {
    // Valider les nouvelles informations
    const { title, description } = await request.validateUsing(deckValidator)

    // Récupérer le deck à modifier
    const deck = await Deck.findOrFail(params.id)

    // Modifier les propriétés en mémoire
    deck.merge({
      title,
      description: description ?? null,
    })

    // Enregistrer les changements dans SQLite
    await deck.save()

    // Confirmer la modification
    session.flash('success', `Le deck ${deck.title} a été modifié avec succès !`)

    // Retourner à la liste
    return response.redirect().toRoute('decks.index')
  }

  /**
   * Supprimer un deck.
   *
   * Récupère le deck à partir de son identifiant
   * et supprime son enregistrement en base de données.
   */
  async destroy({ params, response, session }: HttpContext) {
    // Rechercher le deck à supprimer
    const deck = await Deck.findOrFail(params.id)

    // Conserver son titre pour le message
    const title = deck.title

    // Supprimer le deck
    await deck.delete()

    // Confirmer la suppression
    session.flash('success', `Le deck ${title} a été supprimé avec succès !`)

    // Retourner à la liste
    return response.redirect().toRoute('decks.index')
  }

  /**
   * Publier ou dépublier un deck.
   *
   * Un deck ne peut être publié que s'il contient
   * au moins une flashcard.
   */
  async publish({ params, response, session }: HttpContext) {
    // Récupérer le deck concerné
    const deck = await Deck.findOrFail(params.id)

    // Charger les flashcards du deck
    await deck.load('flashcards')

    // Refuser la publication si aucune carte n'existe
    if (!deck.isPublished && deck.flashcards.length === 0) {
      session.flash('error', 'Impossible de publier un deck sans flashcards.')

      return response.redirect().toRoute('decks.index')
    }

    // Inverser l'état de publication
    deck.isPublished = !deck.isPublished

    // Enregistrer le nouvel état
    await deck.save()

    // Confirmer l'opération
    session.flash('success', `L'état de publication du deck ${deck.title} a été modifié.`)

    return response.redirect().toRoute('decks.index')
  }
}
