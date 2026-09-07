require('dotenv').config();
const express = require('express');

const pokemonRoutes = require('./routes/pokemon.routes');

const app = express();

app.use(express.json());

// ── Rotas ──────────────────────────────────────────────
app.use('/api/v1/pokemons', pokemonRoutes);

// ── Health check ───────────────────────────────────────
app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ── 404 handler ────────────────────────────────────────
app.use((_req, res) => {
  res.status(404).json({ success: false, message: 'Rota não encontrada.' });
});

module.exports = app;
