document.addEventListener("DOMContentLoaded", () => {
    // Array global para almacenar los productos añadidos dinámicamente
    let carritoProductos = [];

    // 1. Motor Procedural de Lluvia de Alimentos (Emojis)
    const contenedorLluvia = document.getElementById("contenedor-lluvia");
    const alimentos = ['🍎', '🥦', '🥕', '🍌', '🥔', '🥛', '🍞', '🥩', '🍗', '🐟', '🥚', '🧀', '🧈', '☕', '🍬', '🍅'];

    function crearAlimento() {
        const elemento = document.createElement("div");
        elemento.classList.add("alimento-cayendo");
        elemento.innerText = alimentos[Math.floor(Math.random() * alimentos.length)];
        elemento.style.left = Math.random() * 100 + "vw";
        elemento.style.animationDuration = Math.random() * 4 + 3 + "s"; 
        const tamañoAleatorio = Math.random() * 2.4 + 0.8;
        elemento.style.fontSize = `${tamañoAleatorio}rem`;
        elemento.style.opacity = tamañoAleatorio > 2 ? "0.65" : "0.4";
        contenedorLluvia.appendChild(elemento);
        setTimeout(() => elemento.remove(), 7000);
    }
    setInterval(crearAlimento, 300);

    // 2. Control Lógico del Selector Desplegable 'OTRO'
    const selectProducto = document.getElementById("nombre-producto");
    const grupoPersonalizado = document.getElementById("grupo-producto-personalizado");
    const inputPersonalizado = document.getElementById("producto-personalizado");

    selectProducto.addEventListener("change", () => {
        if (selectProducto.value === "OTRO") {
            grupoPersonalizado.className = "form-group mostrar-animado";
            inputPersonalizado.focus();
        } else {
            grupoPersonalizado.className = "form-group hidden-element";
            inputPersonalizado.value = "";
        }
    });

    // Elementos de captura de la interfaz de usuario
    const btnAgregar = document.getElementById("btn-agregar");
    const btnCalcular = document.getElementById("btn-calcular");
    const btnLimpiar = document.getElementById("btn-limpiar");
    const tablaTemporal = document.getElementById("contenedor-tabla-temporal");
    const cuerpoTabla = document.getElementById("cuerpo-tabla-temporal");
    const secResultados = document.getElementById("resultados");

    // Evento: Almacenar Producto en el Array (Carrito Dinámico)
    btnAgregar.addEventListener("click", () => {
        let nombre = selectProducto.value === "OTRO" ? inputPersonalizado.value.trim() : selectProducto.value;
        const precioAnt = parseFloat(document.getElementById("precio-anterior").value);
        const precioAct = parseFloat(document.getElementById("precio-actual").value);
        const cantSem = parseFloat(document.getElementById("cantidad-semanal").value);

        // Validación estricta anti-errores
        if (!nombre || isNaN(precioAnt) || isNaN(precioAct) || isNaN(cantSem) || precioAnt <= 0 || precioAct <= 0 || cantSem <= 0) {
            alert("Por favor, rellene correctamente todos los campos del producto con valores numéricos positivos.");
            return;
        }

        // Estructuración del objeto individual
        const nuevoProducto = { id: Date.now(), nombre, precioAnt, precioAct, cantSem };
        carritoProductos.push(nuevoProducto);

        // Limpieza selectiva de campos de texto
        document.getElementById("precio-anterior").value = "";
        document.getElementById("precio-actual").value = "";
        document.getElementById("cantidad-semanal").value = "";
        if(selectProducto.value === "OTRO") {
            selectProducto.value = "Yogurt";
            grupoPersonalizado.className = "form-group hidden-element";
            inputPersonalizado.value = "";
        }

        actualizarTablaTemporal();
    });

    // Renderizar la tabla intermedia incluyendo el % de subida individual
    function actualizarTablaTemporal() {
        cuerpoTabla.innerHTML = "";
        if (carritoProductos.length === 0) {
            tablaTemporal.className = "tabla-responsiva hidden-element";
            btnCalcular.disabled = true;
            return;
        }

        tablaTemporal.className = "tabla-responsiva mostrar-animado";
        btnCalcular.disabled = false;

        carritoProductos.forEach(prod => {
            // REQUERIMIENTO: Cálculo Matemático Porcentual Individual
            const porcentajeIndividual = ((prod.precioAct - prod.precioAnt) / prod.precioAnt) * 100;
            const claseBadge = porcentajeIndividual <= 0 ? "badge-porcentaje subida-cero" : "badge-porcentaje";
            const signo = porcentajeIndividual > 0 ? "+" : "";

            const fila = document.createElement("tr");
            fila.innerHTML = `
                <td><strong>${prod.nombre}</strong></td>
                <td>${prod.precioAnt.toFixed(2)} Bs</td>
                <td>${prod.precioAct.toFixed(2)} Bs</td>
                <td>${prod.cantSem}</td>
                <td><span class="${claseBadge}">${signo}${porcentajeIndividual.toFixed(1)}%</span></td>
                <td><button type="button" class="btn-eliminar" data-id="${prod.id}">❌ Quitar</button></td>
            `;
            cuerpoTabla.appendChild(fila);
        });

        // Eventos para eliminar filas de la memoria volátil
        document.querySelectorAll(".btn-eliminar").forEach(btn => {
            btn.addEventListener("click", (e) => {
                const idEliminar = parseInt(e.target.getAttribute("data-id"));
                carritoProductos = carritoProductos.filter(p => p.id !== idEliminar);
                actualizarTablaTemporal();
                if(secResultados.classList.contains("mostrar-animado")) limpiarResultadosVistas();
            });
        });
    }

    // 3. Procesar Cómputos Globales Simultáneos
    btnCalcular.addEventListener("click", () => {
        const presupuesto = parseFloat(document.getElementById("presupuesto-familiar").value);
        const semanas = parseFloat(document.getElementById("numero-semanas").value);

        if (isNaN(presupuesto) || isNaN(semanas) || presupuesto < 0 || semanas <= 0) {
            alert("Por favor ingrese un presupuesto y un número de semanas válido antes de procesar.");
            return;
        }

        let gastoSemanalAntTotal = 0;
        let gastoSemanalActTotal = 0;
        let nombresProductosProcesados = [];

        carritoProductos.forEach(prod => {
            gastoSemanalAntTotal += (prod.precioAnt * prod.cantSem);
            gastoSemanalActTotal += (prod.precioAct * prod.cantSem);
            nombresProductosProcesados.push(prod.nombre);
        });

        const gastoTotalAntTotal = gastoSemanalAntTotal * semanas;
        const gastoTotalActTotal = gastoSemanalActTotal * semanas;

        const diferenciaSemanalTotal = gastoSemanalActTotal - gastoSemanalAntTotal;
        const diferenciaTotalGlobal = gastoTotalActTotal - gastoTotalAntTotal;
        
        // Inflación Ponderada de la Canasta Colectiva
        const inflacionPromedio = ((gastoSemanalActTotal - gastoSemanalAntTotal) / gastoSemanalAntTotal) * 100;

        const saldoRestante = presupuesto - gastoTotalActTotal;
        const montoFaltante = gastoTotalActTotal - presupuesto;

        // Desplegar bloque oculto de resultados con scroll suave
        secResultados.className = "card mostrar-animado";
        secResultados.scrollIntoView({ behavior: 'smooth' });

        // REQUERIMIENTO ESPECIAL: Alerta con Resaltado del Porcentaje Total Global
        document.getElementById("tarjeta-inflacion").className = "info-box bg-rojo"; 
        document.getElementById("tarjeta-inflacion").innerHTML = `
            🔥 INFLACIÓN CONSOLIDADA DE LA CANASTA:
            <span class="resaltado-inflacion-total">+${inflacionPromedio.toFixed(1)}%</span>
            El conjunto de productos evaluados (${nombresProductosProcesados.join(", ")}) registra este incremento crítico de acuerdo al volumen total de tu consumo.
        `;

        const tarjetaPresupuesto = document.getElementById("tarjeta-presupuesto");
        tarjetaPresupuesto.className = "info-box";
        if (saldoRestante >= 0) {
            tarjetaPresupuesto.classList.add("bg-verde");
            let clasificacion = gastoTotalActTotal > (presupuesto * 0.7) ? "Medio" : "Bajo";
            tarjetaPresupuesto.innerHTML = `
                ✅ ¡El Presupuesto Alcanza para todos los productos!<br>
                El costo total consolidado es de ${gastoTotalActTotal.toFixed(2)} Bs. 
                Te queda un saldo a favor de <strong>${saldoRestante.toFixed(2)} Bs</strong>.<br>
                Impacto general de la compra en tus fondos: <strong>${clasificacion}</strong>.
            `;
        } else {
            tarjetaPresupuesto.classList.add("bg-rojo");
            tarjetaPresupuesto.innerHTML = `
                ❌ ¡Presupuesto Insuficiente para la Canasta!<br>
                El costo consolidado acumulado (${gastoTotalActTotal.toFixed(2)} Bs.) excede tu dinero disponible. 
                Te hace falta conseguir un extra de <strong>${montoFaltante.toFixed(2)} Bs</strong> para pagar en caja.<br>
                Impacto de riesgo en la economía familiar: <strong>ALTO (Crítico)</strong>.
            `;
        }

        // Renderizar valores en la tabla final de acumulados macro
        document.getElementById("gasto-semanal-ant").innerText = `${gastoSemanalAntTotal.toFixed(2)} Bs`;
        document.getElementById("gasto-semanal-act").innerText = `${gastoSemanalActTotal.toFixed(2)} Bs`;
        document.getElementById("dif-semanal").innerText = `+${diferenciaSemanalTotal.toFixed(2)} Bs`;

        document.getElementById("gasto-total-ant").innerText = `${gastoTotalAntTotal.toFixed(2)} Bs`;
        document.getElementById("gasto-total-act").innerText = `${gastoTotalActTotal.toFixed(2)} Bs`;
        document.getElementById("dif-total").innerText = `+${diferenciaTotalGlobal.toFixed(2)} Bs`;
    });

    function limpiarResultadosVistas() {
        secResultados.className = "card hidden-element";
        document.getElementById("tarjeta-inflacion").innerHTML = "";
        document.getElementById("tarjeta-presupuesto").innerHTML = "";
    }

    function limpiarFormulario() {
        document.getElementById("form-simulador").reset();
        carritoProductos = [];
        actualizarTablaTemporal();
        limpiarResultadosVistas();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    btnLimpiar.addEventListener("click", limpiarFormulario);
});