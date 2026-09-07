const { Router } = require('express');
const pokemonController = require('../controllers/pokemon.controller');

const router = Router();

/**
 * @route  GET /api/v1/pokemons
 * @desc   Lista todos os pokémons (paginado)
 * @query  limit, offset
 */
router.get('/', pokemonController.getAll);

/**
 * @route  GET /api/v1/pokemons/:nameOrId
 * @desc   Busca um pokémon pelo nome ou ID
 */
router.get('/:nameOrId', pokemonController.getByNameOrId);

/**
 * @route  GET /api/v1/pokemons/type/:type
 * @desc   Busca pokémons por tipo (fire, water, grass, etc.)
 */
router.get('/type/:type', pokemonController.getByType);

/**
 * @route  GET /api/v1/pokemons/:nameOrId/evolution
 * @desc   Retorna a cadeia evolutiva de um pokémon
 */
router.get('/:nameOrId/evolution', pokemonController.getEvolutionChain);

/**
 * @route  GET /api/v1/pokemons/:nameOrId/abilities
 * @desc   Retorna as habilidades de um pokémon
 */
router.get('/:nameOrId/abilities', pokemonController.getAbilities);

module.exports = router;
