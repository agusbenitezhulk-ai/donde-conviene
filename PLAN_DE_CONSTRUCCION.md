# Plan de construcción — ¿Dónde Conviene?

[Volver al inicio](README.md)

**Objetivo:** construir una primera versión útil y ampliable. Este plan no declara funciones como implementadas sin pruebas en el proyecto real.

## Etapa 1 — Experiencia de compra
- Inicio, búsqueda y catálogo.
- Escaneo de códigos de barras.
- Identificación por foto con confirmación del usuario.
- Carrito con cantidades, edición y total acumulado.
- Persistencia del carrito.

## Etapa 2 — Precios comunitarios
- Aportes con producto, comercio, precio y fecha.
- Comparación y orden por conveniencia.
- Vigencia, detección de duplicados y valores atípicos.
- Reportes, moderación y reputación de colaboradores.

## Etapa 3 — IA y datos
- Servicio seguro de reconocimiento de imágenes.
- Catálogo de productos y normalización de códigos.
- Backend compartido, base de datos y API.
- Autenticación y sincronización entre dispositivos.

## Etapa 4 — Comercios y negocio
- Alta y aprobación de comercios.
- Panel de autogestión y herramientas de venta directa.
- Publicidad identificada y separada de resultados orgánicos.
- Representantes, atribución de comercios y comisiones recurrentes.
- Liquidaciones mensuales y auditoría.

## Etapa 5 — Lanzamiento
- Pruebas móviles, accesibilidad, seguridad y rendimiento.
- Piloto en zona argentina a definir.
- Monitoreo, soporte, privacidad y términos legales.
- Publicación y medición de calidad de precios.

## Decisiones pendientes
Plataforma definitiva, registro, zona piloto, vigencia y validación de precios, backend, proveedor y presupuesto de IA, reglas comerciales y precios de servicios.

## Estado
La interfaz inicial de trabajo se encuentra en `src/`. El lector de códigos usa cámara del navegador y el carrito y aportes de demostración se guardan localmente. La identificación IA real, el catálogo compartido, los precios reales, backend, cuentas, moderación, comercios y pagos todavía no están implementados.
