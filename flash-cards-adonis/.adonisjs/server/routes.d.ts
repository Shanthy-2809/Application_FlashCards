import '@adonisjs/core/types/http'

type ParamValue = string | number | bigint | boolean

export type ScannedRoutes = {
  ALL: {
    'home': { paramsTuple?: []; params?: {} }
    'new_account.create': { paramsTuple?: []; params?: {} }
    'new_account.store': { paramsTuple?: []; params?: {} }
    'session.create': { paramsTuple?: []; params?: {} }
    'session.store': { paramsTuple?: []; params?: {} }
    'dashboard': { paramsTuple?: []; params?: {} }
    'session.destroy': { paramsTuple?: []; params?: {} }
    'decks.index': { paramsTuple?: []; params?: {} }
    'decks.create': { paramsTuple?: []; params?: {} }
    'decks.store': { paramsTuple?: []; params?: {} }
    'decks.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'decks.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'decks.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'decks.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'decks.publish': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'flashcards.index': { paramsTuple: [ParamValue]; params: {'deckId': ParamValue} }
    'flashcards.create': { paramsTuple: [ParamValue]; params: {'deckId': ParamValue} }
    'flashcards.store': { paramsTuple: [ParamValue]; params: {'deckId': ParamValue} }
    'flashcards.edit': { paramsTuple: [ParamValue,ParamValue]; params: {'deckId': ParamValue,'id': ParamValue} }
    'flashcards.update': { paramsTuple: [ParamValue,ParamValue]; params: {'deckId': ParamValue,'id': ParamValue} }
    'flashcards.destroy': { paramsTuple: [ParamValue,ParamValue]; params: {'deckId': ParamValue,'id': ParamValue} }
  }
  GET: {
    'home': { paramsTuple?: []; params?: {} }
    'new_account.create': { paramsTuple?: []; params?: {} }
    'session.create': { paramsTuple?: []; params?: {} }
    'dashboard': { paramsTuple?: []; params?: {} }
    'decks.index': { paramsTuple?: []; params?: {} }
    'decks.create': { paramsTuple?: []; params?: {} }
    'decks.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'decks.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'flashcards.index': { paramsTuple: [ParamValue]; params: {'deckId': ParamValue} }
    'flashcards.create': { paramsTuple: [ParamValue]; params: {'deckId': ParamValue} }
    'flashcards.edit': { paramsTuple: [ParamValue,ParamValue]; params: {'deckId': ParamValue,'id': ParamValue} }
  }
  HEAD: {
    'home': { paramsTuple?: []; params?: {} }
    'new_account.create': { paramsTuple?: []; params?: {} }
    'session.create': { paramsTuple?: []; params?: {} }
    'dashboard': { paramsTuple?: []; params?: {} }
    'decks.index': { paramsTuple?: []; params?: {} }
    'decks.create': { paramsTuple?: []; params?: {} }
    'decks.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'decks.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'flashcards.index': { paramsTuple: [ParamValue]; params: {'deckId': ParamValue} }
    'flashcards.create': { paramsTuple: [ParamValue]; params: {'deckId': ParamValue} }
    'flashcards.edit': { paramsTuple: [ParamValue,ParamValue]; params: {'deckId': ParamValue,'id': ParamValue} }
  }
  POST: {
    'new_account.store': { paramsTuple?: []; params?: {} }
    'session.store': { paramsTuple?: []; params?: {} }
    'session.destroy': { paramsTuple?: []; params?: {} }
    'decks.store': { paramsTuple?: []; params?: {} }
    'flashcards.store': { paramsTuple: [ParamValue]; params: {'deckId': ParamValue} }
  }
  PUT: {
    'decks.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'decks.publish': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'flashcards.update': { paramsTuple: [ParamValue,ParamValue]; params: {'deckId': ParamValue,'id': ParamValue} }
  }
  DELETE: {
    'decks.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'flashcards.destroy': { paramsTuple: [ParamValue,ParamValue]; params: {'deckId': ParamValue,'id': ParamValue} }
  }
}
declare module '@adonisjs/core/types/http' {
  export interface RoutesList extends ScannedRoutes {}
}