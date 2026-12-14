# SOFAR Australia Technical Support Centre

Static HTML, CSS, SVG and a small script for topic navigation. No build, package installation, login or database is required for visitors. The target Pages address is https://pakyathui.github.io/sofar-support-au/ once deployment is enabled.

## Preview locally

In PowerShell open the project folder and run `node preview.cjs`. Open http://127.0.0.1:8080/ and stop with Ctrl+C. Node is only used for local preview.

## Edit the site

- Edit index.html for the homepage. Each role has its own folder and index.html. Keep the existing fragment identifiers so shared links such as `electrician/#commissioning` keep working.
- Put approved public images in assets/images and PDFs in assets/documents. On GitHub, open the folder and use Add file → Upload files. Use lowercase names with hyphens and match case exactly.
- From a role page use `<img src="../assets/images/example.jpg" alt="Describe the image">` or `<a href="../assets/documents/example.pdf">Download guide (PDF)</a>`. From the homepage replace ../ with ./.
- To create a page, copy templates/page.html to a new top-level folder as index.html. Edit the title, heading, text and Back destination. Link from the homepage with `<a href="./new-page/">New page</a>` or from a role with `../new-page/`.
- To add a category, duplicate a topic link and its matching detail section. Use the same unique identifier in href="#topic-name" and id="topic-name".

## Publish and recover

In repository Settings → Pages select Deploy from a branch, main and / (root). Save once. The .nojekyll file allows direct static publishing. Every file committed can become public.

Preview changes, review `git status` and `git diff`, stage only intended files with `git add index.html` (adjust paths), then run `git diff --cached`, `git commit -m "Update homepage"` and `git push origin main`. Alternatively edit on GitHub and commit to main. Check the Pages deployment in Actions and open the public URL in a private window.

To undo a single ordinary commit with a clean working tree, run `git pull --ff-only`, find its ID with `git log --oneline`, run `git revert COMMIT_ID` using the actual ID, check the preview and push to main. Avoid rewriting history. If a revert conflicts, use `git revert --abort` and review the changes.
