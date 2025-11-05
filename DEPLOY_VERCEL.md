Quick Vercel deployment steps

1) Push to GitHub

```powershell
git add .
git commit -m "chore: prepare for vercel deployment"
git push origin main
```

2) On Vercel

- Go to https://vercel.com and sign in with GitHub.
- Click "New Project" → Import Git Repository → choose `suppachai0/nextjs-navbar`.
- Vercel will auto-detect Next.js. Leave defaults (Build: `npm run build`).
- Click Deploy.

3) Optional: Vercel CLI

```powershell
npm i -g vercel
vercel login
vercel --prod
```

Notes
- If you need environment variables, add them in the Vercel Dashboard → Settings → Environment Variables.
- A minimal `vercel.json` is included in the repo to explicitly use the `@vercel/next` builder.

If you'd like, I can push your changes to GitHub from here (I need permission to run git commands), then connect and deploy the project on Vercel and report the deployment URL.