const axios = require('axios');

const BASE_URL = process.env.POKEAPI_BASE_URL || 'https://pokeapi.co/api/v2';

/**
 * Busca lista paginada de pokémons.
 * @param {number} limit  - Quantidade por página (padrão: 20)
 * @param {number} offset - Posição inicial (padrão: 0)
 */
const getAllPokemons = async (limit = 20, offset = 0) => {
  const { data } = await axios.get(`${BASE_URL}/pokemon`, {
    params: { limit, offset },
  });
  return data;
};

/**
 * Busca um pokémon pelo nome ou ID.
 * @param {string|number} nameOrId
 */
const getPokemonByNameOrId = async (nameOrId) => {
  const { data } = await axios.get(`${BASE_URL}/pokemon/${nameOrId}`);
  return data;
};

/**
 * Busca os pokémons de um tipo específico.
 * @param {string} type - Ex: fire, water, grass
 */
const getPokemonsByType = async (type) => {
  const { data } = await axios.get(`${BASE_URL}/type/${type}`);
  return data;
};

/**
 * Busca a cadeia evolutiva de uma espécie de pokémon.
 * @param {string|number} nameOrId
 */
const getPokemonEvolutionChain = async (nameOrId) => {
  const { data: species } = await axios.get(`${BASE_URL}/pokemon-species/${nameOrId}`);
  const evolutionUrl = species.evolution_chain.url;
  const { data: chain } = await axios.get(evolutionUrl);
  return chain;
};

/**
 * Busca as habilidades de um pokémon pelo nome ou ID.
 * @param {string|number} nameOrId
 */
const getPokemonAbilities = async (nameOrId) => {
  const { data } = await axios.get(`${BASE_URL}/pokemon/${nameOrId}`);
  return data.abilities.map((a) => ({
    name: a.ability.name,
    is_hidden: a.is_hidden,
    slot: a.slot,
  }));
};

module.exports = {
  getAllPokemons,
  getPokemonByNameOrId,
  getPokemonsByType,
  getPokemonEvolutionChain,
  getPokemonAbilities,
};
