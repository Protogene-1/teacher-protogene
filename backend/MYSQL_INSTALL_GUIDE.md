# MySQL Installation Guide for Windows

## Method 1: Download MySQL Installer (Recommended)

### Step 1: Download MySQL Installer
1. Go to: https://dev.mysql.com/downloads/installer/
2. Click "Download" for "mysql-installer-community-8.0.xx.msi"
3. Size is approximately 400MB

### Step 2: Run the Installer
1. Double-click the downloaded .msi file
2. Click "Yes" if prompted by User Account Control
3. Choose "Developer Default" or "Full"
4. Click "Execute" to download and install all components

### Step 3: Configuration
1. **Type and Networking**: Keep default settings
2. **Authentication Method**: Use Legacy Authentication (recommended)
3. **Accounts and Roles**:
   - Set a ROOT PASSWORD (remember it!)
   - You can add a new user (optional)
4. **Windows Service**: Keep default settings

### Step 4: Complete Installation
1. Click "Execute" to apply configurations
2. Wait for all components to install
3. Click "Finish"

## Method 2: Using XAMPP (Easier)

### Step 1: Download XAMPP
1. Go to: https://www.apachefriends.org/
2. Download Windows version

### Step 2: Install XAMPP
1. Run the installer
2. Select MySQL component
3. Complete installation

### Step 3: Start MySQL
1. Open XAMPP Control Panel
2. Click "Start" next to MySQL

## Method 3: Using Chocolatey

If you have Chocolatey installed:
```cmd
choco install mysql
```

## After Installation

### 1. Start MySQL Service

**Option A: Command Prompt (Run as Administrator)**
```cmd
net start mysql80
```

**Option B: Services App**
1. Press `Win + R`, type `services.msc`
2. Find "MySQL80"
3. Right-click and select "Start"

**Option C: XAMPP Control Panel**
1. Open XAMPP Control Panel
2. Click "Start" next to MySQL

### 2. Test MySQL Connection
```cmd
mysql -u root -p
```
Enter your password when prompted.
Type `EXIT` to quit.

### 3. Create Database
```sql
CREATE DATABASE football_hub;
EXIT;
```

### 4. Import Data
```cmd
mysql -u root -p football_hub < "C:\path\to\your\project\backend\database.sql"
```

### 5. Configure Environment File

Create `backend/.env`:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password_here
DB_NAME=football_hub
PORT=5000
```

## Troubleshooting

### "Access Denied" Error
- Make sure MySQL service is running
- Check your password is correct

### "Connection Refused"
- MySQL service is not started
- Start it using: `net start mysql80`

### "Unknown Database"
- Database doesn't exist
- Create it: `CREATE DATABASE football_hub;`

### MySQL Not Found
- MySQL is not installed
- Follow Method 1 or 2 above

## Quick Setup Commands

Run these commands in Command Prompt:

```cmd
:: Start MySQL service
net start mysql80

:: Login to MySQL
mysql -u root -p

:: (Enter your password, then type:)
CREATE DATABASE football_hub;
EXIT;

:: Import database
mysql -u root -p football_hub < "C:\Users\Administrator\desktop\teacher-protogene-project\backend\database.sql"
```

## Backend Setup

```cmd
:: Go to backend folder
cd backend

:: Install dependencies
npm install

:: Start server
npm start
```

## Frontend Setup

```cmd
:: Go to project folder
cd c:\Users\Administrator\desktop\teacher-protogene-project

:: Install dependencies
npm install

:: Start frontend
npm run dev
```

## Common Issues

| Issue | Solution |
|-------|----------|
| MySQL not recognized | Add MySQL to PATH: `C:\Program Files\MySQL\MySQL Server 8.0\bin` |
| Port 3306 in use | Change port in my.ini or stop other MySQL instance |
| Service not found | MySQL not installed or wrong service name |
| Access denied | Wrong username/password or MySQL not running |
