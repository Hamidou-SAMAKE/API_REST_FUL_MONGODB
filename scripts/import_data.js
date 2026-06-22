/**
 * Script d'importation des données FIFA dans MongoDB Atlas
 * Usage : npm run import
 */

const fs = require('fs');
const csv = require('csv-parser');
const mongoose = require('mongoose');
require('../models/players');

//  Remplace TONMOTDEPASSE par ton vrai mot de passe Atlas
const MONGO_URI = process.env.MONGO_URI ||
    'mongodb+srv://ElMencho:73Na71Os_06Hs@fifa-cluster.wua0rmq.mongodb.net/fifaDB?retryWrites=true&w=majority&appName=FIFA-Cluster';

function parsePlayer(row) {
    return {
        name:           row['short_name']         || '',
        full_name:      row['long_name']           || '',
        age:            parseInt(row['age'])        || null,
        date_of_birth:  row['dob']                || '',
        nationality:    row['nationality_name']    || '',
        club:           row['club_name']           || '',
        league:         row['league_name']         || '',
        overall_rating: parseInt(row['overall'])   || null,
        potential:      parseInt(row['potential']) || null,
        value_eur:      parseInt(row['value_eur']) || null,
        wage_eur:       parseInt(row['wage_eur'])  || null,
        positions:      row['player_positions']
                            ? row['player_positions'].split(',').map(p => p.trim())
                            : [],
        preferred_foot: row['preferred_foot']     || '',
        height_cm:      parseInt(row['height_cm']) || null,
        weight_kg:      parseInt(row['weight_kg']) || null,
        stats: {
            pace:      parseInt(row['pace'])      || null,
            shooting:  parseInt(row['shooting'])  || null,
            passing:   parseInt(row['passing'])   || null,
            dribbling: parseInt(row['dribbling']) || null,
            defending: parseInt(row['defending']) || null,
            physical:  parseInt(row['physic'])    || null
        },
        skills: {
            finishing:    parseInt(row['attacking_finishing'])   || null,
            ball_control: parseInt(row['skill_ball_control'])    || null,
            sprint_speed: parseInt(row['movement_sprint_speed']) || null,
            shot_power:   parseInt(row['power_shot_power'])      || null,
            vision:       parseInt(row['mentality_vision'])      || null
        }
    };
}

async function importData() {
    try {
        console.log(' Connexion à MongoDB Atlas...');
        await mongoose.connect(MONGO_URI);
        console.log(' Connecté à MongoDB Atlas !');

        const Player = mongoose.model('Player');
        await Player.deleteMany({});
        console.log(' Collection vidée');

        const players = [];

        await new Promise((resolve, reject) => {
            fs.createReadStream('scripts/players_22.csv')
                .pipe(csv())
                .on('data', (row) => {
                    const p = parsePlayer(row);
                    if (p.name && p.overall_rating) players.push(p);
                })
                .on('end', resolve)
                .on('error', reject);
        });

        console.log(` ${players.length} joueurs trouvés dans le CSV`);

        const BATCH = 500;
        for (let i = 0; i < players.length; i += BATCH) {
            await Player.insertMany(players.slice(i, i + BATCH));
            console.log(` Lot ${Math.floor(i / BATCH) + 1} inséré`);
        }

        const total = await Player.countDocuments();
        console.log(`\n Importation terminée ! ${total} joueurs dans MongoDB Atlas.`);
        await mongoose.disconnect();

    } catch (err) {
        console.error(' Erreur :', err.message);
        process.exit(1);
    }
}

importData();