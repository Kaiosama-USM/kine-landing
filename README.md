# Landing de Kiñe

Landing page de **Kiñe by Coworkers.cl**. Astro (sitio estático) y Tailwind CSS 4, sobre Docker.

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

## Producción

```bash
docker compose -f docker-compose.prod.yml up -d --build
```

nginx sirve el sitio en <http://localhost:8080>.

## Licencia

[MIT](LICENSE)
