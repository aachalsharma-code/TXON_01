# TXON_01: Responsive Personal Portfolio Landing Page

TXON internship, Task 01. A responsive portfolio built with HTML5, CSS3 and vanilla JavaScript.

**Live site:** https://YOUR-USERNAME.github.io/TXON_01/

## Features
- Navigation bar, hero, about, skills, projects, contact form and footer
- Responsive layout using Flexbox, Grid and Media Queries
- Mobile menu and active-section highlighting
- Dark and light themes
- Project category filters
- Contact form validation
- Scroll and hover animations, with reduced-motion support

## Files
| File | Purpose |
|---|---|
| `index.html` | Page structure |
| `style.css` | Design and responsiveness |
| `script.js` | Your details and interactivity |
| `README.md` | Documentation |

## Add your details
Open `script.js` and edit `PROFILE`, `SKILLS` and `PROJECTS` at the top.
Replace each placeholder, including the square brackets.

- **Photo:** put `photo.jpg` beside `index.html` and set `photo: "photo.jpg"`.
- **Project screenshots:** add the file and set `image: "project1.png"`.
- File names are case-sensitive on GitHub Pages.

## Contact form
By default the form opens the visitor's email app with the message filled in.
The visitor still has to press send.

To receive messages without that step, create a form at https://formspree.io
and paste its URL into `formEndpoint`. Send a test message afterwards.

## Run in VS Code
1. Choose **File > Open Folder** and select `TXON_01`.
2. Install the **Live Server** extension (by Ritwick Dey).
3. Right-click `index.html` and choose **Open with Live Server**.

You can also double-click `index.html` to open it in a browser.

## Upload to GitHub
Create an empty public repository named `TXON_01` (do not add a README there).
Then run these in the VS Code terminal, inside the project folder:

```bash
git init
git add index.html style.css script.js README.md
git commit -m "Add TXON Task 01 portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/TXON_01.git
git push -u origin main
```

If you added images, run `git add` for them too before committing.

If Git asks who you are:

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

No Git? On the repository page choose **uploading an existing file** and drag the files in.

## Publish with GitHub Pages
1. In the repository, open **Settings > Pages**.
2. Under **Build and deployment**, set Source to **Deploy from a branch**.
3. Choose branch **main** and folder **/ (root)**, then **Save**.
4. Wait a few minutes, then open `https://YOUR-USERNAME.github.io/TXON_01/`.

To update the site later:

```bash
git add .
git commit -m "Update portfolio"
git push
```

## LinkedIn video submission

### Before recording
- [ ] No `[placeholders]` remain on the page
- [ ] Every link opens the right place
- [ ] The live site works on your phone
- [ ] Notifications are off and private tabs are closed

### 60 to 90 second plan
| Time | Show | Say |
|---|---|---|
| 0-10s | Hero | "I'm ___, a ___ at ___. This is my TXON internship Task 01." |
| 10-30s | About and skills | "It is built with HTML, CSS and JavaScript, without frameworks." |
| 30-45s | Projects and filters | Describe one real project of yours. |
| 45-55s | Contact form | Submit it empty to show validation. |
| 55-70s | DevTools device toolbar (F12, then Ctrl+Shift+M) | "The layout adapts using Grid, Flexbox and media queries." |
| 70-80s | Theme toggle and GitHub repo | "One thing I learned was ___." |

Record with OBS Studio, or on Windows with the Snipping Tool's record option.

### Post caption
> I completed Task 01 of my TXON internship: a Responsive Personal Portfolio Landing Page.
>
> Built with HTML5, CSS3 and JavaScript.
> One thing I learned: ___
>
> Live site: ___
> Code: ___
>
> #TXON #Internship #WebDevelopment #HTML #CSS #JavaScript

Check your TXON task instructions for required tags, mentions or video length.
