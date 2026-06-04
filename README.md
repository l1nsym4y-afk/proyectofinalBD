# 📊 Simulador Dinámico Premium de Canasta Básica y Presupuesto Familiar

## 👤 Datos del Autor y Contexto Académico
* **Estudiante:** Mayerlind Lindsey Layme Cuellar
* **Materia:** Programación Web I
* **Carrera:** Informática — Universidad Mayor de San Andrés (UMSA)
* **Proyecto:** Simulador Técnico de Crisis Económica (Integración Avanzada: Escenarios B + D)

---

## 📝 1. Descripción General del Proyecto
Esta aplicación web interactiva y responsiva ha sido desarrollada con fines educativos para analizar las variaciones de costos de la canasta alimentaria familiar (**Escenario B**) y su compatibilidad algorítmica con el presupuesto mensual del hogar (**Escenario D**). 

El sistema permite automatizar el cálculo inflacionario de productos críticos de la canasta familiar y contrastar los totales proyectados con los ingresos del hogar para emitir diagnósticos financieros inmediatos.

---

## 🎨 2. Innovaciones de Interfaz y UX/UI Implementadas

El proyecto destaca por una experiencia de usuario moderna y estilizada mediante las siguientes características visuales y lógicas:

### 🅰️ Tipografías de Diseño Premium
* **Títulos Fuertes (`Montserrat`):** Aplicada en encabezados, botones y tablas para otorgar un peso visual imponente, limpio y de alta jerarquía.
* **Lectura Regular (`Plus Jakarta Sans`):** Una fuente redondeada de última generación que reduce la fatiga visual y optimiza la legibilidad de datos numéricos.

### 🍏 Lluvia Dinámica Tridimensional (3D)
* **Algoritmo Procedural Continuo:** Generación asíncrona en segundo plano de elementos de la canasta básica (`🍎, 🥦, 🥩, 🍗, 🥛, 🧀`).
* **Profundidad Espacial:** Cada elemento calcula dinámicamente mediante JavaScript su tamaño (de `0.8rem` a `3.2rem`), opacidad y velocidad de caída, simulando un entorno tridimensional interactivo.

### 🛒 Formulario Inteligente y Flexible
* **Lista de Alimentos Expandida:** Menú desplegable enriquecido que incluye proteínas críticas (carne de res, pollo, pescado, huevos) y lácteos.
* **Inyección en el DOM:** Modifica la estructura de campos en tiempo real si el usuario decide escribir manualmente un producto personalizado mediante la opción *"Escribir otro alimento..."*.

---

## ⚙️ 3. Estructura del Algoritmo Matemático

El núcleo lógico del simulador opera procesando variables cuantitativas basadas en las siguientes directrices financieras:

| Módulo Calculado | Fórmula / Lógica Aplicada | Salida Esperada en Interfaz |
| :--- | :--- | :--- |
| **Porcentaje de Inflación** | `((Precio Actual - Precio Anterior) / Precio Anterior) * 100` | Tasa porcentual directa del encarecimiento del producto. |
| **Gasto Semanal Proyectado** | `Precio * Cantidad Semanal` | Comparativa relacional del impacto financiero a corto plazo. |
| **Balance de Presupuesto** | `Presupuesto Disponible - Gasto Total Proyectado` | Clasificación semántica del impacto: **Bajo**, **Medio** o **Alto (Crítico)**. |

> ⚠️ **Nota Técnica de Validación:** El código incluye validaciones estrictas que bloquean operaciones con datos vacíos, caracteres no numéricos o valores menores o iguales a cero, garantizando la integridad de las estadísticas.

---

## 📁 4. Arquitectura de Archivos en el Repositorio

El proyecto mantiene una distribución limpia bajo estándares profesionales de desarrollo web front-end:

```text
proyectofinalBD/
├── index.html          # Estructura semántica HTML5 y carga de fuentes.
├── css/
│   └── estilos.css     # Estilos Neon-Pastel, Glassmorphism y Keyframes.
├── js/
│   └── script.js       # Lógica matemática, control del DOM y lluvia 3D.
└── README.md           # Documentación técnica del proyecto (Este archivo).