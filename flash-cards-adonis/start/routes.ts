import { middleware } from '#start/kernel'
import router from '@adonisjs/core/services/router'
import FlashcardsController from '#controllers/flashcards_controller'
// Importation des contrôleurs
import DecksController from '#controllers/decks_controller'
import SessionController from '#controllers/session_controller'
import NewAccountController from '#controllers/new_account_controller'

/**
 * PAGE D'ACCUEIL
 *
 * Lorsqu'un utilisateur accède à l'URL "/",
 * la méthode index() du DecksController est exécutée.
 *
 * Cette méthode récupère les decks dans la base
 * de données et affiche la liste dans une vue Edge.
 */
router.get('/', [DecksController, 'index']).as('home')

/**
 * ROUTES D'INSCRIPTION ET DE CONNEXION
 *
 * Ces routes proviennent du projet de départ.
 * Nous les conservons, même si l'authentification
 * n'est plus obligatoire pour gérer les decks.
 */
router
  .group(() => {
    // Afficher le formulaire d'inscription
    router.get('signup', [NewAccountController, 'create'])

    // Enregistrer un nouvel utilisateur
    router.post('signup', [NewAccountController, 'store'])

    // Afficher le formulaire de connexion
    router.get('login', [SessionController, 'create'])

    // Vérifier les identifiants et connecter l'utilisateur
    router.post('login', [SessionController, 'store'])
  })
  .use(middleware.guest())

/**
 * ROUTES PROTÉGÉES DU PROJET DE DÉPART
 *
 * Ces routes concernent le dashboard et la déconnexion.
 * Elles ne sont pas nécessaires pour le CRUD des decks.
 */
router
  .group(() => {
    // Afficher le dashboard
    router.on('/dashboard').render('pages/dashboard').as('dashboard')

    // Déconnecter l'utilisateur
    router.post('logout', [SessionController, 'destroy'])
  })
  .use(middleware.auth())

/**
 * ROUTES DES DECKS
 *
 * Ces routes ne nécessitent pas de connexion.
 * Elles permettent les opérations CRUD :
 * Create, Read, Update et Delete.
 */

// Afficher la liste de tous les decks
router.get('/decks', [DecksController, 'index']).as('decks.index')

// Afficher le formulaire de création d'un deck
router.get('/decks/create', [DecksController, 'create']).as('decks.create')

// Enregistrer un nouveau deck
router.post('/decks', [DecksController, 'store']).as('decks.store')

// Afficher les détails d'un deck
router.get('/decks/:id/show', [DecksController, 'show']).as('decks.show')

// Afficher le formulaire de modification d'un deck
router.get('/decks/:id/edit', [DecksController, 'edit']).as('decks.edit')

// Enregistrer les modifications d'un deck
router.put('/decks/:id/update', [DecksController, 'update']).as('decks.update')

// Supprimer un deck
router.delete('/decks/:id/destroy', [DecksController, 'destroy']).as('decks.destroy')

/**
 * PUBLICATION D'UN DECK
 *
 * Cette route appelle la méthode publish().
 * Le contrôleur vérifie qu'un deck contient
 * au moins une flashcard avant de le publier.
 */
router.put('/decks/:id/publish', [DecksController, 'publish']).as('decks.publish')

/**
 * ROUTES DES FLASHCARDS
 *
 * Chaque flashcard est associée à un deck.
 *
 * :deckId représente l'identifiant du deck.
 * :id représente l'identifiant de la flashcard.
 */

// Afficher les flashcards appartenant à un deck
router.get('/decks/:deckId/flashcards', [FlashcardsController, 'index']).as('flashcards.index')

// Afficher le formulaire de création d'une flashcard
router
  .get('/decks/:deckId/flashcards/create', [FlashcardsController, 'create'])
  .as('flashcards.create')

// Enregistrer une nouvelle flashcard
router.post('/decks/:deckId/flashcards', [FlashcardsController, 'store']).as('flashcards.store')

// Afficher le formulaire de modification
router
  .get('/decks/:deckId/flashcards/:id/edit', [FlashcardsController, 'edit'])
  .as('flashcards.edit')

// Enregistrer les modifications d'une flashcard
router
  .put('/decks/:deckId/flashcards/:id/update', [FlashcardsController, 'update'])
  .as('flashcards.update')

// Supprimer une flashcard
router
  .delete('/decks/:deckId/flashcards/:id/destroy', [FlashcardsController, 'destroy'])
  .as('flashcards.destroy')
