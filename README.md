# Simulador Integrador de Canasta Básica y Presupuesto Familiar

## Datos del Autor
- **Estudiante:** Mayerlind Lindsey Layme Cuellar
- **Materia:** Programación Web I
- **Proyecto:** Simulador Técnico de Crisis Económica (Escenarios B + D)

---

## 1. Descripción Avanzada del Proyecto
Este simulador web interactivo ha sido desarrollado con fines puramente académicos y educativos para representar los efectos colaterales de la crisis de precios actual en el entorno familiar. La aplicación fusiona inteligentemente dos perspectivas financieras cruciales:
1. **Escenario B (Análisis de Inflación):** Cuantifica la variación real de costes y calcula el porcentaje exacto de incremento en los insumos esenciales de alimentación.
2. **Escenario D (Optimización del Presupuesto):** Evalúa de forma algorítmica si el capital disponible del hogar es suficiente para cubrir la proyección de gastos en un lapso determinado de semanas.

---

## 2. Características del Despliegue Visual e Interactivo (UX)
El enfoque estético de la aplicación se centra en ofrecer una experiencia de usuario sumamente llamativa, moderna y cómoda para la lectura:
- **Estilo Neon-Pastel Claro:** Se eliminaron los fondos oscuros para dar paso a una interfaz limpia con una base clara y luminosa, potenciando la legibilidad mediante tarjetas blancas con sombras suaves de gran profundidad.
- **Lluvia Dinámica de Alimentos:** Para añadir dinamismo estético, el fondo de la pantalla cuenta con un efecto sutil y asíncrono de caída libre de emojis de la canasta alimentaria (`🍎, 🍞, 🥩, 🍚, 🥔`), desarrollado de forma limpia usando JavaScript y animaciones CSS optimizadas sin recargar el rendimiento.
- **Paleta de Colores Semántica y Reactiva:** Los bloques de respuestas alteran sus propiedades y colores dinámicamente mediante la manipulación del DOM:
  - **Verde (#2ecc71):** Denota un estado financiero saludable donde los ingresos familiares cubren la canasta básica.
  - **Naranja (#ff9f43):** Funciona como canal de alerta indicando los incrementos y subidas porcentuales de la inflación.
  - **Rojo (#ff4d4d):** Indica un estado crítico o de déficit, alertando visualmente que el presupuesto asignado ha colapsado.

---

## 3. Requisitos de Ingeniería de Software Implementados
- **Estructura HTML5 Semántica:** Uso estricto de etiquetas contenedoras estandarizadas (`header`, `nav`, `main`, `section`, `footer`) para garantizar la accesibilidad.
- **Separación de Capas:** Arquitectura limpia en directorios independientes para el diseño estático, estilos externos y archivos lógicos lógicos.
- **Validación Robusta del DOM:** El código JavaScript captura y sanitiza las entradas del formulario impidiendo datos nulos, strings o valores negativos, calculando en tiempo real las variables matemáticas antes de renderizar la información en pantalla.