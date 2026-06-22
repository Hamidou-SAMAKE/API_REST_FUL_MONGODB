const express = require('express');
const router = express.Router();
const playerCtrl = require('../controllers/players_controller');

// ─── REQUÊTES AVANCÉES (AGRÉGATION) ──────────────────────────────────────────
router.get('/stats/avg-wage-by-club', playerCtrl.avgWageByClub);
router.get('/stats/avg-rating-by-nationality', playerCtrl.avgRatingByNationality);
router.get('/stats/rising-talents', playerCtrl.getRisingTalents);
router.get('/stats/count-by-position', playerCtrl.countByPosition);
router.get('/stats/top-value-by-league', playerCtrl.topValueByLeague);

// ─── REQUÊTES SIMPLES ────────────────────────────────────────────────────────
router.get('/search/:name', playerCtrl.searchPlayerByName);
router.get('/nationality/:nationality', playerCtrl.getPlayersByNationality);
router.get('/club/:club', playerCtrl.getPlayersByClub);
router.get('/position/:position', playerCtrl.getPlayersByPosition);
router.get('/top/:limit', playerCtrl.getTopPlayers);

// ─── CRUD DE BASE ────────────────────────────────────────────────────────────
router.post('/', playerCtrl.addPlayer);
router.get('/', playerCtrl.getPlayers);
router.get('/:id', playerCtrl.getOnePlayer);
router.put('/:id', playerCtrl.modifyPlayer);
router.delete('/:id', playerCtrl.deletePlayer);

module.exports = router;
