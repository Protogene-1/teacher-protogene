require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');

const app = express();
const PORT = process.env.PORT || 5000;

// Database configuration
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'football_hub'
};

let pool;

// Initialize database connection
async function initDatabase() {
  try {
    pool = mysql.createPool(dbConfig);
    
    // Test connection
    const connection = await pool.getConnection();
    console.log('Connected to MySQL database');
    connection.release();

    // Create tables
    await createTables();
    
    // Insert clubs if not exists
    await insertClubs();
    
  } catch (err) {
    console.error('Database connection error:', err);
    console.log('Make sure MySQL is running and credentials are correct');
  }
}

// Create tables
async function createTables() {
  const createUsersTable = `
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      username VARCHAR(255) UNIQUE NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      password VARCHAR(255) NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `;

  const createClubsTable = `
    CREATE TABLE IF NOT EXISTS clubs (
      id INT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      developer VARCHAR(255) NOT NULL,
      description TEXT,
      features JSON,
      website VARCHAR(255),
      pricing VARCHAR(50),
      rating DECIMAL(2,1),
      category VARCHAR(50)
    )
  `;

  await pool.execute(createUsersTable);
  await pool.execute(createClubsTable);
  console.log('Tables created successfully');
}

// Insert clubs data
async function insertClubs() {
  const [rows] = await pool.execute("SELECT COUNT(*) as count FROM clubs");
  
  if (rows[0].count === 0) {
    const clubsData = [
      // LA LIGA
      [1, "Real Madrid", "Spain", "The most successful club in European football history with 14 Champions League titles.", JSON.stringify(["14 UCL Titles", "Santiago Bernabéu", "World-class Academy", "Galácticos Policy"]), "https://www.realmadrid.com", "Premium", 4.9, "La Liga"],
      [2, "FC Barcelona", "Spain", "Iconic club known for their unique 'tiki-taka' style and legendary La Masia academy.", JSON.stringify(["La Masia Academy", "Camp Nou", "5 UCL Titles", "Messi Legacy"]), "https://www.fcbarcelona.com", "Premium", 4.8, "La Liga"],
      [3, "Atlético Madrid", "Spain", "Strong defensive club known for their fighting spirit and recent Champions League finals.", JSON.stringify(["Wanda Metropolitano", "Defensive Masterclass", "La Liga Champions", "Passionate Fans"]), "https://www.atleticodemadrid.com", "Premium", 4.7, "La Liga"],
      [4, "Sevilla FC", "Spain", "Record holders of the UEFA Europa League with incredible European success.", JSON.stringify(["7 Europa League", "Ramon Sanchez-Pizjuan", "Europa League Kings", "Consistent Contenders"]), "https://www.sevillafc.es", "Premium", 4.6, "La Liga"],
      [5, "Valencia CF", "Spain", "Historic club with 2 Champions League finals and famous for developing young talent.", JSON.stringify(["Mestalla Stadium", "Youth Development", "Historic Champions", "Spanish Tradition"]), "https://www.valenciacf.com", "Premium", 4.5, "La Liga"],
      // PREMIER LEAGUE
      [6, "Manchester United", "England", "The most followed football club in the world with 20 Premier League titles.", JSON.stringify(["20 Premier League", "Old Trafford", "3 UCL Titles", "Global Brand"]), "https://www.manutd.com", "Premium", 4.8, "Premier League"],
      [7, "Liverpool FC", "England", "Six-time Champions League winners known for their famous 'You'll Never Walk Alone' anthem.", JSON.stringify(["6 UCL Titles", "Anfield", "Comeback Kings", "Jurgen Klopp Era"]), "https://www.liverpoolfc.com", "Premium", 4.8, "Premier League"],
      [8, "Manchester City", "England", "Abu Dhabi-owned club that has dominated with Pep Guardiola's possession-based football.", JSON.stringify(["6 Premier League", "Etihad Stadium", "Pep Guardiola", "Dominant Force"]), "https://www.mancity.com", "Premium", 4.8, "Premier League"],
      [9, "Chelsea FC", "England", "London club with multiple Champions League titles and a history of dramatic finals.", JSON.stringify(["2 UCL Titles", "Stamford Bridge", "London Derby", "Roman Abramovich Era"]), "https://www.chelseafc.com", "Premium", 4.7, "Premier League"],
      [10, "Arsenal FC", "England", "North London giants known for beautiful football and the famous Emirates Stadium.", JSON.stringify(["13 Premier League", "Emirates Stadium", "Invincibles Season", "London Derby"]), "https://www.arsenal.com", "Premium", 4.7, "Premier League"],
      [11, "Tottenham Hotspur", "England", "London club known for their attacking style and iconic new stadium.", JSON.stringify(["Tottenham Hotspur Stadium", "Harry Kane Era", "London Rivals", "Champions League Final"]), "https://www.tottenhamhotspur.com", "Premium", 4.6, "Premier League"],
      [12, "Newcastle United", "England", "Newly revitalized club with passionate fans and ambitious Saudi-backed ownership.", JSON.stringify(["St James' Park", "Passionate Fans", "New Era", "Top Four Ambition"]), "https://www.nufc.co.uk", "Premium", 4.5, "Premier League"],
      [13, "Aston Villa", "England", "Historic club with European Cup legacy and resurgence under new ownership.", JSON.stringify(["European Cup", "Villa Park", "Champions League Return", "Historic Club"]), "https://www.avfc.co.uk", "Premium", 4.5, "Premier League"],
      // BUNDESLIGA
      [14, "Bayern Munich", "Germany", "Germany's most successful club with 33 Bundesliga titles and European dominance.", JSON.stringify(["33 Bundesliga", "Allianz Arena", "Youth Development", "Dominant Record"]), "https://www.fcbayern.com", "Premium", 4.9, "Bundesliga"],
      [15, "Borussia Dortmund", "Germany", "Yellow wall giants known for developing stars and incredible Signal Iduna Park atmosphere.", JSON.stringify(["Signal Iduna Park", "Youth Academy", "Champions League Final", "Yellow Wall"]), "https://www.bvb.de", "Premium", 4.8, "Bundesliga"],
      [16, "RB Leipzig", "Germany", "Modern club backed by Red Bull with rapid rise to European prominence.", JSON.stringify(["Red Bull Project", "Modern Football", "Champions League", "Youth Focus"]), "https://www.rbleipzig.com", "Premium", 4.6, "Bundesliga"],
      [17, "Borussia Mönchengladbach", "Germany", "Historic club with 5 Bundesliga titles and famous for their attacking philosophy.", JSON.stringify(["5 Bundesliga", "Borussia Park", "Attacking Football", "Historic Club"]), "https://www.borussia.de", "Premium", 4.5, "Bundesliga"],
      [18, "Eintracht Frankfurt", "Germany", "Europa League champions known for passionate fans and historic victories.", JSON.stringify(["Europa League", "Waldstadion", "German Cup Winners", "Passionate Support"]), "https://www.eintracht.de", "Premium", 4.5, "Bundesliga"],
      // LIGUE 1
      [19, "Paris Saint-Germain", "France", "Qatari-owned giants who have dominated French football with world-class signings.", JSON.stringify(["11 Ligue 1", "Parc des Princes", "Neymar & Mbappé", "Champions League Final"]), "https://en.psg.fr", "Premium", 4.7, "Ligue 1"],
      [20, "Olympique Marseille", "France", "France's most successful club with Champions League legacy and passionate fans.", JSON.stringify(["10 Ligue 1", "Velodrome", "UCL Champions", "Passionate Fans"]), "https://www.om.fr", "Premium", 4.6, "Ligue 1"],
      [21, "AS Monaco", "France", "Luxembourg-owned club known for development and competitive Champions League runs.", JSON.stringify(["8 Ligue 1", "Youth Development", "Champions League", "Key Players Sold"]), "https://www.asmonaco.com", "Premium", 4.5, "Ligue 1"],
      [22, "Olympique Lyon", "France", "Seven consecutive Ligue 1 champions with legendary women's team dominance.", JSON.stringify(["7 Ligue 1", "Women's Dominance", "Youth Academy", "French Giants"]), "https://www.ol.fr", "Premium", 4.5, "Ligue 1"],
      // SERIE A
      [23, "Juventus", "Italy", "Italy's most successful club with 36 Serie A titles and iconic black and white stripes.", JSON.stringify(["36 Serie A", "Old Lady", "Juventus Stadium", "European Finals"]), "https://www.juventus.com", "Premium", 4.8, "Serie A"],
      [24, "AC Milan", "Italy", "Seven-time Champions League winners with iconic red and black stripes.", JSON.stringify(["7 UCL Titles", "San Siro", "Milan Derby", "Italian Pride"]), "https://www.acmilan.com", "Premium", 4.8, "Serie A"],
      [25, "Inter Milan", "Italy", "Nerazzurri champions with Champions League glory and city rival dominance.", JSON.stringify(["20 Serie A", "San Siro", "Nerazzurri", "Champions League Winners"]), "https://www.inter.it", "Premium", 4.7, "Serie A"],
      [26, "Napoli", "Italy", "Southern Italian giants with passionate fans and recent Scudetto triumph.", JSON.stringify(["3 Serie A", "Stadio Diego Armando Maradona", "Southern Pride", "Maradona Legacy"]), "https://www.sscnapoli.it", "Premium", 4.7, "Serie A"],
      [27, "AS Roma", "Italy", "Roman club with passionate fans and recent European conference league glory.", JSON.stringify(["3 Serie A", "Stadio Olimpico", "Roman Derby", "Conference League Winners"]), "https://www.asroma.it", "Premium", 4.6, "Serie A"],
      [28, "Lazio", "Italy", "Roman club known for passionate ultras and historic Coppa Italia success.", JSON.stringify(["2 Serie A", "Stadio Olimpico", "Roman Derby", "Coppa Italia Kings"]), "https://www.sslazio.it", "Premium", 4.5, "Serie A"],
      [29, "Fiorentina", "Italy", "Historic Tuscan club with passionate fans and legendary Viola purple colors.", JSON.stringify(["2 Serie A", "Artemio Franchi", "Viola Pride", "Historic Club"]), "https://www.acffiorentina.it", "Premium", 4.4, "Serie A"],
      [30, "Atalanta", "Italy", "Gasperini's revolution - attacking football with limited resources.", JSON.stringify(["Atalanta", "Gasperini Project", "Attacking Football", "Champions League Regulars"]), "https://www.atalanta.it", "Premium", 4.5, "Serie A"]
    ];

    const insertQuery = `
      INSERT INTO clubs (id, name, developer, description, features, website, pricing, rating, category)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    for (const club of clubsData) {
      await pool.execute(insertQuery, club);
    }
    
    console.log('Clubs data inserted successfully');
  }
}

// Middleware
app.use(cors());
app.use(express.json());

// Routes

// Get all clubs
app.get('/api/clubs', async (req, res) => {
  try {
    const [rows] = await pool.execute("SELECT * FROM clubs");
    const clubs = rows.map(row => ({
      ...row,
      features: typeof row.features === 'string' ? JSON.parse(row.features) : row.features
    }));
    res.json(clubs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get single club by ID
app.get('/api/clubs/:id', async (req, res) => {
  try {
    const [rows] = await pool.execute("SELECT * FROM clubs WHERE id = ?", [req.params.id]);
    if (rows.length > 0) {
      rows[0].features = typeof rows[0].features === 'string' ? JSON.parse(rows[0].features) : rows[0].features;
      res.json(rows[0]);
    } else {
      res.status(404).json({ message: 'Club not found' });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get clubs by category
app.get('/api/clubs/category/:category', async (req, res) => {
  try {
    const [rows] = await pool.execute("SELECT * FROM clubs WHERE category = ?", [req.params.category]);
    const clubs = rows.map(row => ({
      ...row,
      features: typeof row.features === 'string' ? JSON.parse(row.features) : row.features
    }));
    res.json(clubs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Search clubs
app.get('/api/clubs/search/:query', async (req, res) => {
  try {
    const searchTerm = `%${req.params.query}%`;
    const [rows] = await pool.execute(
      "SELECT * FROM clubs WHERE name LIKE ? OR developer LIKE ? OR description LIKE ?",
      [searchTerm, searchTerm, searchTerm]
    );
    const clubs = rows.map(row => ({
      ...row,
      features: typeof row.features === 'string' ? JSON.parse(row.features) : row.features
    }));
    res.json(clubs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Register user
app.post('/api/auth/register', async (req, res) => {
  const { username, email, password } = req.body;

  try {
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Check if user exists
    const [existing] = await pool.execute(
      "SELECT * FROM users WHERE email = ? OR username = ?",
      [email, username]
    );

    if (existing.length > 0) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Insert new user
    const [result] = await pool.execute(
      "INSERT INTO users (username, email, password) VALUES (?, ?, ?)",
      [username, email, hashedPassword]
    );

    res.status(201).json({
      message: 'User registered successfully',
      user: { id: result.insertId, username, email }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Login user
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const [rows] = await pool.execute("SELECT * FROM users WHERE email = ?", [email]);

    if (rows.length === 0) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const user = rows[0];
    const match = await bcrypt.compare(password, user.password);

    if (match) {
      res.json({
        message: 'Login successful',
        user: { id: user.id, username: user.username, email: user.email }
      });
    } else {
      res.status(401).json({ message: 'Invalid credentials' });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Dashboard stats
app.get('/api/dashboard/stats', async (req, res) => {
  try {
    const [clubCount] = await pool.execute("SELECT COUNT(*) as total FROM clubs");
    const [userCount] = await pool.execute("SELECT COUNT(*) as total FROM users");

    res.json({
      matches: 150,
      teams: clubCount[0].total,
      goals: 523,
      users: userCount[0].total,
      leagues: 5
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all users (admin only)
app.get('/api/admin/users', async (req, res) => {
  try {
    const [rows] = await pool.execute("SELECT id, username, email, created_at FROM users");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Initialize and start server
initDatabase().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
