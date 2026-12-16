# Plan de construcción — ¿Dónde Conviene?

[Volver al inicio](README.md)

**Objetivo:** llegar cuanto antes a una primera versión pública útil, sin perder la visión completa del producto. Este plan ordena la construcción; no declara funciones implementadas ni aprueba decisiones técnicas pendientes.

## Principios

- Lanzamiento inicial: Argentina, supermercados.
- Mantener la experiencia simple: encontrar producto, confirmar precio, sumar al carrito y comparar.
- Los precios aportados por la comunidad deben incluir contexto y controles de calidad.
- Separar claramente publicidad y resultados orgánicos de comparación.
- Proteger datos personales, fotografías y credenciales; las claves de IA nunca deben quedar en el cliente.
- Diseñar desde el inicio para poder sumar ferreterías y otros países sin rehacer el núcleo.

## Orden recomendado de implementación

### Etapa 1 — Base funcional
1. Crear la aplicación y su estructura de navegación.
2. Diseñar inicio, búsqueda y ficha de producto.
3. Incorporar catálogo inicial y lectura de códigos de barras.
4. Permitir confirmar producto, precio, comercio y fecha.
5. Construir el carrito con cantidades, edición y total acumulado.
6. Guardar el carrito localmente para no perderlo al navegar o cerrar accidentalmente.

**Criterio de aceptación:** una persona puede identificar un producto, cargar su precio, sumarlo al carrito y ver el total actualizado.

### Etapa 2 — Precios comunitarios y comparación
1. Permitir aportes de precios por producto y comercio.
2. Mostrar fecha de actualización y procedencia del dato.
3. Comparar precios disponibles y ordenar por conveniencia.
4. Detectar duplicados, valores atípicos y aportes sospechosos.
5. Incorporar reportes y moderación administrativa.

**Criterio de aceptación:** una persona puede consultar precios comparables y entender cuándo y dónde se registraron.

### Etapa 3 — Fotografía e inteligencia artificial
1. Capturar o subir una fotografía del producto.
2. Obtener sugerencias de identificación mediante IA desde un servicio seguro.
3. Pedir confirmación antes de asociar la foto con un producto.
4. Ofrecer corrección manual si la identificación falla.
5. Medir errores, latencia y costo por reconocimiento.

**Criterio de aceptación:** la foto ayuda a encontrar el producto, pero nunca publica automáticamente un dato dudoso.

### Etapa 4 — Comercios y monetización
1. Registro de comercios con flujo de aprobación.
2. Panel de autogestión de catálogo, sucursales, precios y promociones.
3. Herramientas internas para venta directa y gestión de cuentas.
4. Espacios publicitarios identificados y separados de la comparación orgánica.
5. Gestión de planes, productos y servicios comerciales.
6. Registro de vendedores y representantes, aprobación y asignación de comercios.
7. Cálculo auditable de comisiones recurrentes y liquidación mensual.

**Criterio de aceptación:** cada operación comercial tiene trazabilidad, reglas visibles y aprobación según permisos.

### Etapa 5 — Preparación para lanzamiento
1. Pruebas en teléfonos Android de distintos tamaños y rendimiento.
2. Pruebas de conectividad lenta y recuperación ante errores.
3. Seguridad, privacidad, copias de respaldo y monitoreo.
4. Prueba piloto en la zona que se defina.
5. Corrección de errores y publicación.
6. Medición de uso, calidad de precios y costo operativo.

## Decisiones que bloquean o condicionan la implementación

- Plataforma inicial definitiva.
- Registro obligatorio u opcional.
- Zona del piloto.
- Reglas de vigencia y validación de precios.
- Proveedor y presupuesto de IA.
- Backend definitivo.
- Monetización desde el lanzamiento o en una etapa posterior.

## Regla de estado

Cada tarea debe registrarse como PENDIENTE, EN CURSO, BLOQUEADA o IMPLEMENTADA. Solo usar IMPLEMENTADA después de probarla en el proyecto real.
