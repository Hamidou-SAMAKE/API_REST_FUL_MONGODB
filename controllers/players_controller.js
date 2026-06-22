const Player = require('../models/players');
// ─── CRUD DE BASE ────────────────────────────────────────────────────────────
// Add a new player
exports.addPlayer = (req, res, next) => {
    const player = new Player({
        short_name:      req.body.short_name,
        long_name:       req.body.long_name,
        age:             req.body.age,
        dob:             req.body.dob,
        nationality_name:req.body.nationality_name,
        club_name:       req.body.club_name,
        league_name:     req.body.league_name,
        overall:         req.body.overall,
        potential:       req.body.potential,
        value_eur:       req.body.value_eur,
        wage_eur:        req.body.wage_eur,
        player_positions:req.body.player_positions,
        preferred_foot:  req.body.preferred_foot,
        height_cm:       req.body.height_cm,
        weight_kg:       req.body.weight_kg,
        pace:            req.body.pace,
        shooting:        req.body.shooting,
        passing:         req.body.passing,
        dribbling:       req.body.dribbling,
        defending:       req.body.defending,
        physic:          req.body.physic
    });
    player.save()
        .then(() => res.status(201).json({ message: 'Player saved successfully!' }))
        .catch((error) => res.status(400).json({ error }));
};

// Find all players in database (limité à 50)
exports.getPlayers = (req, res, next) => {
    Player.find().limit(50)
        .then((players) => res.status(200).json(players))
        .catch((error) => res.status(400).json({ error }));
};

// Find one player by _id
exports.getOnePlayer = (req, res, next) => {
    Player.findOne({ _id: req.params.id })
        .then((player) => res.status(200).json(player))
        .catch((error) => res.status(400).json({ error }));
};

// Modify a player
exports.modifyPlayer = (req, res, next) => {
    Player.updateOne({ _id: req.params.id }, { ...req.body, _id: req.params.id })
        .then(() => res.status(200).json({ message: 'Player updated successfully!' }))
        .catch((error) => res.status(400).json({ error }));
};

// Delete a player
exports.deletePlayer = (req, res, next) => {
    Player.deleteOne({ _id: req.params.id })
        .then(() => res.status(200).json({ message: 'Deleted!' }))
        .catch((error) => res.status(400).json({ error }));
};

// ─── REQUÊTES SIMPLES ────────────────────────────────────────────────────────

// Search player by name (partial match)
exports.searchPlayerByName = (req, res, next) => {
    Player.find({ short_name: { $regex: req.params.name, $options: 'i' } })
        .then((players) => res.status(200).json(players))
        .catch((error) => res.status(400).json({ error }));
};

// Filter by nationality
exports.getPlayersByNationality = (req, res, next) => {
    Player.find({ nationality_name: { $regex: req.params.nationality, $options: 'i' } })
        .then((players) => res.status(200).json(players))
        .catch((error) => res.status(400).json({ error }));
};

// Filter by club
exports.getPlayersByClub = (req, res, next) => {
    Player.find({ club_name: { $regex: req.params.club, $options: 'i' } })
        .then((players) => res.status(200).json(players))
        .catch((error) => res.status(400).json({ error }));
};

// Filter by position
exports.getPlayersByPosition = (req, res, next) => {
    Player.find({ player_positions: { $regex: req.params.position, $options: 'i' } })
        .then((players) => res.status(200).json(players))
        .catch((error) => res.status(400).json({ error }));
};

// Top N players by overall rating
exports.getTopPlayers = (req, res, next) => {
    const limit = parseInt(req.params.limit) || 10;
    Player.find()
        .sort({ overall: -1 })
        .limit(limit)
        .then((players) => res.status(200).json(players))
        .catch((error) => res.status(400).json({ error }));
};

// ─── REQUÊTES AVANCÉES (AGRÉGATION) ──────────────────────────────────────────

// Average wage per club (top 10)
exports.avgWageByClub = (req, res, next) => {
    Player.aggregate([
        { $match: { wage_eur: { $gt: 0 }, club_name: { $ne: '' } } },
        { $group: { _id: '$club_name', avg_wage: { $avg: '$wage_eur' }, player_count: { $sum: 1 } } },
        { $sort: { avg_wage: -1 } },
        { $limit: 10 }
    ])
    .then((results) => res.status(200).json(results))
    .catch((error) => res.status(400).json({ error }));
};

// Average overall rating per nationality (min 10 joueurs, top 15)
exports.avgRatingByNationality = (req, res, next) => {
    Player.aggregate([
        { $match: { overall: { $ne: null }, nationality_name: { $ne: null } } },
        { $group: {
            _id: '$nationality_name',
            avg_rating: { $avg: '$overall' },
            player_count: { $sum: 1 }
        }},
        { $match: { player_count: { $gte: 10 } } },
        { $sort: { avg_rating: -1 } },
        { $limit: 15 }
    ])
    .then((results) => res.status(200).json(results))
    .catch((error) => res.status(400).json({ error }));
};

// Rising talents: jeunes joueurs (<=23 ans) avec fort potentiel
exports.getRisingTalents = (req, res, next) => {
    Player.aggregate([
        { $addFields: { potential_gain: { $subtract: ['$potential', '$overall'] } } },
        { $match: { potential_gain: { $gte: 10 }, age: { $lte: 23 } } },
        { $sort: { potential_gain: -1 } },
        { $limit: 20 },
        { $project: { short_name: 1, age: 1, overall: 1, potential: 1, potential_gain: 1, club_name: 1, nationality_name: 1 } }
    ])
    .then((results) => res.status(200).json(results))
    .catch((error) => res.status(400).json({ error }));
};

// Count players per position
exports.countByPosition = (req, res, next) => {
    Player.aggregate([
        { $project: { positions: { $split: ['$player_positions', ', '] } } },
        { $unwind: '$positions' },
        { $group: { _id: '$positions', count: { $sum: 1 } } },
        { $sort: { count: -1 } }
    ])
    .then((results) => res.status(200).json(results))
    .catch((error) => res.status(400).json({ error }));
};

// Top 5 most valuable players per league
exports.topValueByLeague = (req, res, next) => {
    Player.aggregate([
        { $match: { value_eur: { $gt: 0 }, league_name: { $ne: '' } } },
        { $sort: { league_name: 1, value_eur: -1 } },
        {
            $group: {
                _id: '$league_name',
                top_players: {
                    $push: { name: '$short_name', club: '$club_name', value_eur: '$value_eur', overall: '$overall' }
                }
            }
        },
        { $addFields: { top_players: { $slice: ['$top_players', 5] } } },
        { $sort: { _id: 1 } }
    ])
    .then((results) => res.status(200).json(results))
    .catch((error) => res.status(400).json({ error }));
};
