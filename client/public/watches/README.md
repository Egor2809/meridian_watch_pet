# TODO: product images

The product data in `server/data/watches.json` references local image files in this
folder (e.g. `meridian-1.jpg`, `abyssal-2.jpg`, `hero.jpg`, `brand-story.jpg`).

These files are placeholders and are **not included** in this pet project. Drop real
JPG/WebP photos here using the same filenames referenced in `watches.json`, or swap the
`images` arrays in that file for hosted URLs (e.g. picsum.photos).

Until real images are added, `<img>` tags across the app fall back gracefully via
`onError` handlers (the element hides, leaving the surrounding card/section chrome
intact).
