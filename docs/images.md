# Pictures used on the site

In `public/work/`, `hero-photo.webp` and `hero-hidden.webp` come from one real run of the
[Hide In Hue](https://github.com/thegamma47/Hide_In_Hue) engine:

- `hidden-message.png` is the espresso photo with a 65,988-character message embedded in `lsbm`
  mode. The passphrase is `hire-abhay`. Keep it as a PNG: recompressing it destroys the message.
- `hero-photo.webp` is that picture, resized for the page.
- `hero-hidden.webp` maps the pixels that changed: amber went up one shade, blue went down one.
  The headline is drawn over the map in the same colours.

The espresso photo is by Rachel Michetti (CC0), from scikit-image's sample data.
The other files are screenshots of the projects.

To change the message, edit and rerun `scripts/make-hero.py`.
