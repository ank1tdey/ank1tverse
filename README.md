# ank1tverse.com

Ankit Dey's portfolio, built with Next.js (static export), React Bits, GSAP, Lenis and Tailwind.

## Change text, links, images or videos

Every word on the site is in `lib/content.js`, in the same order as the page: `site` (name, tagline, subtitle, location, email, WhatsApp), `seo` (what Google and link previews show), `nav` and `headerButton` (the menu), `intro`, `showreel`, `servicesSection` and `services`, `approach`, `about`, `contact` and `socials`.

Change the words between the quotes and save. If a line has an apostrophe in it (I'm, I've), keep it inside double quotes: "I'm Ankit". Inside single quotes, an apostrophe ends the text early and the site won't build.

Put your files in `public/media/` and write their paths without a leading slash, for example `media/reel-1.mp4`.

- `hero.image`: your photo behind your name (shown in black and white). `hero.cutout`: the same photo with the background removed, so you stand in front of your name.
- `showreel`: the five boxes under the intro, left to right: Reel 1, Wide video 1, Square image, Wide video 2, Reel 2.
- `about.photo`: the picture next to the About text.

A box with an empty path stays off the live site. To see the empty boxes while you prepare content, set `showEmptySlots` to `true` at the top of `lib/content.js`, and back to `false` before you upload. Videos play muted on a loop while they're on screen. For the web, keep each video under about 10 MB (MP4, H.264). I can compress them for you.

## Run it on your Mac

1. Install Node.js (LTS) from nodejs.org if you don't have it.
2. Open this folder in VS Code, then Terminal → New Terminal.
3. `npm install` (first time only).
4. `npm run dev` and open http://localhost:3000.

## Build and upload

The site is hosted on GitHub Pages from the `ank1tverse` repository.

1. `npm run build` creates the `out` folder.
2. On github.com, open the `ank1tverse` repository and choose Add file → Upload files. Drag in everything inside `out`, including the `_next` folder and the hidden `.nojekyll` file (in Finder, press Cmd + Shift + . to show hidden files). Without `.nojekyll`, GitHub skips the `_next` folder and the site loads without its styles and motion.
3. Commit. GitHub Pages republishes in a minute or two.

The address is set in two places: `seo.url` in `lib/content.js` and the `CNAME` file in `public/`. If the domain ever changes, change both.

On an Apache host such as Hostinger web hosting, upload the same files to `public_html` instead. The `.htaccess` files handle caching there and do nothing on GitHub Pages.

`npm run build:preview` makes a second copy in `preview-dist` with relative paths, used only for preview links.

## Where things are

- `components/`: one file per section (Header, Hero, Intro, Services, Approach, About, Contact), plus the AD logo, the live clock, the media boxes and the WhatsApp goo effect.
- `components/reactbits/`: the React Bits library (about 40 components). Only the ones imported end up on the site.
- `app/globals.css`: colours, type and layout.

React Bits is MIT + Commons Clause licensed: free to use in this site, not to resell as components. See `components/reactbits/LICENSE.md`.
