# Sophia Castro — Personal Website

My personal website, built for the TECH1101 (Web and Internet Fundamentals) final project at Bow Valley College.

**Live site:** https://phiaphie.github.io/Personal-Website/

## Pages

| Page | Category | File |
| --- | --- | --- |
| Home | Landing page + contact form | `index.html` |
| Resume | Resume Page | `resume.html` |
| HTML Cheat Sheet | HTML Cheat Sheet (22 entries) | `html-cheatsheet.html` |
| CSS Cheat Sheet | CSS Cheat Sheet (19 entries) | `css-cheatsheet.html` |
| JavaScript Cheat Sheet | JavaScript Cheat Sheet (22 entries) | `js-cheatsheet.html` |
| Reading | Hobby Page | `reading.html` |

## Features

- "My Diary" pastel scrapbook design with sticker-style outlines and floating decorations
- Same navigation bar on every page, with a ☰ menu on small screens
- Responsive layout for phone, tablet and laptop (CSS Grid, Flexbox, media queries)
- Light/dark mode button, saved in `localStorage`
- Search box and Copy buttons on every cheat sheet
- Run buttons with live examples on the JavaScript cheat sheet
- Skill bars and an experience filter on the resume
- Print button that turns the resume into a formal black-and-white resume
- Contact form with JavaScript validation and a character counter
- Bookshelf of 34 books that scrolls sideways, flips on click and filters by genre

## Folder structure

```
Personal-Website/
├── index.html
├── resume.html
├── html-cheatsheet.html
├── css-cheatsheet.html
├── js-cheatsheet.html
├── reading.html
├── css/
│   ├── style.css       (shared styles for every page, dark mode, print resume)
│   └── reading.css     (bookshelf, flip and book spine styles)
├── js/
│   ├── main.js         (every page: dark mode, ☰ menu, back-to-top)
│   ├── contact.js      (home: changing word, character counter, form check)
│   ├── resume.js       (resume: skill bars, filter, print)
│   ├── cheatsheet.js   (cheat sheets: search, copy buttons)
│   ├── js-demos.js     (JavaScript cheat sheet: Run buttons)
│   └── reading.js      (reading: arrows, flip, genre filter, covers)
└── images/
    ├── avatar.svg
    ├── favicon.svg
    └── books/          (book covers)
```

## Run locally

Open `index.html` in a browser, or use the VS Code **Live Server** extension.

## References

- [MDN Web Docs](https://developer.mozilla.org/)
- [W3Schools](https://www.w3schools.com/)
- Fonts from [Google Fonts](https://fonts.google.com/) (Fredoka, Gaegu, Quicksand, JetBrains Mono)
- Book cover images belong to their authors and publishers. Covers found on Pinterest.
