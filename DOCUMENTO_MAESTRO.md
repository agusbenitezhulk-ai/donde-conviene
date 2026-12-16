# Documento maestro

[Volver al inicio](README.md)

## Visión — PROPUESTO
Que cualquier persona pueda saber, mientras compra, cuánto lleva gastado y dónde le conviene comprar.

## Problema — PROPUESTO (redacción a validar)
- El total de la compra suele conocerse recién en la caja.
- Comparar precios entre comercios exige tiempo.
- La información de precios cambia seguido y está dispersa.

## Propuesta de valor — CONFIRMADO en sus componentes
- Identificar productos con una foto o el código de barras.
- Ver el total del carrito antes de pagar.
- Buscar y comparar precios.
- Cada aporte de un usuario beneficia al resto de la comunidad.

## Usuarios
| Tipo | Rol | Estado |
|---|---|---|
| Comprador | Escanea, arma el carrito, compara y aporta precios | CONFIRMADO |
| Comercio | Se registra, requiere aprobación y contrata servicios | CONFIRMADO |
| Representante | Vendedor propio o independiente; capta comercios | CONFIRMADO |
| Administrador | Aprueba y controla | PROPUESTO |

## Funcionamiento principal
1. El usuario está en un supermercado o ferretería. (CONFIRMADO)
2. Fotografía o escanea un producto. (CONFIRMADO)
3. La aplicación lo identifica. (CONFIRMADO)
4. Obtiene el precio de la base de datos o el usuario lo ingresa. (PROPUESTO)
5. Lo suma al carrito y muestra el total acumulado. (CONFIRMADO)
6. Compara con precios de otros comercios. (CONFIRMADO)
7. El precio aportado queda disponible para la comunidad. (CONFIRMADO)

> Un código de barras identifica un producto, pero no contiene necesariamente su precio. Los precios deben venir de comercios, bases de datos, integraciones o aportes de usuarios.

## Decisiones estratégicas — CONFIRMADO
- Lanzamiento inicial orientado a Latinoamérica.
- Acceso abierto para todos los usuarios.
- Base de precios alimentada por la comunidad.
- Modelo comercial mixto con control (ver [modelo comercial](MODELO_COMERCIAL.md)).

## Riesgos a considerar — PROPUESTO
- **Pocos datos al inicio:** sin precios cargados, comparar aporta poco. El carrito debe servir aun sin comparación.
- **Precios viejos o falsos:** mostrar fecha, comercio y origen de cada precio.
- **Diferencia con la caja:** promociones, descuentos por medio de pago y productos por peso pueden cambiar el total; presentarlo como estimado.
- **Neutralidad:** la publicidad no debería alterar el orden de la comparación sin estar señalada.
