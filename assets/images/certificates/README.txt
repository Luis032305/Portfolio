YOUR CERTIFICATES

Each certificate file (PDF or JPG) lives in this folder. The website shows a preview
image of each one from the "previews" folder, and links to the original file.

To add a new certificate:
1. Save the file here with a clear name, for example: Cisco CCNA Switching Certificate.pdf
2. In js/data.js, copy one entry in the certifications list and change it:
       title, issuer, group (Cisco, Saylor Academy or Seminars), date, credentialId, file, skills
   "file" must match the file name exactly.
3. Add a preview:
   - JPG or PNG certificates: nothing to do, the original image is used if no preview exists.
   - PDF certificates: a preview image is needed in previews/, named like the PDF
     but ending in .thumb.jpg (about 640px wide) and .full.jpg (about 1400px wide).
     Ask Claude to "make previews for my new certificates" and it will create them.

Tips
- Use names without # or ? characters
- Blur or crop out anything private before adding a certificate
