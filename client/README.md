# React + Vite

This is a simple flashcard app client built with Vite + React.

Deployment notes (Vercel):
- Set `VITE_API_URL` in Vercel project Environment Variables to your server base URL (e.g. `https://your-server.vercel.app`).
- The app reads `import.meta.env.VITE_API_URL` and sends requests to `${VITE_API_URL}/generate`.
- For local development, you can create a `.env` file with `VITE_API_URL=http://localhost:5000`.

Quick start:
- Install: `npm install`
- Dev: `npm run dev`
- Build: `npm run build`

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
