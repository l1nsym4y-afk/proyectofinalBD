document.addEventListener("DOMContentLoaded", () => {
    // 1. Lluvia tridimensional avanzada de alimentos (Frutas, verduras, lácteos y carnes)
    const contenedorLluvia = document.getElementById("contenedor-lluvia");
    
    // Lista de alimentos enriquecida con carnes, pescados, lácteos y vegetales
    const alimentos = ['🍎', '🥦', '🥕', '🍌', '🥔', '🍓', '🥑', '🍅', '🌽', '🍋', '🥩', '🍗', '🐟', '🥚', '🧀', '🍞', '🥛'];

    function crearAlimento() {
        const elemento = document.createElement("div");
        elemento.classList.add("alimento-cayendo");
        
        elemento.innerText = alimentos[Math.floor(Math.random() * alimentos.length)];
        elemento.style.left = Math.random() * 100 + "vw";
        
        // Velocidades dinámicas aleatorias
        elemento.style.animationDuration = Math.random() * 4 + 3 + "s"; 
        
        // Efecto visual de tamaño aleatorio (Profundidad 3D de 0.8rem a 3.2rem)
        const tamañoAleatorio = Math.random() * 2.4 + 0.8;
        elemento.style.fontSize = `${tamañoAleatorio}rem`;
        
        // Opacidad adaptada al tamaño para mejorar la perspectiva espacial
        elemento.style.opacity = tamañoAleatorio > 2 ? "0.65" : "0.4";
        
        contenedorLluvia.appendChild(elemento);

        setTimeout(() => {
            elemento.remove();
        }, 7000);
    }

    setInterval(crearAlimento, 300);

    // 2. Controladores interactivos para alimentos personalizados ("OTRO")
    const selectProducto = document.getElementById("nombre-producto");
    const grupoPersonalizado = document.getElementById("grupo-producto-personalizado");
    const inputPersonalizado = document.getElementById("producto-personalizado");

    selectProducto.addEventListener("change", () => {
        if (selectProducto.value === "OTRO") {
            grupoPersonalizado.className = "form-group mostrar-animado";
            inputPersonalizado.setAttribute("required", "true");
            inputPersonalizado.focus();
        } else {
            grupoPersonalizado.className = "form-group hidden-element";
            inputPersonalizado.removeAttribute("required");
            inputPersonalizado.value = "";
        }
    });

    // 3. Lógica analítica del Simulador (Cálculos de Escenarios B + D)
    const btnCalcular = document.getElementById("btn-calcular");
    const btnLimpiar = document.getElementById("btn-limpiar");
    const secResultados = document.getElementById("resultados");
    const tarjetaInflacion = document.getElementById("tarjeta-inflacion");
    const tarjetaPresupuesto = document.getElementById("tarjeta-presupuesto");
    
    const semAnt = document.getElementById("gasto-semanal-ant");
    const semAct = document.getElementById("gasto-semanal-act");
    const difSem = document.getElementById("dif-semanal");
    const totAnt = document.getElementById("gasto-total-ant");
    const totAct = document.getElementById("gasto-total-act");
    const difTot = document.getElementById("dif-total");

    btnCalcular.addEventListener("click", procesarCalculos);
    btnLimpiar.addEventListener("click", limpiarFormulario);

    function procesarCalculos() {
        let productoFinal = selectProducto.value;
        if (productoFinal === "OTRO") {
            productoFinal = inputPersonalizado.value.trim();
            if (!productoFinal) {
                alert("Por favor, escribe el nombre del alimento personalizado.");
                inputPersonalizado.focus();
                return;
            }
            productoFinal = "✍️ " + productoFinal;
        } else {
            productoFinal = selectProducto.options[selectProducto.selectedIndex].text;
        }

        const presupuesto = parseFloat(document.getElementById("presupuesto-familiar").value);
        const precioAnterior = parseFloat(document.getElementById("precio-anterior").value);
        const precioActual = parseFloat(document.getElementById("precio-actual").value);
        const cantidadSemanal = parseFloat(document.getElementById("cantidad-semanal").value);
        const numeroSemanas = parseFloat(document.getElementById("numero-semanas").value);

        if (isNaN(presupuesto) || isNaN(precioAnterior) || isNaN(precioActual) || isNaN(cantidadSemanal) || isNaN(numeroSemanas)) {
            alert("Por favor rellena todos los campos con valores numéricos válidos.");
            return;
        }

        if (presupuesto < 0 || precioAnterior <= 0 || precioActual <= 0 || cantidadSemanal <= 0 || numeroSemanas <= 0) {
            alert("Los precios y cantidades deben ser números positivos mayores a cero.");
            return;
        }

        const incrementoPrecio = precioActual - precioAnterior;
        const porcentajeAumento = ((precioActual - precioAnterior) / precioAnterior) * 100;
        
        const gastoSemanalAnterior = precioAnterior * cantidadSemanal;
        const gastoSemanalActual = precioActual * cantidadSemanal;
        const diferenciaSemanal = gastoSemanalActual - gastoSemanalAnterior;

        const gastoTotalAnterior = gastoSemanalAnterior * numeroSemanas;
        const gastoTotalActual = gastoSemanalActual * numeroSemanas;
        const diferenciaTotal = gastoTotalActual - gastoTotalAnterior;

        const saldoRestante = presupuesto - gastoTotalActual;
        const montoFaltante = gastoTotalActual - presupuesto;

        secResultados.className = "card mostrar-animado";
        secResultados.scrollIntoView({ behavior: 'smooth' });

        tarjetaInflacion.className = "info-box bg-naranja";
        tarjetaInflacion.innerHTML = `
            📈 Reporte de Inflación (${productoFinal}):<br>
            El producto sufrió un incremento directo de ${incrementoPrecio.toFixed(2)} Bs. 
            lo que representa una subida del <strong>${porcentajeAumento.toFixed(1)}%</strong> en su costo básico.
        `;

        tarjetaPresupuesto.className = "info-box";
        if (saldoRestante >= 0) {
            tarjetaPresupuesto.classList.add("bg-verde");
            let clasificacion = "Bajo";
            if (gastoTotalActual > (presupuesto * 0.7)) clasificacion = "Medio";

            tarjetaPresupuesto.innerHTML = `
                ✅ ¡Presupuesto Alcanza!<br>
                El total de la compra proyectada es de ${gastoTotalActual.toFixed(2)} Bs. 
                Te queda un saldo disponible de <strong>${saldoRestante.toFixed(2)} Bs</strong>.<br>
                Clasificación de Impacto del Gasto: <strong>${clasificacion}</strong>.
            `;
        } else {
            tarjetaPresupuesto.classList.add("bg-rojo");
            tarjetaPresupuesto.innerHTML = `
                ❌ ¡Presupuesto Insuficiente!<br>
                El costo total de la compra (${gastoTotalActual.toFixed(2)} Bs.) supera tus fondos disponibles. 
                Te hace falta un monto de <strong>${montoFaltante.toFixed(2)} Bs</strong> para completar la canasta.<br>
                Clasificación de Impacto del Gasto: <strong>ALTO (Crítico)</strong>.
            `;
        }

        semAnt.innerText = `${gastoSemanalAnterior.toFixed(2)} Bs`;
        semAct.innerText = `${gastoSemanalActual.toFixed(2)} Bs`;
        difSem.innerText = `+${diferenciaSemanal.toFixed(2)} Bs`;

        totAnt.innerText = `${gastoTotalAnterior.toFixed(2)} Bs`;
        totAct.innerText = `${gastoTotalActual.toFixed(2)} Bs`;
        difTot.innerText = `+${diferenciaTotal.toFixed(2)} Bs`;
    }

    function limpiarFormulario() {
        document.getElementById("form-simulador").reset();
        secResultados.className = "card hidden-element";
        grupoPersonalizado.className = "form-group hidden-element";
        inputPersonalizado.removeAttribute("required");
        tarjetaInflacion.innerHTML = "";
        tarjetaPresupuesto.innerHTML = "";
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
});