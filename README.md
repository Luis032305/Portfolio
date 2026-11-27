# Portfolio

My personal IT portfolio website, built with HTML, CSS and JavaScript and served with nginx in Docker. It has light and dark modes and works on phones.

## Folder structure

```
index.html                     Home page (stays in the main folder so servers find it)
html/                          About, Experience, Projects, Certifications, Resume
css/style.css                  All styles (colour tokens at the top)
js/data.js                     My content: profile, skills, experience, certifications, projects
js/script.js                   Header, footer, cards, theme switch and page logic
assets/                        Favicon and resume.pdf
assets/images/profile/         Drop your photo here (photo.jpg)
assets/images/projects/        Drop project screenshots here
assets/images/certificates/    Drop certificate images here
docker/                        nginx server settings
Dockerfile                     Builds the site into a Docker image
.claude/skills/                Design rules Claude follows when editing this site
```

## Editing

- **Content:** edit `js/data.js`. Every page and the resume update automatically.
- **Photo:** save it as `assets/images/profile/photo.jpg`
- **Project screenshots:** save them in `assets/images/projects/` and set `image: "file-name.png"` for that project in `js/data.js`
- **Certificates:** save them in `assets/images/certificates/` and set `image`, `credentialId` and `url` for that certification in `js/data.js`
- **Resume PDF:** add it as `assets/resume.pdf`
- **Colours:** the tokens at the top of `css/style.css` (palette: #2b6777, #c8d8e4, #ffffff, #f2f2f2, #52ab98)

## Deploying on Render (Docker)

1. On Render, click **New → Web Service** and connect this GitHub repo.
2. Render detects the `Dockerfile` automatically. Pick the **Free** instance type.
3. Click **Deploy**. The site listens on port 10000, which Render uses by default.

## Running with Docker locally

```
docker build -t portfolio .
docker run -p 8080:10000 portfolio
```

Then open http://localhost:8080
