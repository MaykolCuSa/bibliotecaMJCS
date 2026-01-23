# Introducción al sistema de venta en Java y MySQL

Este documento presenta las funcionalidades principales de un sistema de ventas desarrollado con Java y MySQL. El sistema está orientado a la gestión comercial, permitiendo administrar clientes, proveedores, productos, ventas y reportes, integrando seguridad y exportación de datos.

## Funcionalidades principales

1. **Seguridad y acceso:**
	- El sistema cuenta con un formulario de inicio de sesión que valida las credenciales contra la base de datos MySQL antes de permitir el acceso al panel principal.

2. **Gestión de entidades (CRUD):**
	- Clientes: Permite registrar, editar, eliminar y listar clientes. Incluye validaciones de entrada, como permitir únicamente números en el campo de DNI.
	- Proveedores: Gestión completa de los proveedores de la empresa.
	- Productos: Control de inventario con funciones de autocompletado en los campos de búsqueda.

3. **Módulo de ventas y facturación:**
	- Control de stock: El sistema valida automáticamente si hay existencias suficientes antes de procesar una venta. Si se intenta vender más de lo que hay en inventario, muestra un mensaje de error.
	- Generación de PDF: Al finalizar la venta, el sistema genera automáticamente un recibo en formato PDF con los datos de la empresa, el cliente, los productos y el total a pagar.
	- Historial: Se mantiene un registro de todas las ventas realizadas, permitiendo reimprimir o visualizar los PDFs en cualquier momento.

4. **Reportes y exportación:**
	- Exportación a Excel: Los datos de los productos se pueden exportar rápidamente a una hoja de cálculo de Excel con un solo clic.
	- Estadísticas gráficas: El sistema incluye reportes visuales (gráficos de torta y de barras) para analizar los ingresos diarios o por rangos de fecha específicos.

5. **Configuración de empresa:**
	- Permite actualizar los datos del negocio (nombre, dirección, etc.), los cuales se reflejan automáticamente en todos los documentos impresos generados por el sistema.

Un sistema de ventas es una herramienta fundamental para negocios que requieren control de inventario, facturación y análisis de ventas, facilitando la toma de decisiones y la gestión eficiente de recursos.

**Fecha:** 01-2026  
**Referencia:** [Sistema de venta en Java y MySQL - Video demostrativo](http://www.youtube.com/watch?v=IiOYjdzH_TM)