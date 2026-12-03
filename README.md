# Sistema de Registro y Liquidación de Pedidos

Aplicación web desarrollada para el proyecto **Leyendas del Código** (SENA · ADSO · CTMA). Permite registrar productos de un catálogo, calcular subtotales en tiempo real, aplicar descuentos automáticos y liquidar el total de un pedido.

## Funcionalidades

- **Catálogo de productos:** Selección entre 5 productos con actualización automática del precio unitario y vista previa del subtotal.
- **Validación de entradas:** Verifica que se elija un producto y que la cantidad sea un número entero mayor a cero.
- **Detalle del pedido:** Tabla dinámica con los productos agregados y opción de eliminar registros mediante un modal de confirmación.
- **Liquidación y descuentos:** Calcula el total de unidades, subtotal acumulado, descuento y total a pagar:
  - **5% de descuento** en compras desde $50.000.
  - **10% de descuento** en compras desde $100.000.
- **Reinicio rápido:** Botón para limpiar el pedido actual y empezar uno nuevo.

## Tecnologías

- HTML5
- CSS3 (Grid, Flexbox, variables CSS y diseño responsive)
- JavaScript (manipulación del DOM y eventos)

## Estructura del proyecto

├── index.html
├── css/
│   └── style.css
└── js/
    └── app.js


## Integrantes:
- Alejandro Estiven Peñata Correa
- Juan David Liñan Arriola
- Santiago Zarate Ortiz
