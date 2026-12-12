# Proyecto GIAM

Portal web para GIAM Bar y Restaurante, desarrollado con React, TypeScript, Vite y estilos LESS.

## Menú y reservaciones

- **Menú ilustrativo:** presenta categorías y productos conocidos de GIAM con fotografías del restaurante. No muestra precios; consulta disponibilidad y precios directamente con el local.
- **Reservaciones:** solicita los datos de contacto, fecha, hora y cantidad de personas, y prepara un mensaje para coordinar por WhatsApp. La reserva queda pendiente hasta que GIAM confirme disponibilidad.

## Desarrollo local

```sh
npm ci
npm run dev
```

Para compilar el sitio:

```sh
npm run build
```

## GitHub Pages

El flujo [Publicar sitio en GitHub Pages](.github/workflows/deploy-pages.yml) compila el proyecto y publica `main` en GitHub Pages. En la configuración del repositorio, selecciona **Settings → Pages → Build and deployment → GitHub Actions**. Las rutas usan `HashRouter` para funcionar al recargar páginas en GitHub Pages.
