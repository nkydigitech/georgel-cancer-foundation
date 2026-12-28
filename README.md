# GEORGEL Cancer Foundation

[Visit the foundation’s website](https://www.georgelcancerfoundation.org/)

If you missed one of the foundation’s outreach programmes, you can browse the gallery, read about the visit and find out how to get involved.

I built and maintain this website for GEORGEL Cancer Foundation. I used HTML, CSS and JavaScript for the layout, mobile menu, slideshow and photo gallery. Visitors can filter the gallery by activity and open individual photographs with their captions.

## Working on the site

The page, styles and scripts are in `index.html`. The photographs are in `img/` and the project root. Check paths before moving or renaming files. The gallery uses each photograph twice, once in the card and once in the enlarged view.

Run this command from the repository root and open [the local preview](http://127.0.0.1:8000/).

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

There is no build step. Google Fonts and Font Awesome load from external sites. The email link opens the visitor’s email application. The site does not store or send messages.

## Before publishing

- Preview changes on a separate branch. Check navigation on a phone and a desktop, including the About Us links.
- Try each gallery filter. Open the new photos, compare their captions and close the viewer with Escape.
- Check the contact links without sending a message. Verify any new external links with the foundation.
- Leave `CNAME` unchanged unless a domain change has been agreed. Confirm any changes to donation information, contact details, policy text or photo permissions with the foundation.
- After publishing, check the changed sections on the live domain.

Please ask the foundation before reusing any of its photographs or text.
