import axios from 'axios'

export const pokeballBeltService = {
  getBelt: async () => {
    try {
      const res = await axios.get('/belt')
      return res.data
    } catch (err) {
      console.error(err)
      throw new Error(`Failed to fetch belt`)
    }
  },

  addPokemon: async (pokemonName: string) => {
    try {
      const res = await axios.post('/belt', { pokemonName })
      return res.data
    } catch (err) {
      console.error(err)
      throw new Error(`Failed to add element`)
    }
  },

  removePokemon: async (pokemonName: string) => {
    try {
      const res = await axios.delete(`/belt/${pokemonName}`)
      return res.data
    } catch (err) {
      console.error(err)
      throw new Error(`Failed to delete element`)
    }
  },
}
