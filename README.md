# ¿Dónde Conviene?

Aplicación para identificar productos mientras se compra, comparar precios y saber cuánto se lleva gastado antes de llegar a la caja, con una base de precios alimentada por la comunidad. Lanzamiento inicial orientado a Latinoamérica.

**Estado (16/12/2026):** etapa de definición y documentación. No hay código implementado en este repositorio.

## Documentación

| Documento | Contenido |
|---|---|
| [Documento maestro](DOCUMENTO_MAESTRO.md) | Visión, problema, propuesta de valor, usuarios y funcionamiento |
| [Funcionalidades](FUNCIONALIDADES.md) | Detalle de cada funcionalidad |
| [Modelo comercial](MODELO_COMERCIAL.md) | Monetización, comercios, representantes y comisiones |
| [Hoja de ruta](HOJA_DE_RUTA.md) | Etapas, MVP, pruebas y expansión |
| [Arquitectura técnica](ARQUITECTURA_TECNICA.md) | Arquitectura, datos, IA y seguridad recomendadas |
| [Decisiones y pendientes](DECISIONES_Y_PENDIENTES.md) | Registro de decisiones, propuestas y pendientes |

## Cómo leer los estados

- **CONFIRMADO:** decidido por el responsable del proyecto.
- **PROPUESTO:** recomendación todavía no aprobada.
- **PENDIENTE DE DEFINICIÓN:** falta decidirlo.
- **IMPLEMENTADO:** existe y hay evidencia. Hoy nada está en este estado.

## CONTEXTO PARA CONTINUAR

**Qué es.** ¿Dónde Conviene? es una aplicación en la que el usuario fotografía o escanea productos en un supermercado o ferretería, los suma a una calculadora de carrito y compara precios. La comunidad aporta precios que benefician a todos.

**Qué problema resuelve.** No saber cuánto se lleva gastado hasta llegar a la caja ni dónde conviene comprar cada producto.

**Funcionalidades definidas.** Reconocimiento por foto con IA, lectura de códigos de barras, búsqueda y comparación de precios, calculadora de carrito, aportes comunitarios. El detalle y su estado está en [FUNCIONALIDADES.md](FUNCIONALIDADES.md).

**Modelo comercial elegido.** Mixto y con control: publicidad y monetización comercial; comercios con registro abierto y aprobación; autogestión más venta directa; vendedores propios y representantes independientes; comisiones recurrentes mientras el comercio siga activo, con porcentajes según producto y servicio y liquidación mensual. Sin porcentajes ni importes definidos.

**Decisiones pendientes.** Principales: país y rubro inicial, plataforma, método de registro, validación de precios, qué se cobra a los comercios y porcentajes de comisión. Lista completa en [DECISIONES_Y_PENDIENTES.md](DECISIONES_Y_PENDIENTES.md).

**Próximo paso (PROPUESTO).** Definir país, rubro y plataforma del MVP; después, construir un prototipo del recorrido principal: escanear un código de barras, ingresar o confirmar el precio y ver el total del carrito.

**Reglas para quien continúe (persona o IA).**
1. No tratar propuestas como decisiones aprobadas.
2. No fijar precios, porcentajes ni presupuestos sin autorización.
3. No marcar nada como IMPLEMENTADO sin evidencia.
4. Mantener la documentación en español.
5. No mezclar este proyecto con otros repositorios.
