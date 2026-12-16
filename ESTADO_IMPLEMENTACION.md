# Estado de implementación

Actualizado: 16/12/2026. Este registro complementa el plan maestro y separa las decisiones de producto del estado real del código.

## Código de trabajo
El código activo está en el repositorio privado [D-nde-conviene-2](https://github.com/agusbenitezhulk-ai/D-nde-conviene-2), rama `main`.

## Implementado en el prototipo
- Interfaz web React + TypeScript + Vite.
- Búsqueda de productos por nombre, marca y código de barras.
- Escaneo de códigos con ZXing y entrada manual alternativa; si el código es desconocido, la propuesta de producto se abre con ese código precargado.
- Carrito con altas desde catálogo y alta manual de productos.
- Calculadora en tiempo real: precio unitario, cantidad decimal, subtotales y total estimado.
- Identificación de precios de hasta 7 días como recientes; los más antiguos se marcan desactualizados y no se precargan al carrito.
- Comparación normalizada por kilo/litro cuando la presentación lo permite y destaque del menor precio reciente.
- Estados de carga, error y reintento del catálogo compartido.
- Edición y eliminación de líneas, vaciado del carrito.
- Presupuesto opcional con saldo restante / exceso.
- Persistencia local del carrito y presupuesto en el dispositivo.
- Consulta de productos, comercios y precios aprobados desde tablas Supabase con prefijo `dc_`.
- Envío de aportes de precios, propuestas de productos y comercios a revisión.
- Build automatizado con GitHub Actions.

## No confundir con terminado
- La carga de una foto existe como selección de archivo, pero el reconocimiento con IA todavía no está implementado.
- No hay lectura automática de tickets.
- El script `supabase/seed_catalog_ar.sql` prepara 24 productos aprobados, sin precios ni comercios ficticios; debe ejecutarse manualmente después del esquema.
- La moderación se hace manualmente desde Supabase; todavía no hay panel administrativo.
- El SQL de `supabase/schema.sql` aún debe ejecutarse manualmente en el proyecto compartido `turnos-barberias`; el código compilado no significa que la base remota ya esté preparada.
- Falta probar el flujo completo con cámara, dispositivos reales, permisos RLS y datos remotos.

## Criterio de avance
El bloque calculadora/carrito se considera funcional a nivel de prototipo y representa aproximadamente el primer 30% del alcance del MVP. El producto todavía no está listo para lanzamiento público hasta completar backend remoto, catálogo, pruebas y seguridad.
