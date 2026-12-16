# Arquitectura técnica

[Volver al inicio](README.md)

## IMPLEMENTADO
Nada. Este repositorio contiene solo documentación.

Todo lo que sigue es **PROPUESTO** y ninguna tecnología está aprobada.

## Arquitectura recomendada
| Capa | Recomendación |
|---|---|
| Cliente | Aplicación web instalable (PWA) con React y TypeScript; evaluar app nativa si la cámara no rinde |
| Backend | Supabase (PostgreSQL, autenticación, almacenamiento, funciones) |
| IA | Modelo de visión llamado solo desde el servidor |
| Códigos de barras | Lectura en el dispositivo con una biblioteca como ZXing |
| Panel | Aplicación web con acceso por roles |

## Modelo de datos inicial
- **usuarios** y roles.
- **productos:** código de barras (opcional), nombre, marca, presentación, unidad.
- **comercios** y **sucursales:** estado de aprobación y ubicación.
- **precios:** producto, sucursal, importe, moneda, fecha, origen y autor.
- **carritos** e **ítems:** cantidad y precio usado al momento de la compra.
- **verificaciones** y **reportes** de precios.
- **representantes**, **contratos**, **pagos**, **comisiones** y **liquidaciones**.
- **auditoría**.

Guardar importes como decimales, nunca como coma flotante, y conservar el historial de precios.

## Integraciones a evaluar
- Catálogos abiertos de productos (por ejemplo Open Food Facts), revisando su licencia y cobertura.
- Listas de precios o APIs de comercios.
- Mapas y geolocalización.
- Pasarela de pagos y red de publicidad.

## IA
- El usuario confirma cada reconocimiento.
- Probar primero el código de barras y usar IA cuando no alcance, para controlar costos.
- Medir aciertos antes de automatizar.

## Seguridad
- Permisos a nivel de fila en la base de datos.
- Claves privadas solo en el servidor.
- Límites de solicitudes y validación de archivos.
- Recolectar la mínima información personal; evitar rostros y tickets con datos sensibles.
- Revisar la normativa de protección de datos de cada país.

## Escalabilidad
Índices por código de barras, producto y sucursal; caché de consultas frecuentes; procesamiento de imágenes en segundo plano; separación de datos por país.
