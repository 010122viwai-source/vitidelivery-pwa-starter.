# Viti Delivery – PWA Starter

Prototipo **estático** listo para publicar como **PWA** y subir a **Vercel**.

## Ver en tu MacBook (local)
### Opción A – Python (ya viene en macOS)
```bash
cd vitidelivery-pwa-starter
python3 -m http.server 5173
```
Abre: http://localhost:5173

### Opción B – Vercel CLI (Node)
```bash
npm i -g vercel
cd vitidelivery-pwa-starter
vercel dev
```
Abre la URL que imprima (suele ser http://localhost:3000).

> Los *service workers* solo funcionan en `https` o `http://localhost`.

## Publicar en Vercel (GUI)
1. Sube esta carpeta a un repo (GitHub).
2. Entra a https://vercel.com → **New Project** → **Import** tu repo.
3. Nombre: `vitidelivery` → dominio: `https://vitidelivery.vercel.app`.
4. Deploy y listo.

## Variables de la app (se guardan en tu navegador)
- `GOOGLE_API_KEY`
- `MAPBOX_TOKEN`
- `STRIPE_PUBLISHABLE_KEY`
- `BACKEND_BASE_URL`
- `IMPACT_PARTNER_ID`

## Pagos
- **Test**: botón “Pagar ahora (test)” solo marca el estado como pagado.
- **Real**: necesita un backend con `POST /create-checkout-session` que devuelva `{ url }`.
