async function cargarAntenas() {

    try {

        const response = await fetch("datos.json");
        const datos = await response.json();

        let activas = 0;
        let alerta = 0;
        let fuera = 0;

        let mensajes = "";

        let sumaRSSI = 0;
        let sumaThroughput = 0;
        let sumaTemperatura = 0;
        let sumaDisponibilidad = 0;

        let button = document.getElementById("btn-cargar");
        button.innerText = "Actualizar Antenas";

        datos.forEach(antena => {

            sumaRSSI += antena.rssi;
            sumaThroughput += antena.throughput;
            sumaTemperatura += antena.temperatura;
            sumaDisponibilidad += antena.disponibilidad;

            if (antena.estado == "Activa") {

                activas++;

            }
            else if (antena.estado == "Alerta") {

                alerta++;

                mensajes += `
                <p>⚠️ ${antena.nombre} se encuentra en estado de alerta.</p>
                `;

            }
            else {

                fuera++;

                mensajes += `
                <p>🔴 ${antena.nombre} está fuera de servicio.</p>
                `;

            }

        });

        document.getElementById("contador").innerHTML = `

        <h2>

        🟢 Activas: ${activas}

        &nbsp;&nbsp;

        🟠 Alerta: ${alerta}

        &nbsp;&nbsp;

        🔴 Fuera de servicio: ${fuera}

        </h2>

        `;

        const ahora = new Date();

        document.getElementById("actualizacion").innerHTML = `

        <h3>

        🕒 Última actualización:
        ${ahora.toLocaleString()}

        </h3>

        `;

        document.getElementById("badge-alertas").innerHTML = `

        <h2>

        🔔 Alertas activas: ${alerta + fuera}

        </h2>

        `;

        let promedioRSSI = (sumaRSSI / datos.length).toFixed(1);
        let promedioTemp = (sumaTemperatura / datos.length).toFixed(1);
        let promedioDisp = (sumaDisponibilidad / datos.length).toFixed(1);

        document.getElementById("kpis").innerHTML = `

        <h2>📊 KPIs Globales</h2>

        <br>

        📶 RSSI Promedio: ${promedioRSSI} dBm

        <br><br>

        🚀 Throughput Total: ${sumaThroughput} Mbps

        <br><br>

        🌡 Temperatura Promedio: ${promedioTemp} °C

        <br><br>

        ✅ Disponibilidad Promedio: ${promedioDisp}%

        `;

        document.getElementById("alertas").innerHTML = `

        <h2>🚨 Alertas</h2>

        ${mensajes}

        `;

        let contenido = "";

        datos.forEach(antena => {

            let clase = "";

            if (antena.estado == "Activa") {
                clase = "activa";
            }
            else if (antena.estado == "Alerta") {
                clase = "alerta";
            }
            else {
                clase = "fuera";
            }

            let salud = "";

            if (antena.disponibilidad >= 95) {
                salud = "🟢 Excelente";
            }
            else if (antena.disponibilidad >= 80) {
                salud = "🟡 Atención";
            }
            else {
                salud = "🔴 Crítica";
            }

            contenido += `

            <div class="card ${clase}">

                <h3>${antena.nombre}</h3>

                <p><strong>Estado:</strong> ${antena.estado}</p>

                <p><strong>RSSI:</strong> ${antena.rssi} dBm</p>

                <p><strong>Throughput:</strong> ${antena.throughput} Mbps</p>

                <p><strong>Temperatura:</strong> ${antena.temperatura} °C</p>

                <p><strong>Disponibilidad:</strong> ${antena.disponibilidad}%</p>

                <p><strong>Salud:</strong> ${salud}</p>

            </div>

            `;

        });

        document.getElementById("resultado").innerHTML = contenido;

    }

    catch (error) {

        console.log(error);

        document.getElementById("resultado").innerHTML =
        "<h2>Error al cargar las antenas.</h2>";

    }

}