Raziyeh Hosseini — Academic Portfolio
A responsive, static academic portfolio website built from CV_RSH.docx.

Included
index.html — semantic page structure and CV content
styles.css — responsive visual system and layout
script.js — mobile navigation, reveal animations, sticky header, and dynamic footer year
assets/CV_RSH.docx — downloadable CV
assets/earth-from-space.jpg — local hero image
Run locally
No build step or package installation is required. From this folder, use any static server, for example:

python3 -m http.server 8080
Then open http://localhost:8080.

For a quick preview with Node.js:

npx serve .
Publish with GitHub Pages
Create a new GitHub repository, for example raziyeh-hosseini-portfolio.
Upload all files and preserve the assets/ folder structure.
In the repository, open Settings → Pages.
Under Build and deployment, choose Deploy from a branch.
Select the main branch and the / (root) folder, then save.
GitHub will provide the public Pages URL after deployment.
Customize
Update biography, links, or publication details in index.html.
Adjust colors, typography, and spacing in the :root section of styles.css.
Replace assets/earth-from-space.jpg with another local image if desired.
The hero image is downloaded from Unsplash and stored locally so the page does not depend on an external image request at runtime.
