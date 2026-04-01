# 💬 ChatParty – The Wildest Chat Room Ever

A colorful, fun multi-user chat web app with a Truth or Dare page. Built with pure HTML, CSS, and JavaScript – no backend required!

## 🚀 Features

- 🎨 **Custom avatars** – pick an emoji and color
- 💬 **Group chat** – send messages, stickers, and emoji reactions
- 🎯 **Truth or Dare** – fresh questions every time with 5 spice levels
- 🔒 **No history** – chats disappear when you leave
- 🎉 **Confetti & animations** – pure chaos energy

## 📁 File Structure

```
chatparty/
├── index.html        ← Landing / Registration page
├── chat.html         ← Chat room
├── truthdare.html    ← Truth or Dare game
├── style.css         ← All styles
├── app.js            ← All logic
└── .github/
    └── workflows/
        └── deploy.yml  ← GitHub Pages auto-deploy
```

---

## 🌐 Deploying with GitHub Pages + Custom Domain

### Step 1 – Push to GitHub

```bash
# In your project folder:
git init
git add .
git commit -m "🎉 Initial ChatParty launch"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/chatparty.git
git push -u origin main
```

### Step 2 – Enable GitHub Pages

1. Go to your repo on GitHub
2. Click **Settings** → **Pages** (left sidebar)
3. Under **Source**, select **GitHub Actions**
4. The workflow in `.github/workflows/deploy.yml` will auto-run on every push

### Step 3 – Connect Your Custom Domain

#### In GitHub:
1. Go to **Settings → Pages**
2. Under **Custom domain**, enter your domain (e.g. `chat.yourdomain.com`)
3. Click **Save**
4. GitHub will add a `CNAME` file to your repo automatically

#### In your Domain Registrar / DNS Provider:
Add one of these DNS records:

**For a subdomain** (e.g. `chat.yourdomain.com`):
| Type  | Name | Value                        |
|-------|------|------------------------------|
| CNAME | chat | YOUR_USERNAME.github.io      |

**For a root domain** (e.g. `yourdomain.com`):
| Type | Name | Value           |
|------|------|-----------------|
| A    | @    | 185.199.108.153 |
| A    | @    | 185.199.109.153 |
| A    | @    | 185.199.110.153 |
| A    | @    | 185.199.111.153 |

> DNS changes can take up to 48 hours to propagate. Usually it's much faster (5-30 minutes).

#### Enable HTTPS:
After DNS propagates, go back to **Settings → Pages** and check **Enforce HTTPS** ✅

---

## 🎮 How to Use

### Chat Room
1. Open the site and enter your name + pick emoji + color
2. Click **Let's Goooo!** 🚀
3. Start chatting! Use the emoji tray, stickers, and quick reactions

### Truth or Dare
1. Go to the **🎯 Truth or Dare** page
2. Add all players using the Add Player field
3. Click **🎲 Spin the Wheel** to randomly pick who goes first
4. That player clicks **TRUTH** or **DARE**
5. A fresh question appears – complete it, then hit **Next Player**
6. Use **Spice Level** filters to keep it funny, spicy, or wholesome!

---

## 🛠 Customization

- **Add more questions**: Edit the `TRUTH_*` and `DARE_*` arrays in `app.js`
- **Add more emojis**: Edit the `EMOJIS` array in `app.js`  
- **Change colors**: Edit the CSS variables in `:root` in `style.css`

---

Made with 💖 chaos & caffeine
