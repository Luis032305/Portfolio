# Portfolio

Personal portfolio of Luis Adrian C. Madlangbayan, aspiring software engineer. Built with plain HTML, CSS and JavaScript, served by nginx in Docker. It has light and dark modes and works on phones.

## Folder structure

```
index.html                       Home page (stays in the main folder so servers find it)
html/                            About, Experience, Projects, Certifications, Resume
css/style.css                    All styles (colour tokens at the top)
js/data.js                       All content: profile, skills, education, certifications, projects
js/script.js                     Header, footer, cards, picture viewer, theme switch
assets/resume.pdf                Downloadable resume (made from the Resume page)
assets/images/profile/           Your photo
assets/images/projects/          Project screenshots
assets/images/certificates/      Certificates (PDF or JPG) and their previews in previews/
assets/images/texture-*.png      Background line pattern (light and dark)
docker/                          nginx server settings
Dockerfile                       Builds the site into a Docker image
.claude/skills/                  Design rules Claude follows when editing this site
```

## Editing

- **Everything you'd normally change is in `js/data.js`.** Every page and the resume update from it.
- **Work experience:** add an entry with `type: "work"` to `experience` in `js/data.js`. The Work section appears on its own once there is one.
- **Projects:** save the screenshot in `assets/images/projects/` and set `image` to its file name.
- **Certificates:** see `assets/images/certificates/README.txt`.
- **Resume PDF:** after changing your details, open the Resume page, choose **Print or save as PDF**, and save it over `assets/resume.pdf`.

## Deploying on Render

Render's free **Static Site** is the best fit (it never sleeps): New → Static Site, pick this repo, leave the build command empty, publish directory `.`.

Or with Docker: New → Web Service, pick this repo, choose the Free instance. The site listens on port 10000. Free web services sleep after 15 minutes without visitors, so the first visit after that takes about a minute.

## Running locally

```
docker build -t portfolio .
docker run -p 8080:10000 portfolio
```

Then open http://localhost:8080
