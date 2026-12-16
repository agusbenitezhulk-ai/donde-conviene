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
- Fecha real de observación en los aportes manuales y desde tickets.
- Migración `price_quality.sql`: bloquea duplicados exactos pendientes o aprobados para el mismo producto, comercio normalizado, moneda, día local argentino y precio; no bloquea nuevos aportes si el anterior fue rechazado.
- Señales en la comparación para precios con más de 7 días, posibles duplicados históricos y variaciones mayores al doble o menores a la mitad de la mediana reciente. Las señales son advertencias, no rechazos automáticos.
- Foto de producto con validación JPG/PNG/WebP y tamaño máximo de 8 MB, vista previa, identificación con Gemini a través de una Supabase Edge Function y revisión/edición humana de los campos sugeridos. La foto solo se envía a Gemini al tocar Identificar con IA; no se guarda en Storage ni se adjunta al catálogo.
- La Edge Function valida sesión Supabase, mantiene la clave Gemini en secretos del servidor y limita a 10 análisis combinados por usuario/hora.
- Lectura de tickets con IA: extracción de comercio, fecha, líneas, cantidades y precios; exclusión explícita de datos personales, revisión humana, vínculo obligatorio con productos aprobados y envío como precios pendientes de moderación. La primera versión solo acepta aportes en ARS y no almacena las fotos.
- La activación de ambos flujos requiere `ai_photo_setup.sql` y `receipt_setup.sql`, habilitar Anonymous Sign-Ins, guardar `GEMINI_API_KEY` y desplegar las funciones `identify-product` e `identify-ticket`.
- Panel privado de moderación de precios, productos y comercios con Supabase Auth, control de administradores mediante `dc_admins` y acciones de aprobar/rechazar. Requiere ejecutar la migración y registrar el primer administrador.
- Build automatizado con GitHub Actions.
- Comparación geográfica opcional de sucursales: `supabase/store_geolocation.sql` agrega latitud/longitud nullable a `dc_stores`; no inventa coordenadas ni modifica Barberías. Al proponer un comercio, el usuario físicamente presente puede capturar la ubicación de la sucursal, que queda pendiente de moderación. En la ficha de producto se puede activar voluntariamente la ubicación del dispositivo para ordenar sucursales por cercanía y mostrar kilómetros en línea recta. Sin ubicación del usuario se mantiene la comparación por precio. No se calculan rutas ni costos de traslado.


## No confundir con terminado
- Los flujos de identificación de producto y lectura de tickets están preparados en el código, pero todavía no están activos en Supabase hasta completar los pasos de `supabase/ACTIVAR_IDENTIFICACION_IA.md`.
- Las migraciones `supabase/price_quality.sql` y `supabase/store_geolocation.sql` también deben ejecutarse manualmente después de `schema.sql`; no se han aplicado en la base remota.
- El script `supabase/seed_catalog_ar.sql` prepara 24 productos aprobados, sin precios ni comercios ficticios; debe ejecutarse manualmente después del esquema.
- El panel administrativo está en el código, pero requiere ejecutar `supabase/admin_moderation.sql`, crear el usuario y registrar su UUID en `dc_admins` antes de poder usarlo.
- El SQL de `supabase/schema.sql` aún debe ejecutarse manualmente en el proyecto compartido `turnos-barberias`; el código compilado no significa que la base remota ya esté preparada.
- Falta probar el flujo completo con cámara, dispositivos reales, permisos RLS y datos remotos. La comparación geográfica requiere sucursales con coordenadas reales aprobadas; todavía no se cargaron ubicaciones.

## Criterio de avance
El bloque calculadora/carrito se considera funcional a nivel de prototipo y representa aproximadamente el primer 30% del alcance del MVP. El producto todavía no está listo para lanzamiento público hasta completar backend remoto, catálogo, pruebas y seguridad.
