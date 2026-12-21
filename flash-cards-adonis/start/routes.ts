import router from '@adonisjs/core/services/router'

// Importation des contrôleurs nécessaires
import DecksController from '#controllers/decks_controller'
import FlashcardsController from '#controllers/flashcards_controller'

/**
 * PAGE D'ACCUEIL
 *
 * Lorsque l'utilisateur accède à "/",
 * AdonisJS appelle la méthode index()
 * du DecksController.
 *
 * Cette méthode récupère les decks
 * et affiche la liste dans une vue Edge.
 */
router.get('/', [DecksController, 'index']).as('home')

/**
 * ROUTES DES DECKS
 *
 * Ces routes permettent de gérer
 * les decks avec les opérations CRUD :
 *
 * Create : créer un deck
 * Read   : consulter un deck
 * Update : modifier un deck
 * Delete : supprimer un deck
 *
 * Aucune authentification n'est nécessaire.
 */

/**
 * Afficher la liste de tous les decks.
 *
 * GET permet de récupérer des données
 * sans les modifier.
 */
router.get('/decks', [DecksController, 'index']).as('decks.index')

/**
 * Afficher le formulaire de création.
 *
 * La méthode create() affiche uniquement
 * le formulaire, sans enregistrer de données.
 */
router.get('/decks/create', [DecksController, 'create']).as('decks.create')

/**
 * Enregistrer un nouveau deck.
 *
 * POST transmet les données du formulaire
 * à la méthode store() du contrôleur.
 */
router.post('/decks', [DecksController, 'store']).as('decks.store')

/**
 * Afficher les détails d'un deck.
 *
 * :id représente l'identifiant du deck
 * sélectionné dans la base de données.
 */
router.get('/decks/:id/show', [DecksController, 'show']).as('decks.show')

/**
 * Afficher le formulaire de modification.
 *
 * Le contrôleur récupère le deck
 * pour préremplir les champs du formulaire.
 */
router.get('/decks/:id/edit', [DecksController, 'edit']).as('decks.edit')

/**
 * Enregistrer les modifications d'un deck.
 *
 * PUT permet de mettre à jour
 * les informations du deck sélectionné.
 */
router.put('/decks/:id/update', [DecksController, 'update']).as('decks.update')

/**
 * Supprimer un deck.
 *
 * DELETE appelle la méthode destroy()
 * pour supprimer le deck sélectionné.
 */
router.delete('/decks/:id/destroy', [DecksController, 'destroy']).as('decks.destroy')

/**
 * Publier ou dépublier un deck.
 *
 * La méthode publish() vérifie qu'un deck
 * contient au moins une flashcard
 * avant d'autoriser sa publication.
 */
router.put('/decks/:id/publish', [DecksController, 'publish']).as('decks.publish')

/**
 * ROUTES DES FLASHCARDS
 *
 * Chaque flashcard appartient à un deck.
 *
 * :deckId correspond à l'identifiant du deck.
 * :id correspond à l'identifiant de la flashcard.
 *
 * Ces routes utilisent les mêmes principes
 * CRUD que les routes des decks.
 */

/**
 * Afficher les flashcards d'un deck.
 *
 * Le contrôleur recherche le deck grâce
 * à :deckId et charge ses flashcards.
 */
router.get('/decks/:deckId/flashcards', [FlashcardsController, 'index']).as('flashcards.index')

/**
 * Afficher le formulaire de création
 * d'une flashcard dans un deck.
 */
router
  .get('/decks/:deckId/flashcards/create', [FlashcardsController, 'create'])
  .as('flashcards.create')

/**
 * Enregistrer une nouvelle flashcard.
 *
 * POST transmet la question et la réponse
 * à la méthode store() du contrôleur.
 */
router.post('/decks/:deckId/flashcards', [FlashcardsController, 'store']).as('flashcards.store')

/**
 * Afficher le formulaire de modification
 * d'une flashcard existante.
 *
 * Le contrôleur utilise les deux identifiants
 * pour retrouver la bonne carte.
 */
router
  .get('/decks/:deckId/flashcards/:id/edit', [FlashcardsController, 'edit'])
  .as('flashcards.edit')

/**
 * Enregistrer les modifications
 * d'une flashcard existante.
 */
router
  .put('/decks/:deckId/flashcards/:id/update', [FlashcardsController, 'update'])
  .as('flashcards.update')

/**
 * Supprimer une flashcard.
 *
 * Le contrôleur supprime uniquement
 * la carte correspondant aux identifiants.
 */
router
  .delete('/decks/:deckId/flashcards/:id/destroy', [FlashcardsController, 'destroy'])
  .as('flashcards.destroy')
