# Portfolio

My personal IT portfolio website, built with HTML, CSS and JavaScript and served with nginx in Docker.

## Folder structure

```
index.html            Home page (stays in the main folder so servers find it)
html/                 Other pages: about, experience, projects, resume
css/style.css         All styles
js/data.js            My content: profile, skills, experience, projects
js/script.js          Header, footer, animations and page logic
assets/               Favicon and resume.pdf
assets/images/profile/   Drop your photo here (photo.jpg)
assets/images/projects/  Drop project screenshots here
docker/               nginx server settings
Dockerfile            Builds the site into a Docker image
```

## Editing

- **Content:** edit `js/data.js`. Every page and the resume update automatically.
- **Page text:** edit `index.html` or the files in `html/`
- **Colors:** change the variables at the top of `css/style.css`
- **Resume PDF:** add it as `assets/resume.pdf`
- **Photo:** save it as `assets/images/profile/photo.jpg`
- **Project screenshots:** save them in `assets/images/projects/` and set `image: "file-name.png"` for that project in `js/data.js`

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
