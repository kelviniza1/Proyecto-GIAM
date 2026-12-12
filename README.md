# Proyecto GIAM

Portal web para GIAM Bar y Restaurante, desarrollado con React, TypeScript, Vite y estilos LESS.

## Pantallas de donación

- **Donaciones:** explica las aportaciones voluntarias para apoyar a GIAM.
- **Formulario de donación:** valida los datos de contacto, el monto en lempiras y el método preferido; prepara una solicitud para confirmar por WhatsApp. El sitio no procesa pagos en línea.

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
