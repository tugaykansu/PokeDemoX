import axios from 'axios'

export class Pokemon {
  id: number
  name: string
  types: string[]
  order: number
  abilities: string[]
  moves: string[]

  constructor(raw: any) {
    this.id = raw.id
    this.name = raw.name
    this.types = raw.types?.map((type: any) => type.type.name) || []
    this.order = raw.order || 0
    this.abilities = raw.abilities?.map((ability: any) => ability.ability.name) || []
    this.moves = raw.moves?.map((move: any) => move.move.name) || []
  }
}

const pokeApi = axios.create({
  baseURL: 'https://pokeapi.co/api/v2/',
})

export const pokemonService = {
  fetchPokemonNames: async () => {
    try {
      const res = await pokeApi.get('pokemon?limit=100')
      return res.data.results
    } catch (err) {
      console.error(err)
      throw new Error('Failed to fetch Pokémon list')
    }
  },

  fetchPokemonByName: async (nameOrId: string | number) => {
    try {
      const res = await pokeApi.get(`pokemon/${nameOrId}`)
      return res.data
    } catch (err) {
      console.error(err)
      throw new Error(`Failed to fetch details for ${nameOrId}`)
    }
  },
}
