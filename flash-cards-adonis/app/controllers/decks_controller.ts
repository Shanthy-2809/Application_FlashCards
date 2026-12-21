import Deck from '#models/deck'
import type { HttpContext } from '@adonisjs/core/http'
import { deckValidator } from '#validators/deck'

export default class DecksController {
  //aficher les decks de l'utilisateur connecté
  async index({ auth, view }: HttpContext) {
    //Récupérer l'utilisateur connecté
    const user = auth.getUserOrFail()

    //Récupérer uniquement ses decks
    const decks = await Deck.query().where('user_id', user.id).orderBy('created_at', 'desc') // récupérer donnée

    // Afficher la page contenant les decks
    return view.render('pages/decks/index', { decks })
  }
  async create({ view }: HttpContext) {
    return view.render('pages/decks/create')
  }
  async store({ request, response, auth }: HttpContext) {
    // Récupérer et valider les données du formulaire
    const { title, description } = await request.validateUsing(deckValidator)

    // Récupérer l'utilisateur connecté
    const user = auth.getUserOrFail()

    // Enregistrer le deck dans la base de données
    await Deck.create({
      title,
      description: description ?? null,
      isPublished: false,
      userId: user.id,
    })

    // Retourner à la liste des decks
    return response.redirect().toRoute('decks.index')
  }
}
