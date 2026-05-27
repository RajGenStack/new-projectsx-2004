# 🚀 Rajan Kumar — Portfolio Website

> AWS Cloud & DevOps Engineer Portfolio  
> Built with React + Node.js + MongoDB · Deployed on AWS EC2 Free Tier · $0/month

---

## ⚡ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + Vite + Tailwind CSS + Framer Motion |
| Backend | Node.js + Express |
| Database | MongoDB Atlas (Free Forever) |
| AI | Groq API (Free Tier — 14,400 req/day) |
| Email | Nodemailer + Gmail SMTP |
| Proxy | Nginx |
| Containers | Docker + Docker Compose |
| Cloud | AWS EC2 t2.micro (Free Tier) |
| SSL | Let's Encrypt (Certbot) |

---

## 🔑 Step 1 — Get Your API Keys (All Free)

### Gmail App Password
1. Go to [myaccount.google.com](https://myaccount.google.com)
2. Security → 2-Step Verification → App Passwords
3. Select app: Mail, device: Other → Generate
4. Copy the 16-character password

### Groq API Key
1. Go to [console.groq.com](https://console.groq.com)
2. Sign up (free, no card needed)
3. API Keys → Create API Key
4. Copy the key

### MongoDB Atlas URI
1. Go to [mongodb.com/atlas](https://mongodb.com/atlas)
2. Sign up → Create Free Cluster (M0 tier)
3. Database Access → Add User (username + password)
4. Network Access → Add IP → Allow from anywhere (0.0.0.0/0)
5. Connect → Drivers → Copy connection string
6. Replace `<password>` with your DB password

---

## ☁️ Step 2 — Launch AWS EC2

1. Go to [AWS Console](https://console.aws.amazon.com) → EC2 → Launch Instance
2. Settings:
   - **Name:** portfolio-server
   - **AMI:** Ubuntu Server 22.04 LTS (Free tier eligible)
   - **Instance type:** t2.micro (Free tier)
   - **Key pair:** Create new → Download `.pem` file (SAVE THIS!)
   - **Storage:** 20 GB gp2

3. **Security Group — Add these rules:**

| Type | Protocol | Port | Source |
|---|---|---|---|
| SSH | TCP | 22 | My IP |
| HTTP | TCP | 80 | Anywhere |
| HTTPS | TCP | 443 | Anywhere |

4. Launch the instance
5. Note your **Public IPv4 address**

---

## 🔗 Step 3 — Point Domain to EC2 (Route 53)

1. Go to Route 53 → Hosted Zones → Your domain
2. Create Record:
   - Type: A
   - Name: @ (root)
   - Value: Your EC2 Public IP
   - TTL: 300
3. Also create: www → same IP

Wait 5–15 minutes for DNS to propagate.

---

## 🐳 Step 4 — Deploy on EC2

SSH into your server:
```bash
chmod 400 your-key.pem
ssh -i your-key.pem ubuntu@YOUR_EC2_IP
```

Run the setup script:
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Docker
curl -fsSL https://get.docker.com | sh
sudo usermod -aG docker ubuntu
newgrp docker

# Install Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose

# Install Certbot (for HTTPS)
sudo apt install certbot python3-certbot-nginx -y

# Clone your repo
git clone https://github.com/YOUR_USERNAME/portfolio.git
cd portfolio

# Set up environment variables
cp .env.example .env
nano .env
# Fill in: GMAIL_APP_PASSWORD, GROQ_API_KEY, MONGODB_URI, FRONTEND_URL
```

---

## 🔒 Step 5 — Get Free HTTPS (SSL)

```bash
# Get SSL certificate (replace with your domain)
sudo certbot certonly --standalone -d yourdomain.com -d www.yourdomain.com

# Uncomment the HTTPS block in nginx/default.conf
# Replace 'yourdomain.com' with your actual domain
nano nginx/default.conf

# Also uncomment the HTTP → HTTPS redirect line
```

---

## 🚀 Step 6 — Launch Everything

```bash
# Build and start all containers
docker-compose up -d --build

# Check all containers are running
docker-compose ps

# View logs
docker-compose logs -f
```

Your site is now live at **https://yourdomain.com** ✅

---

## 🔄 Update the Site

```bash
cd portfolio
git pull
docker-compose up -d --build
```

---

## 📋 Useful Commands

```bash
# Stop all containers
docker-compose down

# View backend logs
docker-compose logs backend -f

# View frontend logs
docker-compose logs frontend -f

# Restart a single service
docker-compose restart backend

# Check container status
docker-compose ps

# Free up space
docker system prune -f
```

---

## 💰 Monthly Cost Breakdown

| Service | Cost |
|---|---|
| EC2 t2.micro | $0 (12 months free tier) |
| EBS Storage 20GB | $0 (30GB free) |
| MongoDB Atlas M0 | $0 (free forever) |
| Groq AI API | $0 (14,400 req/day free) |
| Gmail SMTP | $0 (500/day free) |
| Let's Encrypt SSL | $0 (free forever) |
| **Total** | **$0/month** |

> After 12 months, EC2 t2.micro costs ~$8.50/month if you want to continue.

---

## 🛠 Features

- ✅ Dark / Light mode with persistence
- ✅ 3 Language support (English / Hindi / Tamil)
- ✅ Resume download with counter
- ✅ Contact form → Email to Gmail + auto-reply to sender
- ✅ Contact messages saved to MongoDB
- ✅ 5 AI Features (Ask Rajan, JD Matcher, Cover Letter, Skill Gap, Project Explainer)
- ✅ 8 Projects with filtering
- ✅ Smooth animations with Framer Motion
- ✅ Custom gold cursor
- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Docker + Docker Compose
- ✅ HTTPS with Let's Encrypt

---

## 📁 Project Structure

```
portfolio/
├── frontend/              # React + Vite
│   ├── src/
│   │   ├── components/    # All section components
│   │   ├── context/       # Theme context
│   │   ├── hooks/         # Custom hooks (cursor)
│   │   ├── locales/       # EN / HI / TA translations
│   │   ├── assets/        # Photo, images
│   │   ├── data.js        # Projects, skills, certs data
│   │   ├── i18n.js        # i18next config
│   │   ├── App.jsx        # Main app
│   │   └── main.jsx       # Entry point
│   ├── Dockerfile
│   └── nginx.conf
├── backend/               # Node.js + Express
│   ├── routes/
│   │   ├── contact.js     # Email + MongoDB
│   │   ├── resume.js      # PDF download + counter
│   │   ├── ai.js          # 5 AI features via Groq
│   │   └── stats.js       # Visitor analytics
│   ├── assets/            # Resume PDF
│   ├── db.js              # MongoDB connection
│   ├── server.js          # Express server
│   └── Dockerfile
├── nginx/
│   └── default.conf       # Reverse proxy config
├── docker-compose.yml
├── .env.example
├── .gitignore
└── README.md
```

---

Built with ❤️ by **Rajan Kumar** | [GitHub](https://github.com/RajGenStack) | [LinkedIn](https://www.linkedin.com/in/rajan-kumar42)
