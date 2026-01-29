# Tango Buddy Deployment Guide (Hostinger VPS)

This document explains how to deploy Tango Buddy to a Hostinger VPS (or any Ubuntu/Debian server).

## 1. Server Preparation

Connect via SSH:

```bash
ssh root@your_vps_ip
```

Update system and install dependencies:

```bash
sudo apt update && sudo apt upgrade -y
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs git nginx
sudo npm install -g pm2
```

## 2. Database Setup (PostgreSQL)

```bash
sudo apt install -y postgresql postgresql-contrib
sudo -i -u postgres psql
# In psql:
CREATE DATABASE tango_buddy;
CREATE USER tango_user WITH PASSWORD 'your_secure_password';
GRANT ALL PRIVILEGES ON DATABASE tango_buddy TO tango_user;
\q
```

## 3. Clone and Configure

```bash
cd /var/www
git clone <your-repo-url>
cd tango-buddy
npm install
cp .env.example .env
# Edit .env and add your production credentials
nano .env
```

## 4. Build and Launch

```bash
npx prisma generate
npx prisma migrate deploy
npm run build

# Start with PM2
pm2 start npm --name "tango-buddy" -- start
pm2 save
pm2 startup
```

## 5. Nginx & SSL

Configure Nginx as a reverse proxy toward `http://localhost:3000`. Use Certbot for SSL.

Refer to the internal Project Dashboard artifacts for more detailed troubleshooting.
