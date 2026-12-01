# Haileyesus Eyasu — Portfolio
React + TypeScript + Vite, Tailwind CSS v4, Three.js, Framer Motion.

    npm install
    npm run dev      # local dev server
    npm run build    # production build in dist/ (deploy to Vercel as-is)

Edit contact details, your photo, projects and stack in `src/data.ts`.

## Add a new app
1. Optional: drop the poster in `public/images/` (without one, a placeholder poster is generated).
2. Open `src/data.ts`, copy the template comment above `PROJECTS`, paste it at the top of the list and fill it in. Links are optional and you can add several (site, GitHub, APK).
3. `npm run build`, deploy. The project grid, the 3D hero and the chat assistant all update from that list.

Your photo is `public/images/haile.jpg`; replace the file to change it.
 The chat widget answers from `getReply` in `src/components/Chat.tsx`; replace it with a call to your own API to make it live.
