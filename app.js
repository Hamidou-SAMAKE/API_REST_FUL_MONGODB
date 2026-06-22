/*const express = require('express');
const mongoose = require('mongoose');
const app = express();
const playersRouter = require('./routes/players_routes');

// Connection to MongoDB Atlas cluster
mongoose.connect(process.env.MONGO_URI || 'mongodb+srv://ElMencho:73Na71Os_06Hs@fifa-cluster.wua0rmq.mongodb.net/?appName=FIFA-Cluster',
    {
        useNewUrlParser: true,
        useUnifiedTopology: true
    }
)
.then(() => console.log('MongoDB connection Success !'))
.catch(() => console.log('MongoDB connection Failed'));

// First middleware for catch body of requests
app.use(express.json());

// Middleware for CORS gestion (developpement conf)
app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content, Accept, Content-Type, Authorization');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH, OPTIONS');
    next();
});

// Router for players gestion
app.use('/api/players', playersRouter);

// export module app for use in the server
module.exports = app;*/

const express = require('express');
const mongoose = require('mongoose');
const app = express();
const playersRouter = require('./routes/players_routes');

// Remplace TonVraiMotDePasse par ton mot de passe Atlas
//mongoose.connect('mongodb+srv://ElMencho:73Na71Os_06Hs@fifa-cluster.wua0rmq.mongodb.net/api_rest_full?retryWrites=true&w=majority&appName=FIFA-Cluster')
// local mongoose.connect('mongodb://localhost:27017/api_rest_full')
//.then(() => console.log('MongoDB connection Success !'))
//.catch((err) => console.log('MongoDB connection Failed :', err.message))
// ;
mongoose.connect('mongodb://ElMencho:73Na71Os_06Hs@ac-8uda5ip-shard-00-00.wua0rmq.mongodb.net:27017,ac-8uda5ip-shard-00-01.wua0rmq.mongodb.net:27017,ac-8uda5ip-shard-00-02.wua0rmq.mongodb.net:27017/api_rest_full?ssl=true&replicaSet=atlas-kdg9hz-shard-0&authSource=admin&appName=FIFA-Cluster')
.then(() => console.log('MongoDB connection Success !'))
.catch((err) => console.log('MongoDB connection Failed :', err.message));

app.use(express.json());

app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content, Accept, Content-Type, Authorization');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH, OPTIONS');
    next();
});

app.use('/api/players', playersRouter);

module.exports = app;
