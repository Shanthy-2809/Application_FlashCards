import User from '#models/user'
import { loginValidator } from '#validators/user'
import type { HttpContext } from '@adonisjs/core/http'

/**
 * Contrôleur de connexion provenant du kit Hypermedia.
 *
 * L'authentification n'est plus nécessaire
 * dans notre application Flashcards.
 *
 * Ce contrôleur est conservé temporairement,
 * mais ses routes ont été retirées de routes.ts.
 */
export default class SessionController {
  /**
   * Afficher le formulaire de connexion.
   */
  async create({ view }: HttpContext) {
    return view.render('pages/auth/login')
  }

  /**
   * Vérifier les identifiants d'un utilisateur.
   *
   * Cette méthode fait partie du kit de départ.
   * Elle n'est plus utilisée dans notre application.
   */
  async store({ request, auth, response }: HttpContext) {
    // Valider les informations du formulaire
    const { email, password } = await request.validateUsing(loginValidator)

    // Vérifier les identifiants dans SQLite
    const user = await User.verifyCredentials(email, password)

    // Créer la session de l'utilisateur
    await auth.use('web').login(user)

    // Rediriger vers une route existante
    return response.redirect().toRoute('home')
  }

  /**
   * Déconnecter l'utilisateur.
   *
   * Cette méthode n'est plus appelée
   * par les routes de notre projet.
   */
  async destroy({ auth, response }: HttpContext) {
    // Fermer la session authentifiée
    await auth.use('web').logout()

    // Rediriger vers la page d'accueil
    return response.redirect().toRoute('home')
  }
}
