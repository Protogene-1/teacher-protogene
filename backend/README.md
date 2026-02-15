# Football Hub - Setup Guide

## Prerequisites

1. **Node.js** installed (v14 or higher)
2. **MySQL** installed and running

## Step 1: Set up MySQL Database

### Option A: Using MySQL Command Line

1. Open MySQL:
   ```bash
   mysql -u root -p
   ```

2. Create the database and tables:
   ```sql
   CREATE DATABASE football_hub;
   USE football_hub;
   
   CREATE TABLE users (
     id INT AUTO_INCREMENT PRIMARY KEY,
     username VARCHAR(255) UNIQUE NOT NULL,
     email VARCHAR(255) UNIQUE NOT NULL,
     password VARCHAR(255) NOT NULL,
     created_at DATETIME DEFAULT CURRENT_TIMESTAMP
   );
   
   CREATE TABLE clubs (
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
   INSERT INTO clubs VALUES (1,'Real Madrid','Spain','The most successful club in European football history with 14 Champions League titles.','["14 UCL Titles", "Santiago Bernabéu"]','https://www.realmadrid.com','Premium',4.9,'La Liga');
   -- ... more clubs
   
   EXIT;
   ```

### Option B: Import from SQL file

```bash
mysql -u root -p football_hub < backend/database.sql
```

## Step 2: Configure Environment

Create a `.env` file in the `backend` folder:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=football_hub
PORT=5000
```

**Important:** Replace `your_mysql_password` with your actual MySQL password.

## Step 3: Install Backend Dependencies

```bash
cd backend
npm install
```

## Step 4: Start Backend

```bash
npm start
```

If successful, you should see:
```
Connected to MySQL database
Tables created successfully
Clubs data inserted successfully
Server running on port 5000
```

## Step 5: Start Frontend

Open a new terminal:

```bash
npm run dev
```

## Step 6: Test the Application

1. Open browser at `http://localhost:5173`
2. Click "Create new account" to register
3. Fill in the registration form and submit
4. Login with your new account
5. Access the football clubs directory

## Troubleshooting

### "Database connection error"
- Make sure MySQL is running
- Check your `.env` file credentials
- Verify the database exists

### "ER_DBACCESS_DENIED_ERROR"
- Check that your MySQL user has permissions
- Try creating the database manually first

### "ECONNREFUSED"
- MySQL service is not running
- Start MySQL service:
  - Windows: `net start mysql`
  - Mac: `brew services start mysql`
  - Linux: `sudo systemctl start mysql`

### Port 5000 already in use
- Change port in `.env` file:
  ```
  PORT=5001
  ```
