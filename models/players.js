const mongoose = require('mongoose');

const playerSchema = mongoose.Schema({
    sofifa_id:                  { type: Number },
    player_url:                 { type: String },
    short_name:                 { type: String },
    long_name:                  { type: String },
    player_positions:           { type: String },
    overall:                    { type: Number },
    potential:                  { type: Number },
    value_eur:                  { type: Number },
    wage_eur:                   { type: Number },
    age:                        { type: Number },
    dob:                        { type: Date },
    height_cm:                  { type: Number },
    weight_kg:                  { type: Number },
    club_name:                  { type: String },
    league_name:                { type: String },
    league_level:               { type: Number },
    club_position:              { type: String },
    nationality_name:           { type: String },
    preferred_foot:             { type: String },
    pace:                       { type: Number },
    shooting:                   { type: Number },
    passing:                    { type: Number },
    dribbling:                  { type: Number },
    defending:                  { type: Number },
    physic:                     { type: Number },
    attacking_finishing:        { type: Number },
    skill_ball_control:         { type: Number },
    movement_sprint_speed:      { type: Number },
    power_shot_power:           { type: Number },
    mentality_vision:           { type: Number }
}, { collection: 'fifa_player' });

module.exports = mongoose.model('Player', playerSchema);