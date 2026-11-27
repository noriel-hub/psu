# Gharam Balls Corner — E-Commerce Website

A static website (HTML, CSS, JavaScript). No build step, no database.

## What is inside
| Path | What it is |
|---|---|
| `index.html` | The whole website (home, menu, promos, how to order, about, feedback, FAQ, contact, privacy, terms) |
| `config.js` | **Edit this:** contact info, GCash number, prices, flavors, descriptions |
| `assets/img/` | Logo and photos. Replace with your own using the **same file names** |
| `css/styles.css`, `js/app.js` | Design and cart/checkout code |
| `render.yaml` | Tells Render how to host it |

## 1. Customize
1. Open `config.js`. Change `messengerUrl`, `facebookUrl`, `phone`, `email`, `gcashNumber`, `gcashName`.
2. Change flavor descriptions in `products`.
3. Replace photos in `assets/img/`: `logo.png`, `banner.jpg`, `mango.jpg`, `ube.jpg`, `oreo.jpg`, `matcha.jpg`, `choco.jpg` (square-ish, 600 px wide or more is enough).
4. Add real customer reviews to `reviews` in `config.js` (leave it empty until you have some).

## 2. Run it in Termux
```bash
pkg update && pkg install python git -y
termux-setup-storage
cd ~
unzip -o ~/storage/downloads/GharamBallsCorner-Website.zip
cd GharamBallsCorner
bash serve.sh
```
Open `http://localhost:8000` in your phone browser.

## 3. Put it on GitHub
```bash
cd ~/GharamBallsCorner
git init
git add .
git commit -m "Gharam Balls Corner website"
git branch -M main
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```
Create an empty repo on github.com named `gharam-balls-corner` (no README), then:
```bash
git remote add origin https://github.com/YOUR_USERNAME/gharam-balls-corner.git
git push -u origin main
```
When Git asks for a password, paste a **Personal Access Token** (GitHub > Settings > Developer settings > Personal access tokens, with `repo` permission). Your GitHub password will not work.

## 4. Make it live on Render
1. Go to render.com and sign in with GitHub.
2. New + > **Static Site** > choose the `gharam-balls-corner` repo.
3. Build command: leave empty. Publish directory: `.` (a single dot).
4. Create Static Site. In a minute you get a link like `https://gharam-balls-corner.onrender.com`.
5. Send that link to your instructor by email.

## 5. Update the site later
```bash
cd ~/GharamBallsCorner
git add . && git commit -m "Update" && git push
```
Render updates by itself after each push.
