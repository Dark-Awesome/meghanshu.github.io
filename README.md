# Meghanshu Verma — personal website

A static site (plain HTML/CSS/JS, no build step) for GitHub Pages.

## Publish it (about 5 minutes)
1. On GitHub, create a new **public** repository named exactly `Dark-Awesome.github.io`.
2. Upload everything in this folder (keep the `assets/` and `posts/` folders) and commit.
3. Go to **Settings → Pages**, set Source to "Deploy from a branch", branch `main`, folder `/ (root)`.
4. After a minute the site is live at https://dark-awesome.github.io

## Pages
index.html (home) · research.html · publications.html · projects.html · writing.html · cv.html · posts/
Photos and figures live in assets/img/ and are shown in black and white, in colour on hover.

## Update your CV
Replace `assets/Meghanshu_Verma_CV.pdf` with a new PDF of the same name.

## Write a post
1. Copy `posts/rank-nullity-pigeonhole.html` to a new name (e.g. `posts/natural-gradients.html`) and replace the title and text.
   Maths works with LaTeX: `\( ... \)` inline and `\[ ... \]` for display equations.
2. In `writing.html`, add one line inside `<ol id="posts">`, newest first (copy the existing line).

## Add a paper link
Publications live in `publications.html`; copy an existing `<li class="pub">` entry and change its text and links.
