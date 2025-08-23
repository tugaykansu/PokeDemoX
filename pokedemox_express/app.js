const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const cookieParser = require('cookie-parser');
const bodyParser = require('body-parser');
const cors = require('cors');


const app = express();
const PORT = 3000;
const JWT_SECRET = 'myverysecretkey';

app.use(bodyParser.json());
app.use(cookieParser());

app.use(cors({
    origin: true,
    credentials: true
}));

const users = {
    'ash.ketchum@example.com': { username: 'ash.ketchum@example.com', password: '$2b$10$hashed1' },
    'misty.waterflower@example.com': { username: 'misty.waterflower@example.com', password: '$2b$10$hashed2' },
    'brock.harrison@example.com': { username: 'brock.harrison@example.com', password: '$2b$10$hashed3' },
    'gary.oak@example.com': { username: 'gary.oak@example.com', password: '$2b$10$hashed4' },
    'serena.salon@example.com': { username: 'serena.salon@example.com', password: '$2b$10$hashed5' },
    'dawn.berlitz@example.com': { username: 'dawn.berlitz@example.com', password: '$2b$10$hashed6' },
    'cynthia.dragon@example.com': { username: 'cynthia.dragon@example.com', password: '$2b$10$hashed7' },
    'lance.sky@example.com': { username: 'lance.sky@example.com', password: '$2b$10$hashed8' }
};

const userPokeBelts = {
    'ash.ketchum@example.com': ['pikachu', 'charizard', 'bulbasaur'],
    'misty.waterflower@example.com': ['starmie', 'psyduck'],
    'brock.harrison@example.com': ['onix', 'geodude'],
    'gary.oak@example.com': ['blastoise', 'eevee', 'arcanine'],
    'serena.salon@example.com': ['fennekin', 'braixen'],
    'dawn.berlitz@example.com': ['piplup', 'buneary'],
    'cynthia.dragon@example.com': ['garchomp', 'lucario', 'spiritomb'],
    'lance.sky@example.com': ['dragonite', 'aerodactyl', 'gyarados']
};

function requireAuth(req, res, next) {
    const jwt_token = req.cookies.jwt_token;
    if (!jwt_token) return res.status(401).send('Not authenticated');

    try {
        const decoded = jwt.verify(jwt_token, JWT_SECRET);
        req.user = decoded.username;
        next();
    } catch (err) {
        return res.status(401).send('Invalid jwt_token');
    }
}


app.post('/register', async (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).send('Username and password required');
    if (users[username]) return res.status(400).send('User already exists');

    const hashedPassword = await bcrypt.hash(password, 10);
    users[username] = { username, password: hashedPassword };
    userPokeBelts[username] = []; // initialize empty belt
    res.send('User registered successfully');
});

app.post('/login', async (req, res) => {
    const { username, password } = req.body;
    const user = users[username];
    if (!user) return res.status(400).send('Invalid username or password');

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).send('Invalid username or password');

    const jwt_token = jwt.sign({ username }, JWT_SECRET, { expiresIn: '3m' });
    res.cookie('jwt_token', jwt_token, { httpOnly: true });
    res.send({msg: 'Logged in successfully', jwt_token: jwt_token});
});

app.post('/logout', (req, res) => {
    res.clearCookie('jwt_token');
    res.send('Logged out successfully');
});

app.get("/user", requireAuth, (req, res) => {
    res.json({ email: req.user });
});

app.get('/belt', requireAuth, (req, res) => {
    res.json(userPokeBelts[req.user]);
});

app.post('/belt', requireAuth, (req, res) => {
    const pokemon  = req.body.pokemonName;
    if (!pokemon) return res.status(400).send('Pokemon name required');

    userPokeBelts[req.user].push(pokemon);
    res.send(`${pokemon} added to your belt`);
});

app.delete('/belt/:index', requireAuth, (req, res) => {
    const { index } = req.params;
    const belt = userPokeBelts[req.user];

    if (index < 0 || index >= belt.length) return res.status(400).send('Invalid index');

    const removed = belt.splice(index, 1);
    res.send(`${removed[0]} removed from your belt`);
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
