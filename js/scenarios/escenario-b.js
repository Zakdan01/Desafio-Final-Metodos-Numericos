const EscenarioB = {
    myChart: null,
    currentData: null,

    init() {
        const container = document.getElementById('content-b');
        container.innerHTML = `
            <div class="problem-context mb-4 p-4 border-start border-5 border-info bg-white shadow-sm rounded">
                <h5 class="fw-bold text-dark-blue mb-3"><i class="bi bi-droplet-fill me-2"></i>Escenario Real: Vaciado Crítico de Reservas</h5>
                <p class="mb-0 text-secondary leading-relaxed">
                    Gestionar recursos como combustible o agua durante una crisis es una carrera contra el tiempo. Este simulador utiliza <strong>Ecuaciones Diferenciales (EDO)</strong> para predecir cómo se agotan las reservas estratégicas basándose en la presión social y la falta de reposición.
                    <br><br>
                    El objetivo es identificar el <strong>"Día del Colapso"</strong>: el momento exacto en que las reservas caen por debajo del umbral de seguridad, permitiendo a las autoridades tomar medidas de racionamiento antes de que sea demasiado tarde.
                </p>
            </div>

            <div class="instructions mb-4">
                <h5 class="fw-bold mb-3"><i class="bi bi-stopwatch me-2"></i>Guía de Acción: Simulación de Supervivencia</h5>
                <div class="row g-3 mb-4">
                    <div class="col-md-4">
                        <div class="p-3 border-0 rounded bg-info bg-opacity-10 h-100 position-relative">
                            <span class="position-absolute top-0 start-0 translate-middle badge rounded-pill bg-info">1</span>
                            <strong class="text-info d-block mb-1">Define el Inventario</strong>
                            <p class="x-small text-muted mb-0">Ingresa la reserva inicial y el flujo de llegada. Un abastecimiento bajo (S) acelerará drásticamente el vaciado.</p>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="p-3 border-0 rounded bg-info bg-opacity-10 h-100 position-relative">
                            <span class="position-absolute top-0 start-0 translate-middle badge rounded-pill bg-info">2</span>
                            <strong class="text-info d-block mb-1">Ajusta el Factor de Pánico</strong>
                            <p class="x-small text-muted mb-0">Simula el comportamiento social. El "Pánico Crítico" multiplica el consumo habitual, reduciendo el tiempo de reacción.</p>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="p-3 border-0 rounded bg-info bg-opacity-10 h-100 position-relative">
                            <span class="position-absolute top-0 start-0 translate-middle badge rounded-pill bg-info">3</span>
                            <strong class="text-info d-block mb-1">Ejecuta y Compara</strong>
                            <p class="x-small text-muted mb-0">Inicia la simulación para comparar 3 métodos de predicción. El <strong>Runge-Kutta (RK4)</strong> es el modelo más fiel a la realidad.</p>
                        </div>
                    </div>
                </div>

                <div class="bg-light p-3 rounded border">
                    <h6 class="fw-bold small text-dark-blue mb-3"><i class="bi bi-book me-2"></i>Diccionario de Parámetros</h6>
                    <div class="row g-3">
                        <div class="col-md-6">
                            <ul class="list-unstyled x-small mb-0">
                                <li class="mb-2"><strong><i class="bi bi-box-seam text-info me-1"></i> Reserva Inicial (R₀):</strong> Cantidad total disponible al inicio de la crisis.</li>
                                <li class="mb-2"><strong><i class="bi bi-truck text-info me-1"></i> Abastecimiento Diario (S):</strong> Unidades que ingresan al sistema cada día (reposición).</li>
                                <li><strong><i class="bi bi-graph-down text-info me-1"></i> Tasa de Consumo (k):</strong> Velocidad de gasto base. Un valor mayor indica un consumo más rápido.</li>
                            </ul>
                        </div>
                        <div class="col-md-6">
                            <ul class="list-unstyled x-small mb-0">
                                <li class="mb-2"><strong><i class="bi bi-people text-info me-1"></i> Pánico Social:</strong> Multiplicador de demanda por comportamiento irracional (compras nerviosas).</li>
                                <li class="mb-2"><strong><i class="bi bi-clock-history text-info me-1"></i> Paso (h):</strong> El intervalo de tiempo del cálculo. Menor h = mayor precisión matemática.</li>
                                <li><strong><i class="bi bi-calendar-event text-info me-1"></i> Días a Simular:</strong> El periodo total de tiempo que quieres proyectar al futuro.</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            <div class="params-box mb-4">
                <h6 class="mb-3 text-dark-blue">Configuración de la Simulación</h6>
                <div class="row g-3">
                    <div class="col-md-4">
                        <label class="form-label small fw-bold">Reserva Inicial (R₀)</label>
                        <input type="number" id="param-r0" class="form-control form-control-sm" value="30">
                    </div>
                    <div class="col-md-4">
                        <label class="form-label small fw-bold">Abastecimiento Diario (S)</label>
                        <input type="number" id="param-s" class="form-control form-control-sm" value="5">
                    </div>
                    <div class="col-md-4">
                        <label class="form-label small fw-bold">Tasa de Consumo (k)</label>
                        <input type="number" id="param-k" class="form-control form-control-sm" value="0.4" step="0.1">
                    </div>
                    <div class="col-md-4">
                        <label class="form-label small fw-bold">Pánico Social</label>
                        <select id="param-panic" class="form-select form-select-sm">
                            <option value="1">Normal (x1)</option>
                            <option value="1.5">Moderado (x1.5)</option>
                            <option value="2">Alto (x2)</option>
                            <option value="3">Crítico (x3)</option>
                        </select>
                    </div>
                    <div class="col-md-4">
                        <label class="form-label small fw-bold">Paso (h)</label>
                        <input type="number" id="param-h" class="form-control form-control-sm" value="0.1" step="0.05">
                    </div>
                    <div class="col-md-4">
                        <label class="form-label small fw-bold">Días a Simular</label>
                        <input type="number" id="param-days" class="form-control form-control-sm" value="10">
                    </div>
                </div>
                <div class="mt-4 d-flex gap-2 flex-wrap">
                    <button class="btn btn-primary btn-sm px-4" onclick="EscenarioB.solve()">
                        <i class="bi bi-play-fill me-1"></i>Iniciar Simulación
                    </button>
                    <button class="btn btn-outline-info btn-sm px-4" onclick="EscenarioB.showAllAlgorithms()">
                        <i class="bi bi-book me-1"></i>Fundamento Matemático
                    </button>
                    <button class="btn btn-outline-secondary btn-sm px-4" onclick="EscenarioB.reset()">
                        <i class="bi bi-arrow-counterclockwise me-1"></i>Reiniciar
                    </button>
                </div>
            </div>

            <div id="results-b" style="display:none;">
                <div class="alert alert-warning border-0 shadow-sm d-flex justify-content-between align-items-center mb-4">
                    <span><i class="bi bi-exclamation-octagon-fill me-2"></i> Umbral Crítico Definido (20% de R₀):</span>
                    <span class="h5 m-0 fw-bold" id="critical-value-display">0.00</span>
                </div>

                <div class="row g-3 mb-4">
                    <div class="col-md-4">
                        <div class="card bg-light border-0 shadow-sm p-3 text-center">
                            <div class="small fw-bold text-muted text-uppercase">Método de Euler</div>
                            <div class="h5 m-0" id="final-euler">0.00</div>
                            <small class="x-small text-muted">Aproximación lineal simple</small>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="card bg-light border-0 shadow-sm p-3 text-center">
                            <div class="small fw-bold text-muted text-uppercase">Método de Heun</div>
                            <div class="h5 m-0" id="final-heun">0.00</div>
                            <small class="x-small text-muted">Aproximación de 2do orden</small>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="card bg-info-subtle border-0 shadow-sm p-3 text-center">
                            <div class="small fw-bold text-info-emphasis text-uppercase">Runge-Kutta de 4to Orden</div>
                            <div class="h5 m-0" id="final-rk4">0.00</div>
                            <small class="x-small text-info">Estándar de alta precisión</small>
                        </div>
                    </div>
                </div>

                <div class="row">
                    <div class="col-lg-8 mb-4">
                        <div class="card shadow-sm p-3">
                            <canvas id="chart-b" height="250"></canvas>
                        </div>
                    </div>
                    <div class="col-lg-4 mb-4">
                        <div class="card shadow-sm p-3 h-100">
                            <h6 class="small fw-bold border-bottom pb-2 text-dark-blue">Tabla de Vaciado</h6>
                            <div class="btn-group btn-group-sm w-100 mb-2" role="group">
                                <input type="radio" class="btn-check" name="tableMethod" id="btn-euler" autocomplete="off" onchange="EscenarioB.updateTable()">
                                <label class="btn btn-outline-secondary" for="btn-euler">Euler</label>
                                <input type="radio" class="btn-check" name="tableMethod" id="btn-heun" autocomplete="off" onchange="EscenarioB.updateTable()">
                                <label class="btn btn-outline-secondary" for="btn-heun">Heun</label>
                                <input type="radio" class="btn-check" name="tableMethod" id="btn-rk4" autocomplete="off" checked onchange="EscenarioB.updateTable()">
                                <label class="btn btn-outline-info" for="btn-rk4">Runge-Kutta</label>
                            </div>
                            <div style="max-height: 300px; overflow-y: auto;">
                                <table class="table table-sm table-hover small">
                                    <thead class="table-light sticky-top">
                                        <tr>
                                            <th>Día</th>
                                            <th>Reserva</th>
                                        </tr>
                                    </thead>
                                    <tbody id="table-body-b"></tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="card result-card shadow-sm p-4">
                    <div id="interpretation-text-b"></div>
                </div>
            </div>
        `;
    },

    f(t, R, S, k, panic) {
        return S - (k * panic * R);
    },

    showAllAlgorithms() {
        const body = document.getElementById('algorithm-modal-body');
        body.innerHTML = `
            <div class="mb-4">
                <h5 class="text-primary fw-bold">Método de Euler (1er Orden)</h5>
                <p class="small leading-relaxed">Es el método más básico. Imagina que caminas a ciegas y solo conoces la dirección en tu posición actual; avanzas un paso en esa dirección y vuelves a preguntar. 
                <br><br><strong>En la reserva:</strong> Calcula cuánto se gasta hoy y asume que esa velocidad se mantiene igual durante todo el "paso" (h). Es rápido pero suele acumular errores si el consumo cambia bruscamente.</p>
            </div>
            <div class="mb-4">
                <h5 class="text-primary fw-bold">Método de Heun (2do Orden)</h5>
                <p class="small leading-relaxed">También llamado "Predictor-Corrector". Primero hace una predicción con Euler, pero antes de dar el paso final, calcula la dirección en el destino y saca un promedio con la dirección inicial.
                <br><br><strong>En la reserva:</strong> Al promediar dos tendencias, la curva resultante es mucho más suave y realista que la de Euler.</p>
            </div>
            <div class="mb-0">
                <h5 class="text-primary fw-bold">Runge-Kutta 4to Orden (RK4)</h5>
                <p class="small leading-relaxed">Es el "Estándar de Oro" de las simulaciones científicas. En lugar de una o dos muestras, toma <strong>cuatro muestras estratégicas</strong> de la pendiente en diferentes puntos del intervalo y las pondera.
                <br><br><strong>En la reserva:</strong> Es extremadamente preciso. Incluso con pasos de tiempo grandes, captura con fidelidad los cambios sutiles en la tasa de vaciado, siendo la base ideal para decisiones de gobierno o logística crítica.</p>
            </div>
        `;
        new bootstrap.Modal(document.getElementById('algorithmModal')).show();
    },

    reset() {
        this.init();
        document.getElementById('results-b').style.display = 'none';
        if (this.myChart) this.myChart.destroy();
        this.currentData = null;
    },

    updateTable() {
        if (!this.currentData) return;
        const { t, euler, heun, rk4, critValue } = this.currentData;
        const method = document.querySelector('input[name="tableMethod"]:checked').id;
        let dataToDisplay;
        
        switch(method) {
            case 'btn-euler': dataToDisplay = euler; break;
            case 'btn-heun': dataToDisplay = heun; break;
            case 'btn-rk4': dataToDisplay = rk4; break;
        }

        const tbody = document.getElementById('table-body-b');
        tbody.innerHTML = '';
        t.forEach((time, i) => {
            if (i % 5 === 0 || i === t.length - 1) {
                const val = dataToDisplay[i];
                const isCritical = val <= critValue;
                const rowClass = isCritical ? 'table-danger' : '';
                tbody.innerHTML += `<tr class="${rowClass}">
                    <td>Día ${time} ${isCritical ? '<i class="bi bi-exclamation-triangle-fill ms-1 text-danger"></i>' : ''}</td>
                    <td>${val.toFixed(4)}</td>
                </tr>`;
            }
        });
    },

    solve() {
        const R0 = parseFloat(document.getElementById('param-r0').value);
        const S = parseFloat(document.getElementById('param-s').value);
        const k = parseFloat(document.getElementById('param-k').value);
        const panic = parseFloat(document.getElementById('param-panic').value);
        const h = parseFloat(document.getElementById('param-h').value);
        const days = parseFloat(document.getElementById('param-days').value);

        const steps = Math.floor(days / h);
        const t_vals = [];
        const r_euler = [R0];
        const r_heun = [R0];
        const r_rk4 = [R0];

        for (let i = 0; i <= steps; i++) {
            t_vals.push((i * h).toFixed(2));
        }

        for (let i = 0; i < steps; i++) {
            const t = i * h;
            r_euler.push(r_euler[i] + h * this.f(t, r_euler[i], S, k, panic));
            
            const pred_heun = r_heun[i] + h * this.f(t, r_heun[i], S, k, panic);
            r_heun.push(r_heun[i] + (h/2) * (this.f(t, r_heun[i], S, k, panic) + this.f(t+h, pred_heun, S, k, panic)));
            
            const r = r_rk4[i];
            const k1 = h * this.f(t, r, S, k, panic);
            const k2 = h * this.f(t + h/2, r + k1/2, S, k, panic);
            const k3 = h * this.f(t + h/2, r + k2/2, S, k, panic);
            const k4 = h * this.f(t + h, r + k3, S, k, panic);
            r_rk4.push(r + (k1 + 2*k2 + 2*k3 + k4) / 6);
        }

        const critValue = R0 * 0.2;
        this.currentData = { t: t_vals, euler: r_euler, heun: r_heun, rk4: r_rk4, critValue };
        this.displayResults(t_vals, r_euler, r_heun, r_rk4, R0, S, k, panic, critValue);
    },

    displayResults(t, euler, heun, rk4, R0, S, k, panic, critValue) {
        document.getElementById('results-b').style.display = 'block';
        document.getElementById('critical-value-display').innerText = critValue.toFixed(2);
        document.getElementById('final-euler').innerText = euler[euler.length-1].toFixed(4);
        document.getElementById('final-heun').innerText = heun[heun.length-1].toFixed(4);
        document.getElementById('final-rk4').innerText = rk4[rk4.length-1].toFixed(4);

        this.updateTable();

        const ctx = document.getElementById('chart-b').getContext('2d');
        if (this.myChart) this.myChart.destroy();
        this.myChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: t,
                datasets: [
                    { label: 'Euler', data: euler, borderColor: '#ff6384', borderWidth: 1, pointRadius: 0, fill: false },
                    { label: 'Heun', data: heun, borderColor: '#36a2eb', borderWidth: 1, pointRadius: 0, fill: false },
                    { label: 'Runge-Kutta 4', data: rk4, borderColor: '#0d1233', borderWidth: 2, pointRadius: 0, fill: false },
                    { label: 'Umbral Crítico', data: new Array(t.length).fill(critValue), borderColor: 'red', borderDash: [5, 5], borderWidth: 1, pointRadius: 0, fill: false }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    x: { title: { display: true, text: 'Tiempo (Días)' } },
                    y: { title: { display: true, text: 'Reserva' }, beginAtZero: true }
                }
            }
        });

        let critDay = "No alcanzado";
        for(let i=0; i<rk4.length; i++) { if(rk4[i] <= critValue) { critDay = t[i]; break; } }

        document.getElementById('interpretation-text-b').innerHTML = `
            <div class="analysis-box">
                <h6 class="text-dark-blue mb-3 border-bottom pb-2 fw-bold">Interpretación de los Modelos de Predicción</h6>
                
                <div class="row g-2 mb-4">
                    <div class="col-12">
                        <div class="p-3 border-start border-4 border-danger bg-light bg-opacity-50 rounded-end mb-2">
                            <p class="mb-1 small">
                                <span class="badge bg-danger me-2">Predicción Euler</span>
                                El valor final proyectado (<strong>${euler[euler.length-1].toFixed(4)} unidades</strong>) representa el stock remanente estimado mediante una extrapolación lineal simple.
                            </p>
                            <p class="x-small text-muted mb-0">
                                <strong>• Causa del Resultado:</strong> Este número se obtuvo siguiendo la pendiente inicial de cada día sin correcciones; es el modelo más optimista o pesimista dependiendo de la curvatura, pero sirve como <strong>punto de referencia rápido</strong> para escenarios de baja complejidad.
                            </p>
                        </div>
                    </div>
                    <div class="col-12">
                        <div class="p-3 border-start border-4 border-primary bg-light bg-opacity-50 rounded-end mb-2">
                            <p class="mb-1 small">
                                <span class="badge bg-primary me-2">Predicción Heun</span>
                                El valor final proyectado (<strong>${heun[heun.length-1].toFixed(4)} unidades</strong>) indica un nivel de reserva ajustado mediante el promedio de dos tendencias.
                            </p>
                            <p class="x-small text-muted mb-0">
                                <strong>• Causa del Resultado:</strong> Al promediar la pendiente al inicio y al final del paso, este método "corrige" la dirección de Euler, eliminando gran parte del error sistemático y proporcionando una base sólida para <strong>alertas tempranas</strong> de desabastecimiento.
                            </p>
                        </div>
                    </div>
                    <div class="col-12">
                        <div class="p-3 border-start border-4 border-info bg-light bg-opacity-50 rounded-end mb-4">
                            <p class="mb-1 small">
                                <span class="badge bg-info me-2">Predicción RK4</span>
                                El valor final proyectado (<strong>${rk4[rk4.length-1].toFixed(4)} unidades</strong>) es el resultado de mayor fidelidad técnica, representando el estado más probable de la reserva física.
                            </p>
                            <p class="x-small text-muted mb-0">
                                <strong>• Causa del Resultado:</strong> Este valor se obtuvo mediante el pesaje de 4 muestras estratégicas de la tasa de consumo. Debido a su precisión superior, este es el dato que se usará para <strong>autorizar medidas de racionamiento obligatorias</strong> o declarar el estado de emergencia.
                            </p>
                        </div>
                    </div>
                </div>

                <div class="alert alert-primary border-0 shadow-sm d-flex align-items-center mb-4">
                    <i class="bi bi-star-fill me-3 h4 mb-0"></i>
                    <div>
                        <strong class="d-block">Método Más Efectivo: Runge-Kutta de 4to Orden (RK4)</strong>
                        <span class="small">Técnicamente, el <strong>RK4</strong> es el ganador absoluto en precisión. A diferencia de Euler (lineal) o Heun (ajustado), el RK4 minimiza el error acumulado a niveles insignificantes, convirtiéndolo en el único modelo de esta lista capaz de simular la complejidad de un vaciado de reservas real con fiabilidad científica.</span>
                    </div>
                </div>

                <h6 class="text-dark-blue mb-3 border-bottom pb-2 text-uppercase fw-bold" style="font-size: 0.85rem;">Respuestas al Desafío Técnico</h6>
                
                <div class="mb-3">
                    <p class="mb-0 fw-bold small">• ¿En cuántos días la reserva llega a un nivel crítico?</p>
                    <p class="ms-3 small text-muted">El nivel de peligro (${critValue.toFixed(2)}) se alcanza en el <strong>día ${critDay}</strong> según el modelo RK4.</p>
                </div>

                <div class="mb-3">
                    <p class="mb-0 fw-bold small">• ¿Qué pasa si aumenta el consumo diario?</p>
                    <p class="ms-3 small text-muted">El pánico actúa como un acelerador del vaciado, empujando la curva hacia el colapso mucho antes de lo previsto por un consumo normal.</p>
                </div>

                <div class="mb-3">
                    <p class="mb-0 fw-bold small">• ¿Qué pasa si se reduce el abastecimiento?</p>
                    <p class="ms-3 small text-muted">Sin suministro (S), la reserva cae de forma lineal y agresiva, eliminando cualquier posibilidad de equilibrio en el stock.</p>
                </div>

                <div class="mb-3">
                    <p class="mb-0 fw-bold small">• ¿Qué método da una aproximación más estable?</p>
                    <p class="ms-3 small text-muted">El <strong>Runge-Kutta de 4to Orden</strong> es el más robusto, ya que minimiza el error acumulado en cada paso temporal.</p>
                </div>

                <div class="mb-0">
                    <p class="mb-0 fw-bold small">• ¿Cuál es la diferencia entre Euler, Heun y RK4?</p>
                    <p class="ms-3 small text-muted">Euler toma 1 muestra de la pendiente; Heun promedia 2; RK4 promedia 4 muestras ponderadas, logrando la mayor fidelidad posible a la realidad física.</p>
                </div>
            </div>
        `;
    }
};
