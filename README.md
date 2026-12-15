# qc-automation-candelaria

Suite de pruebas E2E con Playwright y TypeScript. El TP final se centra en **SauceDemo** (https://www.saucedemo.com).

## Requisitos

- Node.js (versión LTS)
- Instalar dependencias y el navegador:

```bash
npm install
npx playwright install chromium
```

## Cómo ejecutar las pruebas de SauceDemo

```bash
npm run test:saucedemo
```

Ejecuta todas las pruebas con la etiqueta `@saucedemo` (login, inventario, carrito, checkout y redes sociales).

Otros comandos útiles:

```bash
npx playwright test --grep @checkout   # solo carrito y checkout
npx playwright test --grep @social     # solo enlaces de redes sociales
npm run test:ui:saucedemo              # modo visual (UI) de Playwright
```

## Cómo revisar el reporte

- **En local:** después de ejecutar las pruebas, abrir el reporte HTML con:

  ```bash
  npx playwright show-report
  ```

- **En GitHub Actions:** cada Pull Request a `develop` o `main` ejecuta las pruebas de `tests/saucedemo` (workflow `.github/workflows/playwright.yml`). En la ejecución, ir a la sección **Artifacts**, descargar `playwright-report`, descomprimirlo y abrir `index.html`. El reporte se publica aunque alguna prueba falle.

## Estructura principal

| Carpeta | Contenido |
|---|---|
| `tests/saucedemo/` | Specs de SauceDemo |
| `pages/saucedemo/` | Page Objects (login, inventario, carrito, checkout, header, footer) |
| `data/saucedemo-checkout-scenarios.json` | Escenarios de compra (productos, cliente e importes esperados) |
| `utils/saucedemo/` | Providers que leen y validan los JSON |
| `tests/fixtures/saucedemo.fixture.ts` | Fixtures de login reutilizables |

## Agregar un escenario de compra

Agregar un objeto nuevo a `data/saucedemo-checkout-scenarios.json` con el mismo formato que los existentes (al menos dos productos). El test de checkout lo ejecuta automáticamente, sin modificar el código. Comprobar los importes en la aplicación antes de guardarlos.

## Nota de repetibilidad

- Los escenarios de compra tienen datos fijos y se ejecutan en el orden del JSON; no hay selección aleatoria de productos.
- Cada prueba inicia sesión de nuevo y no depende de otras pruebas.
- Los enlaces de X, Facebook y LinkedIn se validan por su `href` y por la apertura de una pestaña nueva. La navegación externa se intercepta y responde con una página simulada, así la prueba no depende de la disponibilidad ni del contenido de esos sitios.
- Las pruebas usan esperas por condiciones visibles de la interfaz, no esperas fijas.
- No se guardan contraseñas, tokens ni secretos en el repositorio. Las credenciales de SauceDemo son las públicas de prueba del sitio.