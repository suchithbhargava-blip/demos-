# HR Dashboard (Demo)

A standalone React + TypeScript + Vite dashboard with sample data. This is a UI demo only; it does not include authentication, a backend, or a database.

## Requirements
- Node.js 20.19+ or 22.12+
- npm

## Run locally (Windows PowerShell)
```powershell
cd hr-dashboard
npm install
npm run dev
```
Open the URL printed by Vite (usually http://localhost:5173).

## Production build
```powershell
npm run build
```
The deployable static website is generated in `dist/`.

## Deploy with Nginx
1. Run `npm run build`.
2. Copy the contents of `dist/` to a dedicated web root, for example `/var/www/hr-dashboard`.
3. Configure an Nginx server block for the chosen subdomain with `root /var/www/hr-dashboard;` and `index index.html;`.
4. Use `try_files $uri $uri/ /index.html;`.
5. Configure DNS and HTTPS for the subdomain.

All displayed records and figures are fictional sample data.
