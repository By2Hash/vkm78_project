# vkm78 — Catálogo mayorista (demo)

Demo web *mobile-first* de un catálogo mayorista de chombas y remeras. Está hecha con **HTML, CSS y JavaScript puros**, sin backend ni dependencias: los pedidos se arman en el navegador y se confirman por WhatsApp.

## Cómo verlo

- Opción simple: abrí `index.html` en el navegador.
- Opción recomendada (servidor local):

```bash
cd /home/baupe/Proyectos/VKM78
python3 -m http.server 8787
# Abrir http://localhost:8787
```

## Archivos

| Archivo | Para qué sirve |
| --- | --- |
| `index.html` | Estructura de la página, overlays de detalle/carrito/pedido y formulario. |
| `styles.css` | Diseño visual, texturas, animaciones y adaptación responsive. |
| `app.js` | Configuración, catálogo editable, filtros, carrito, validación y enlace de WhatsApp. |
| `img/` | Imágenes de producto generadas para la demo, en formato 4:5 (1000 × 1250 px). Ver `img/CREDITOS.txt`. |
| `fonts/` | Fuentes locales Playfair Display e Inter (WOFF2). |

## Cómo editar el catálogo

Todo el catálogo vive en el array `PRODUCTOS` al comienzo de `app.js`. Cada prenda tiene:

```js
{
  id: 'chomba-pique-negro',          // identificador único
  nombre: 'Chomba Piqué Negro',      // nombre visible
  categoria: 'chombas',              // 'chombas' o 'remeras'
  precio: 30900,                     // número entero, en pesos por unidad
  colores: [{ nombre: 'Negro', hex: '#171615' }, ...],
  talles: ['S', 'M', 'L', 'XL', 'XXL'],
  imagen: 'img/chomba-pique-negro.jpg',
  posicion: '50% 22%',               // encuadre de la foto en el detalle (opcional)
  descripcion: 'Texto breve para el detalle de la prenda.'
}
```

Para agregar una prenda, sumá un objeto nuevo al array y colocá su foto en `img/`. Los contadores de los filtros y el catálogo se actualizan solos.

## WhatsApp

El botón **Enviar pedido** abre:

```text
https://wa.me/5491163721579?text=<mensaje codificado con encodeURIComponent>
```

El mensaje incluye los datos del cliente, cada prenda con color/talle/cantidad/subtotal, la cantidad total de unidades, el total y la forma de envío. El número de destino se configura en `CONFIG.whatsapp` (en `app.js`).

- Número activo por defecto: `5491163721579`.
- Número de prueba indicado: `3515999008`. Está registrado como `CONFIG.whatsappPrueba`; para probar el envío con ese número, cambiá `CONFIG.whatsapp` por `5493515999008`.

## Notas del demo

- Los precios son de ejemplo y están expresados en pesos argentinos por unidad.
- El costo de envío no se calcula online: se muestra como **“a coordinar”** y se define por WhatsApp según la localidad.
- Si se elige **Retiro en showroom**, la dirección deja de ser obligatoria.
- El pedido no se guarda al recargar la página (no hay backend ni persistencia).
- Botón de envío: valida nombre, localidad, dirección (solo para envío a domicilio) y forma de envío antes de abrir WhatsApp.
- Las imágenes de producto son ilustrativas y fueron generadas con IA para esta demo (ver `img/CREDITOS.txt`); no son fotografías reales ni prendas producidas por vkm78.
- Las fuentes se alojan localmente para que el demo funcione sin conexión a Google Fonts.
