import { middleware } from '#start/kernel'
import router from '@adonisjs/core/services/router'
import DecksController from '#controllers/decks_controller'
import SessionController from '#controllers/session_controller'
import NewAccountController from '#controllers/new_account_controller' // gère l'inscription

// Page d'accueil
router.on('/').render('pages/home').as('home')

// Inscription et connexion
router
  .group(() => {
    router.get('signup', [NewAccountController, 'create'])
    router.post('signup', [NewAccountController, 'store'])

    router.get('login', [SessionController, 'create'])
    router.post('login', [SessionController, 'store'])
  })
  .use(middleware.guest()) //limite

// Dashboard protégé
router
  .group(() => {
    router.on('/dashboard').render('pages/dashboard').as('dashboard')
    router.post('logout', [SessionController, 'destroy'])
  })
  .use(middleware.auth()) // protège les compte connecté

// Decks accessibles sans connexion
router.get('/decks', [DecksController, 'index']).as('decks.index')

router.get('/decks/create', [DecksController, 'create']).as('decks.create')

router.post('/decks', [DecksController, 'store']).as('decks.store')
