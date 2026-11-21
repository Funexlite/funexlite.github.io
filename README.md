# Portfolio
 
My personal portfolio site, built with React and Tailwind CSS. It shows the projects I've built, a bit about my background, and how to reach me.
 
Live site: https://funexlite.github.io
 
 
## What's in it
 
- A sticky navbar that highlights the section I'm on, with a menu for phones
- A hero section with a placeholder for my photo
- A projects grid, built from a data file
- An About section laid out as a grid of cards, with a timeline of how I got here
- A contact section with a one-click copy for my email
- Responsive layout, and animations that switch off for people who prefer reduced motion
- All the text and links live in data files, so I can update the site without touching the components which i am happy about

## Built with
 
- React (JavaScript, no TypeScript on this one as that would be a little tedious)
- Tailwind CSS v4
- Vite

## Run it locally
 
You need Node.js installed.

```bash
git clone https://github.com/Funexlite/Funexlite.github.io.git
cd Funexlite.github.io
npm install
npm run dev
```

## A few choices
 
- **Tailwind v4 config lives in CSS.** The colours and fonts are defined in an `@theme` block in `index.css`, so there's no `tailwind.config.js`.
- **The navbar tracks the current section** with an `IntersectionObserver`, so the right link is highlighted as I scroll.
- **No contact form yet.** A form needs a back end to receive messages, so for now it's a `mailto` link and a copy button. I'll add a form once I've built my own API.

## Next
 
- Add screenshots and live links for every project 
- Add a contact form once I have a back end running
- Add a short resume download