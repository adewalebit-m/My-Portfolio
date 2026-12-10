# Engineering Portfolio

A simple, responsive Next.js portfolio starter with a clean, professional design.

## 1. Run it on your computer

Install Node.js (LTS) from https://nodejs.org, then open this folder in VS Code.

Open the VS Code terminal and run:

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

## 2. Add your own images

Open `public/images/`. The SVG files are temporary placeholders.

To replace one:
- Add your real image to `public/images/`.
- Either give it the same filename as the placeholder, or change the matching `image` path in `app/page.tsx`.
- Recommended formats: `.webp`, `.jpg` or `.png`.
- Use clear, high-resolution images. Avoid screenshots with unnecessary desktop clutter.

Project image paths are near the top of `app/page.tsx`, inside the `projects` array.

## 3. Personalise the content

Open `app/page.tsx` and update:
- The introduction and About section.
- Project descriptions and tools.
- GDG, VROX and SWEP dates/responsibilities.
- Certifications.
- Email, LinkedIn and GitHub links.

Only claim skills, results and responsibilities that accurately reflect your experience.

## 4. Add your CV

Place your PDF in the `public` folder and name it:

`Adewale-Ebitigha-CV.pdf`

The download link is already set up in the Contact section.

## 5. Publish with Vercel

1. Create a GitHub repository and push this project to it.
2. Sign in at https://vercel.com using GitHub.
3. Select **Add New → Project** and import your repository.
4. Click **Deploy**.
5. In Vercel project settings, change the project name to an available name you want, such as `adewale-ebitigha`.

Vercel will provide a `*.vercel.app` address.

## Notes

- This is a starter version; it does not include a CMS or contact form backend.
- The contact button opens the visitor's email application.
- The site is responsive for desktop and mobile.
