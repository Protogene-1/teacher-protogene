-- MySQL Database Setup for Football Hub
-- Run these commands in MySQL to create the database and tables

-- Create database
CREATE DATABASE IF NOT EXISTS football_hub;
USE football_hub;

-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(255) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Create clubs table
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
);

-- Insert clubs data
INSERT INTO clubs (id, name, developer, description, features, website, pricing, rating, category) VALUES
-- LA LIGA
(1, 'Real Madrid', 'Spain', 'The most successful club in European football history with 14 Champions League titles.', '["14 UCL Titles", "Santiago Bernabéu", "World-class Academy", "Galácticos Policy"]', 'https://www.realmadrid.com', 'Premium', 4.9, 'La Liga'),
(2, 'FC Barcelona', 'Spain', 'Iconic club known for their unique tiki-taka style and legendary La Masia academy.', '["La Masia Academy", "Camp Nou", "5 UCL Titles", "Messi Legacy"]', 'https://www.fcbarcelona.com', 'Premium', 4.8, 'La Liga'),
(3, 'Atlético Madrid', 'Spain', 'Strong defensive club known for their fighting spirit and recent Champions League finals.', '["Wanda Metropolitano", "Defensive Masterclass", "La Liga Champions", "Passionate Fans"]', 'https://www.atleticodemadrid.com', 'Premium', 4.7, 'La Liga'),
(4, 'Sevilla FC', 'Spain', 'Record holders of the UEFA Europa League with incredible European success.', '["7 Europa League", "Ramon Sanchez-Pizjuan", "Europa League Kings", "Consistent Contenders"]', 'https://www.sevillafc.es', 'Premium', 4.6, 'La Liga'),
(5, 'Valencia CF', 'Spain', 'Historic club with 2 Champions League finals and famous for developing young talent.', '["Mestalla Stadium", "Youth Development", "Historic Champions", "Spanish Tradition"]', 'https://www.valenciacf.com', 'Premium', 4.5, 'La Liga'),
-- PREMIER LEAGUE
(6, 'Manchester United', 'England', 'The most followed football club in the world with 20 Premier League titles.', '["20 Premier League", "Old Trafford", "3 UCL Titles", "Global Brand"]', 'https://www.manutd.com', 'Premium', 4.8, 'Premier League'),
(7, 'Liverpool FC', 'England', 'Six-time Champions League winners known for their famous You\'ll Never Walk Alone anthem.', '["6 UCL Titles", "Anfield", "Comeback Kings", "Jurgen Klopp Era"]', 'https://www.liverpoolfc.com', 'Premium', 4.8, 'Premier League'),
(8, 'Manchester City', 'England', 'Abu Dhabi-owned club that has dominated with Pep Guardiola\'s possession-based football.', '["6 Premier League", "Etihad Stadium", "Pep Guardiola", "Dominant Force"]', 'https://www.mancity.com', 'Premium', 4.8, 'Premier League'),
(9, 'Chelsea FC', 'England', 'London club with multiple Champions League titles and a history of dramatic finals.', '["2 UCL Titles", "Stamford Bridge", "London Derby", "Roman Abramovich Era"]', 'https://www.chelseafc.com', 'Premium', 4.7, 'Premier League'),
(10, 'Arsenal FC', 'England', 'North London giants known for beautiful football and the famous Emirates Stadium.', '["13 Premier League", "Emirates Stadium", "Invincibles Season", "London Derby"]', 'https://www.arsenal.com', 'Premium', 4.7, 'Premier League'),
(11, 'Tottenham Hotspur', 'England', 'London club known for their attacking style and iconic new stadium.', '["Tottenham Hotspur Stadium", "Harry Kane Era", "London Rivals", "Champions League Final"]', 'https://www.tottenhamhotspur.com', 'Premium', 4.6, 'Premier League'),
(12, 'Newcastle United', 'England', 'Newly revitalized club with passionate fans and ambitious Saudi-backed ownership.', '["St James\' Park", "Passionate Fans", "New Era", "Top Four Ambition"]', 'https://www.nufc.co.uk', 'Premium', 4.5, 'Premier League'),
(13, 'Aston Villa', 'England', 'Historic club with European Cup legacy and resurgence under new ownership.', '["European Cup", "Villa Park", "Champions League Return", "Historic Club"]', 'https://www.avfc.co.uk', 'Premium', 4.5, 'Premier League'),
-- BUNDESLIGA
(14, 'Bayern Munich', 'Germany', 'Germany\'s most successful club with 33 Bundesliga titles and European dominance.', '["33 Bundesliga", "Allianz Arena", "Youth Development", "Dominant Record"]', 'https://www.fcbayern.com', 'Premium', 4.9, 'Bundesliga'),
(15, 'Borussia Dortmund', 'Germany', 'Yellow wall giants known for developing stars and incredible Signal Iduna Park atmosphere.', '["Signal Iduna Park", "Youth Academy", "Champions League Final", "Yellow Wall"]', 'https://www.bvb.de', 'Premium', 4.8, 'Bundesliga'),
(16, 'RB Leipzig', 'Germany', 'Modern club backed by Red Bull with rapid rise to European prominence.', '["Red Bull Project", "Modern Football", "Champions League", "Youth Focus"]', 'https://www.rbleipzig.com', 'Premium', 4.6, 'Bundesliga'),
(17, 'Borussia Mönchengladbach', 'Germany', 'Historic club with 5 Bundesliga titles and famous for their attacking philosophy.', '["5 Bundesliga", "Borussia Park", "Attacking Football", "Historic Club"]', 'https://www.borussia.de', 'Premium', 4.5, 'Bundesliga'),
(18, 'Eintracht Frankfurt', 'Germany', 'Europa League champions known for passionate fans and historic victories.', '["Europa League", "Waldstadion", "German Cup Winners", "Passionate Support"]', 'https://www.eintracht.de', 'Premium', 4.5, 'Bundesliga'),
-- LIGUE 1
(19, 'Paris Saint-Germain', 'France', 'Qatari-owned giants who have dominated French football with world-class signings.', '["11 Ligue 1", "Parc des Princes", "Neymar & Mbappé", "Champions League Final"]', 'https://en.psg.fr', 'Premium', 4.7, 'Ligue 1'),
(20, 'Olympique Marseille', 'France', 'France\'s most successful club with Champions League legacy and passionate fans.', '["10 Ligue 1", "Velodrome", "UCL Champions", "Passionate Fans"]', 'https://www.om.fr', 'Premium', 4.6, 'Ligue 1'),
(21, 'AS Monaco', 'France', 'Luxembourg-owned club known for development and competitive Champions League runs.', '["8 Ligue 1", "Youth Development", "Champions League", "Key Players Sold"]', 'https://www.asmonaco.com', 'Premium', 4.5, 'Ligue 1'),
(22, 'Olympique Lyon', 'France', 'Seven consecutive Ligue 1 champions with legendary women\'s team dominance.', '["7 Ligue 1", "Women\'s Dominance", "Youth Academy", "French Giants"]', 'https://www.ol.fr', 'Premium', 4.5, 'Ligue 1'),
-- SERIE A
(23, 'Juventus', 'Italy', 'Italy\'s most successful club with 36 Serie A titles and iconic black and white stripes.', '["36 Serie A", "Old Lady", "Juventus Stadium", "European Finals"]', 'https://www.juventus.com', 'Premium', 4.8, 'Serie A'),
(24, 'AC Milan', 'Italy', 'Seven-time Champions League winners with iconic red and black stripes.', '["7 UCL Titles", "San Siro", "Milan Derby", "Italian Pride"]', 'https://www.acmilan.com', 'Premium', 4.8, 'Serie A'),
(25, 'Inter Milan', 'Italy', 'Nerazzurri champions with Champions League glory and city rival dominance.', '["20 Serie A", "San Siro", "Nerazzurri", "Champions League Winners"]', 'https://www.inter.it', 'Premium', 4.7, 'Serie A'),
(26, 'Napoli', 'Italy', 'Southern Italian giants with passionate fans and recent Scudetto triumph.', '["3 Serie A", "Stadio Diego Armando Maradona", "Southern Pride", "Maradona Legacy"]', 'https://www.sscnapoli.it', 'Premium', 4.7, 'Serie A'),
(27, 'AS Roma', 'Italy', 'Roman club with passionate fans and recent European conference league glory.', '["3 Serie A", "Stadio Olimpico", "Roman Derby", "Conference League Winners"]', 'https://www.asroma.it', 'Premium', 4.6, 'Serie A'),
(28, 'Lazio', 'Italy', 'Roman club known for passionate ultras and historic Coppa Italia success.', '["2 Serie A", "Stadio Olimpico", "Roman Derby", "Coppa Italia Kings"]', 'https://www.sslazio.it', 'Premium', 4.5, 'Serie A'),
(29, 'Fiorentina', 'Italy', 'Historic Tuscan club with passionate fans and legendary Viola purple colors.', '["2 Serie A", "Artemio Franchi", "Viola Pride", "Historic Club"]', 'https://www.acffiorentina.it', 'Premium', 4.4, 'Serie A'),
(30, 'Atalanta', 'Italy', 'Gasperini\'s revolution - attacking football with limited resources.', '["Atalanta", "Gasperini Project", "Attacking Football", "Champions League Regulars"]', 'https://www.atalanta.it', 'Premium', 4.5, 'Serie A');

-- Show all clubs
SELECT * FROM clubs;
