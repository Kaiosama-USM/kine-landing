# Landing de Kiñe

Landing page de **Kiñe by Coworkers.cl**. Astro (páginas estáticas) y Tailwind CSS 4, sobre Docker.

## Desarrollo

```bash
docker compose up -d --build
```

Queda en <http://localhost:4323> con recarga en caliente.

Al cambiar dependencias hay que renovar el volumen de `node_modules`:

```bash
docker compose down -v
docker compose up -d --build
```

Antes de dar un cambio por terminado:

```bash
docker compose exec web npm run check
docker compose exec web npm run build
```

## Formulario de demo

`/contacto` envía a `src/pages/api/contacto.ts`, que firma los datos y los entrega a la API de Correo
de Coworkers.cl; llegan a `hola@coworkers.cl`. Antes de usarlo, copia `.env.example` a `.env` y completa
las variables. Sin ellas el formulario pide escribir al correo.

## Estructura

| Carpeta | Contenido |
|---|---|
| `src/pages` | Rutas. Solo componen el layout y las secciones. |
| `src/layouts` | Documento HTML común. |
| `src/components/secciones` | Un archivo por sección de la landing. |
| `src/components/formularios` | Formularios completos. El de la demo vive en `/contacto`. |
| `src/components/ui` | Piezas reutilizables (botón, tarjeta, rejilla, pestañas...). |
| `src/components/portada` | La pantalla de presentación y el mosaico de pantallas. |
| `src/components/layout`, `marca` | Cabecera, pie y logotipo. |
| `src/data` | Textos y listas, con sus tipos. |
| `src/content/legal` | Documentos legales en Markdown. Se generan desde el expediente: no se editan a mano. |
| `src/scripts` | Comportamiento en el navegador, en TypeScript. |
| `src/styles` | Tokens de color y estilos base. |

## Convenciones

- **Reutilizar antes de crear.** Revisa `components/ui`; si algo se repite, extráelo ahí.
- **Contenido fuera del marcado.** Las listas y los textos repetidos van en `src/data`.
- **Estilos con Tailwind.** Los colores salen de los tokens de `styles/tokens.css`
  (`bg-superficie`, `text-tenue`, `border-linea`). No se escriben colores sueltos en componentes,
  salvo blanco.
- **Props tipadas** en cada componente y variantes cerradas en vez de clases sueltas desde fuera.
- **Scripts por atributo `data-*`**, preparados para más de una instancia en la página.
- **Importaciones con el alias `@/`**.
- **Accesibilidad:** HTML semántico, uso con teclado, foco visible y `prefers-reduced-motion`.
- Cada cambio visual se revisa en escritorio, móvil y tema oscuro.

## Documentos legales

`/legal/terminos`, `/legal/privacidad` y `/legal/propiedad-intelectual` salen de `src/content/legal`.
Mientras `vigente` sea `false`, la página avisa que el texto todavía no rige y no se indexa.

## Capturas

Las imágenes de `public/img/capturas/` son pantallas reales del frontend de Kiñe en modo claro,
sacadas contra su API falsa (datos de ejemplo). Cada pantalla tiene versión de escritorio (16:9)
y de teléfono (9:16, en `movil/`). La lista y sus textos alternativos están en `src/data/capturas.ts`.

## Producción

```bash
docker compose -f docker-compose.prod.yml up -d --build
```

Node sirve el sitio en <http://localhost:8080>. La compresión y el TLS quedan a cargo del proxy.

## Licencia

[MIT](LICENSE) para el código. La marca Kiñe, la marca Coworkers.cl
y las capturas de `public/img/capturas/` no se licencian bajo MIT: todos sus derechos quedan reservados.
