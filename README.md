# Haileyesus Eyasu — Portfolio
React + TypeScript + Vite, Tailwind CSS v4, Three.js, Framer Motion.

    npm install
    npm run dev      # local dev server
    npm run build    # production build in dist/ (deploy to Vercel as-is)

Edit contact details, your photo, projects and stack in `src/data.ts`.

## Add a new project
1. Optional: drop the poster in `public/images/` (without one, a placeholder poster is generated).
2. Open `src/data.ts`, copy the template comment above `PROJECTS`, paste it into the list and fill it in. Set `category` to `"website"` or `"app"`: websites show under the Websites button (the default) and apps under Applications. Links are optional and you can add several (site, GitHub, APK).
3. Optional: add `hero` (a small WebP) and `heroRatio` to put the project in the 3D hero. The first three projects with a `hero` image fill it; a project without `hero` never appears there.
4. `npm run build`, deploy. The project grid, the hero and the chat assistant all update from that list.

Other things you edit in `src/data.ts`: `PROFILE` (name, photo, hero bio), `ABOUT` (About section), `JOURNEY` (career journey), `STACK`, `CONTACT`. The resume is `public/resume.pdf`.

Your photo is `public/images/haile.jpg`; replace the file to change it.

The chat widget answers from `getReply` in `src/components/Chat.tsx`; replace it with a call to your own API to make it live.
