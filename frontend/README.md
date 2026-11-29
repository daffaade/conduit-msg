# React + Vite

## Deploying on Vercel

This repository deploys the React frontend and Laravel API as Vercel Container Runtime services.
Set the Vercel project's **Root Directory** to the repository root; the root `vercel.json` routes
`/api/*` to Laravel and all other paths to the frontend.

The frontend container builds with `VITE_API_BASE_URL=/api`, so both services use the same origin.
Set the Laravel `APP_KEY` and Supabase PostgreSQL connection variables in the Vercel project's
Environment Variables. The Container Runtime and Services features are currently in Beta and have
Hobby usage limits.

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
