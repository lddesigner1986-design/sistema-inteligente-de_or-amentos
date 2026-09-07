const pokemonService = require('../services/pokemon.service');

const getAll = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 20;
    const offset = parseInt(req.query.offset) || 0;
    const data = await pokemonService.getAllPokemons(limit, offset);
    return res.status(200).json({ success: true, data });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const getByNameOrId = async (req, res) => {
  try {
    const { nameOrId } = req.params;
    const data = await pokemonService.getPokemonByNameOrId(nameOrId);
    return res.status(200).json({ success: true, data });
  } catch (error) {
    const status = error.response?.status === 404 ? 404 : 500;
    return res.status(status).json({ success: false, message: error.message });
  }
};

const getByType = async (req, res) => {
  try {
    const { type } = req.params;
    const data = await pokemonService.getPokemonsByType(type);
    return res.status(200).json({ success: true, data });
  } catch (error) {
    const status = error.response?.status === 404 ? 404 : 500;
    return res.status(status).json({ success: false, message: error.message });
  }
};

const getEvolutionChain = async (req, res) => {
  try {
    const { nameOrId } = req.params;
    const data = await pokemonService.getPokemonEvolutionChain(nameOrId);
    return res.status(200).json({ success: true, data });
  } catch (error) {
    const status = error.response?.status === 404 ? 404 : 500;
    return res.status(status).json({ success: false, message: error.message });
  }
};

const getAbilities = async (req, res) => {
  try {
    const { nameOrId } = req.params;
    const data = await pokemonService.getPokemonAbilities(nameOrId);
    return res.status(200).json({ success: true, data });
  } catch (error) {
    const status = error.response?.status === 404 ? 404 : 500;
    return res.status(status).json({ success: false, message: error.message });
  }
};

module.exports = {
  getAll,
  getByNameOrId,
  getByType,
  getEvolutionChain,
  getAbilities,
};
