# 📊 Simulador Dinámico Premium de Canasta Básica y Presupuesto Familiar Multi-Producto

## 👤 Datos del Autor y Contexto Académico
* **Estudiante:** Mayerlind Lindsey Layme Cuellar
* **Materia:** Programación Web I
* **Carrera:** Informática — Universidad Mayor de San Andrés (UMSA)
* **Proyecto:** Simulador Técnico de Crisis Económica (Integración Avanzada de Escenarios B + D con Carga Simultánea y Control Dual de Porcentajes)

---

## 📝 1. Descripción General del Proyecto
Esta aplicación web interactiva representa una evolución técnica en el modelado de presupuestos familiares. A diferencia de los simuladores unidimensionales tradicionales, este sistema permite la **evaluación simultánea y coordinada de múltiples productos de la canasta básica** en un solo ciclo de cómputo.

El núcleo del sistema integra un carrito dinámico que acumula las variaciones de precios (histórico vs. actual) e inflaciones individuales de cada alimento (**Escenario B**), procesándolas en conjunto mediante lógica algorítmica para contrastar el gasto total proyectado contra el presupuesto mensual real del hogar (**Escenario D**).

---

## 🎨 2. Innovaciones de Interfaz y UX/UI Implementadas

El diseño ha sido optimizado bajo principios modernos de usabilidad, estética limpia y retroalimentación interactiva:

### 🅰️ Tipografías
* **Títulos Fuertes (`Montserrat`):** Utilizada en encabezados, botones estratégicos y estructuras de tablas para proveer una jerarquía visual imponente, limpia y de corte profesional.
* **Lectura Regular (`Plus Jakarta Sans`):** Una fuente de última generación que reduce significativamente la fatiga visual, optimizando la legibilidad de reportes numéricos y tablas de datos.

### 🍎 Lluvia Dinámica Tridimensional (3D) de Alimentos
* **Algoritmo Procedural Asíncrono:** Generación continua en segundo plano de elementos representativos de la canasta familiar (`🍎, 🥦, 🥩, 🍗, 🥛, 🧀,...`) inyectados directamente en el DOM mediante JavaScript.
* **Profundidad y Física Espacial:** Cada elemento calcula aleatoriamente su tamaño (de `0.8rem` a `3.2rem`), opacidad y velocidad de caída (`Keyframes`), simulando un entorno tridimensional inmersivo que no interfiere con la lectura de las tarjetas de contenido.

### 🛒 Motor de Canasta Colectiva con Catálogo Expandido
* **Categorización Estructurada de Alimentos:** Menú desplegable enriquecido y organizado jerárquicamente por grupos alimenticios críticos:
  * **Lácteos y Variedad:** Yogurt, Leche, Queso Fresco, Mantequilla.
  * **Carnes y Proteínas:** Carne de Res, Pollo Entero, Pescado, Huevos.
  * **Abarrotes Esenciales:** Arroz, Fideo, Azúcar, Aceite de Cocina, Café Soluble.
  * **Verduras y Tubérculos:** Papa, Tomate, Zanahoria.
* **Formulario Inteligente Extensible:** Modifica dinámicamente la interfaz mediante JavaScript si el usuario selecciona la opción *"Escribir otro alimento..."*, desplegando un campo de texto extra con transiciones suaves.
* **Tabla de Control Temporal:** Muestra en tiempo real los productos acumulados en la sesión actual antes de ejecutar los cálculos globales, permitiendo al usuario quitar elementos específicos individualmente si comete un error.

---

## ⚙️ 3. Estructura del Algoritmo Matemático Colectivo

Cuando el usuario añade múltiples productos y presiona **"Calcular Impacto Total"**, la lógica matemática procesa las variables de forma matricial aplicando las siguientes directrices financieras:

| Módulo Calculado | Modelo Lógico / Fórmula Aplicada | Salida Esperada en Interfaz |
| :--- | :--- | :--- |
| **Inflación Individual** | $$\Delta\% = \left( \frac{\text{Precio Actual} - \text{Precio Anterior}}{\text{Precio Anterior}} \right) \times 100$$ | Evaluado al vuelo e inyectado como un indicador visual (*badge*) por cada ítem en la tabla intermedia. |
| **Inflación Ponderada Global** | $$\left( \frac{\sum \text{Gasto Actual} - \sum \text{Gasto Anterior}}{\sum \text{Gasto Anterior}} \right) \times 100$$ | Tasa macro unificada que destaca en la tarjeta de resultados con un diseño de gran escala (`2.3rem` y peso `800`). |
| **Gasto Total Proyectado** | $$\sum (\text{Precio Actual} \times \text{Cantidad Semanal}) \times \text{Semanas}$$ | Costo macro consolidado que representa sostener el consumo alimentario combinado a mediano plazo. |
| **Balance de Presupuesto** | $$\text{Presupuesto Disponible} - \text{Gasto Total Proyectado}$$ | Saldo final con diagnóstico semántico de impacto económico (**Bajo**, **Medio** o **Alto/Crítico**). |

> ⚠️ **Nota Técnica de Validación:** El sistema cuenta con mecanismos de control estrictos que bloquean el ingreso de strings vacíos, caracteres no numéricos o valores menores o iguales a cero en los precios y cantidades, garantizando reportes estadísticos libres de errores sintácticos o desbordamientos.

---

## 📁 4. Arquitectura de Archivos en el Repositorio

El proyecto mantiene una distribución limpia bajo estándares profesionales de desarrollo web front-end:

```text
proyectofinalBD/
├── index.html          # Estructura semántica, accesibilidad y contenedores globales.
├── css/
│   └── estilos.css     # Estilos responsivos, variables raíz, badges e inflación macro.
├── js/
│   └── script.js       # Estado de canasta, manipulación del DOM, lógica y lluvia 3D.
└── README.md           # Documentación técnica del proyecto (Este archivo).