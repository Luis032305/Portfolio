# Small web server image to host the static site
FROM nginx:1.27-alpine

# Render sends traffic to this port (it can be changed with a PORT env var)
ENV PORT=10000

# Server settings, filled in with the PORT value when the container starts
COPY docker/nginx.conf.template /etc/nginx/templates/default.conf.template

# Copy the website files
COPY index.html /usr/share/nginx/html/
COPY html /usr/share/nginx/html/html
COPY css /usr/share/nginx/html/css
COPY js /usr/share/nginx/html/js
COPY assets /usr/share/nginx/html/assets

EXPOSE 10000
