# Sophia Castro — Personal Website

My personal portfolio website, built for the TECH1101 (Web and Internet Fundamentals) final project at Bow Valley College.

**Live site:** https://phiaphie.github.io/sophia-portfolio/

## Pages

| Page | Category | File |
| --- | --- | --- |
| Home | Landing page + contact form | `index.html` |
| Resume | 4. Resume Page | `resume.html` |
| HTML Cheat Sheet | 1. HTML Cheat Sheet | `html-cheatsheet.html` |
| CSS Cheat Sheet | 2. CSS Cheat Sheet | `css-cheatsheet.html` |
| JavaScript Cheat Sheet | 3. JavaScript Cheat Sheet | `js-cheatsheet.html` |

## Features

- Same navigation bar on every page, with a hamburger menu on small screens
- Responsive layout for mobile, tablet and laptop (CSS Grid, Flexbox, media queries)
- Light/dark theme toggle, saved in `localStorage`
- Live search filter and copy-to-clipboard buttons on every cheat sheet
- Runnable examples on the JavaScript cheat sheet
- Animated skill bars, experience filter and expandable details on the resume
- Contact form with JavaScript validation

## Folder structure

```
sophia-portfolio/
├── index.html
├── resume.html
├── html-cheatsheet.html
├── css-cheatsheet.html
├── js-cheatsheet.html
├── css/
│   └── style.css
├── js/
│   ├── main.js        (shared: nav, theme, cheat sheet search, copy buttons)
│   ├── contact.js     (home page form validation)
│   ├── resume.js      (skill bars, filter, details)
│   └── js-demos.js    (runnable JavaScript examples)
└── images/
    ├── avatar.svg
    └── favicon.svg
```

## Run locally

Open `index.html` in a browser, or use the VS Code **Live Server** extension.

## References

- [MDN Web Docs](https://developer.mozilla.org/)
- [W3Schools](https://www.w3schools.com/)
- Fonts from [Google Fonts](https://fonts.google.com/) (Fredoka, Quicksand, JetBrains Mono)
