# Next.js site starter

The App Router uses TypeScript, Tailwind CSS, and a small GSAP ScrollTrigger example.

Use the Node.js version in `.nvmrc`, then start the development server.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. `npm run build` type-checks the project and exports the site to `out/`.

GitHub Actions builds pull requests to `main` and deploys pushes to `main` to GitHub Pages. It reads the Pages base path during the build so the exported assets work under the repository URL.
