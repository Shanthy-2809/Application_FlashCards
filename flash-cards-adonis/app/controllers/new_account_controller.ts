import User from '#models/user'
import { signupValidator } from '#validators/user'
import type { HttpContext } from '@adonisjs/core/http'

/**
 * Contrôleur d'inscription provenant du kit Hypermedia.
 *
 * Ce contrôleur n'est plus utilisé dans notre projet,
 * car l'authentification est exclue de l'évaluation.
 *
 * Il est conservé pour ne pas modifier inutilement
 * la structure du projet de départ.
 */
export default class NewAccountController {
  /**
   * Afficher le formulaire d'inscription.
   */
  async create({ view }: HttpContext) {
    return view.render('pages/auth/signup')
  }

  /**
   * Enregistrer un nouvel utilisateur.
   *
   * Cette méthode provient du projet de départ
   * et n'est plus accessible depuis nos routes.
   */
  async store({ request, response, auth }: HttpContext) {
    // Valider les données du formulaire
    const { fullName, email, password } = await request.validateUsing(signupValidator)

    // Créer un utilisateur dans SQLite
    const user = await User.create({
      fullName,
      email,
      password,
    })

    // Connecter l'utilisateur
    await auth.use('web').login(user)

    // Rediriger vers une route existante
    return response.redirect().toRoute('home')
  }
}
