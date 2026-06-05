const EscenarioD = {
    myChart: null,
    points: [
        { x: 0, y: 50 },
        { x: 2, y: 55 },
        { x: 4, y: 62 },
        { x: 6, y: 70 },
        { x: 8, y: 75 },
        { x: 10, y: 80 }
    ],

    init() {
        const container = document.getElementById('content-d');
        container.innerHTML = `
            <div class="problem-context mb-4 p-4 border-start border-5 border-success bg-white shadow-sm rounded">
                <h5 class="fw-bold text-dark-blue mb-3"><i class="bi bi-wallet2 me-2"></i>Escenario Real: Gasto Familiar y Poder Adquisitivo</h5>
                <p class="mb-0 text-secondary leading-relaxed">
                    Durante periodos inflacionarios, no basta con saber el precio de hoy; lo que realmente importa es el <strong>Costo Acumulado</strong> a lo largo del tiempo. Este simulador utiliza <strong>Integración Numérica</strong> para calcular el gasto total real de una familia.
                    <br><br>
                    Al medir el "área bajo la curva" de la tasa de gasto, podemos determinar con precisión cuánto dinero extra ha tenido que desembolsar un hogar y cuantificar su <strong>pérdida de poder adquisitivo</strong> frente a la crisis.
                </p>
            </div>

            <div class="instructions mb-4">
                <h5 class="fw-bold mb-3"><i class="bi bi-calculator-fill me-2"></i>Guía de Integración: Midiendo el Impacto</h5>
                <div class="row g-3 mb-4">
                    <div class="col-md-4">
                        <div class="p-3 border-0 rounded bg-success bg-opacity-10 h-100 position-relative">
                            <span class="position-absolute top-0 start-0 translate-middle badge rounded-pill bg-success">1</span>
                            <strong class="text-success d-block mb-1">Registra los Gastos</strong>
                            <p class="x-small text-muted mb-0">Ingresa los días y el costo diario registrado. Asegúrate de que los días tengan la misma separación (intervalos constantes).</p>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="p-3 border-0 rounded bg-success bg-opacity-10 h-100 position-relative">
                            <span class="position-absolute top-0 start-0 translate-middle badge rounded-pill bg-success">2</span>
                            <strong class="text-success d-block mb-1">Calcula el Acumulado</strong>
                            <p class="x-small text-muted mb-0">El sistema aplicará las reglas de Newton-Cotes para hallar el área total. El método dependerá del número de intervalos (n).</p>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="p-3 border-0 rounded bg-success bg-opacity-10 h-100 position-relative">
                            <span class="position-absolute top-0 start-0 translate-middle badge rounded-pill bg-success">3</span>
                            <strong class="text-success d-block mb-1">Analiza el Impacto</strong>
                            <p class="x-small text-muted mb-0">Descubre la diferencia entre el gasto proyectado sin inflación y el gasto real acumulado durante el periodo.</p>
                        </div>
                    </div>
                </div>

                <div class="bg-light p-3 rounded border">
                    <h6 class="fw-bold small text-dark-blue mb-3"><i class="bi bi-book me-2"></i>Diccionario de Parámetros</h6>
                    <div class="row g-3">
                        <div class="col-md-6">
                            <ul class="list-unstyled x-small mb-0">
                                <li class="mb-2"><strong><i class="bi bi-calendar-check text-success me-1"></i> Día (x):</strong> Momento en el tiempo donde se toma la muestra de gasto.</li>
                                <li><strong><i class="bi bi-cash-stack text-success me-1"></i> Tasa de Gasto (y):</strong> El monto desembolsado por día en ese momento específico.</li>
                            </ul>
                        </div>
                        <div class="col-md-6">
                            <ul class="list-unstyled x-small mb-0">
                                <li class="mb-2"><strong><i class="bi bi-arrows-expand text-success me-1"></i> Intervalos (n):</strong> Número de segmentos entre los puntos (Días totales - 1).</li>
                                <li><strong><i class="bi bi-rulers text-success me-1"></i> Paso (h):</strong> El tamaño constante del intervalo entre días.</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            <div class="row mb-4">
                <div class="col-lg-5">
                    <div class="card shadow-sm h-100">
                        <div class="card-header bg-dark-blue text-white d-flex justify-content-between align-items-center py-2">
                            <h6 class="m-0" style="font-size: 0.9rem;">Datos de Tasa de Gasto <span id="n-counter-d" class="badge bg-info ms-1">n=5</span></h6>
                            <button class="btn btn-info btn-sm table-action-btn" onclick="EscenarioD.addRow()"><i class="bi bi-plus-lg"></i> Añadir</button>
                        </div>
                        <div class="card-body p-0"><table class="table table-sm table-hover mb-0"><thead><tr><th>Día</th><th>Costo</th><th>Acción</th></tr></thead><tbody id="points-body-d"></tbody></table></div>
                        <div class="card-footer bg-light text-center py-3 flex-wrap d-flex justify-content-center gap-2">
                            <button class="btn btn-primary btn-sm px-4" onclick="EscenarioD.solve()"><i class="bi bi-calculator me-1"></i>Calcular</button>
                            <button class="btn btn-outline-info btn-sm px-3" onclick="EscenarioD.showAllAlgorithms()"><i class="bi bi-book me-1"></i>Fundamento</button>
                            <button class="btn btn-outline-secondary btn-sm" onclick="EscenarioD.reset()"><i class="bi bi-arrow-counterclockwise"></i></button>
                        </div>
                    </div>
                </div>
                <div class="col-lg-7"><div class="card shadow-sm h-100 p-3"><canvas id="chart-d"></canvas></div></div>
            </div>

            <div id="results-d" style="display:none;">
                <div class="row g-3">
                    <div class="col-md-4"><div class="card p-2 text-center"><div class="x-small fw-bold">TRAPECIO</div><div class="h6 m-0 text-success" id="res-trapecio">0.00</div><div id="badge-trapecio"></div></div></div>
                    <div class="col-md-4"><div class="card p-2 text-center"><div class="x-small fw-bold">SIMPSON 1/3</div><div class="h6 m-0 text-primary" id="res-simpson13">0.00</div><div id="badge-simpson13"></div></div></div>
                    <div class="col-md-4"><div class="card p-2 text-center"><div class="x-small fw-bold">SIMPSON 3/8</div><div class="h6 m-0 text-warning" id="res-simpson38">0.00</div><div id="badge-simpson38"></div></div></div>
                </div>
                <div class="mt-4 p-4 bg-white rounded shadow-sm border-start border-4 border-info"><div id="interpretation-d"></div></div>
            </div>
        `;
        this.renderTable();
    },

    renderTable() {
        const tbody = document.getElementById('points-body-d');
        tbody.innerHTML = '';
        const n = this.points.length - 1;
        const nCounter = document.getElementById('n-counter-d');
        if (nCounter) nCounter.innerText = `n=${n}`;
        this.points.forEach((p, index) => {
            tbody.innerHTML += `<tr>
                <td><input type="number" class="form-control form-control-sm text-center" value="${p.x}" onchange="EscenarioD.updatePoint(${index}, 'x', this.value)"></td>
                <td><input type="number" class="form-control form-control-sm text-center" value="${p.y}" onchange="EscenarioD.updatePoint(${index}, 'y', this.value)"></td>
                <td class="text-center"><button class="btn btn-link text-danger p-0" onclick="EscenarioD.removeRow(${index})"><i class="bi bi-trash"></i></button></td>
            </tr>`;
        });
    },

    addRow() { const lastX = this.points.length > 0 ? this.points[this.points.length - 1].x : 0; this.points.push({ x: lastX + 1, y: 0 }); this.renderTable(); },
    removeRow(index) { if (this.points.length > 2) { this.points.splice(index, 1); this.renderTable(); } else alert("Mínimo 2 puntos."); },
    updatePoint(index, field, value) { this.points[index][field] = parseFloat(value); },
    reset() { this.points = [{ x: 0, y: 50 }, { x: 2, y: 55 }, { x: 4, y: 62 }, { x: 6, y: 70 }, { x: 8, y: 75 }, { x: 10, y: 80 }]; this.init(); if (this.myChart) this.myChart.destroy(); },

    showAllAlgorithms() {
        const body = document.getElementById('algorithm-modal-body');
        body.innerHTML = `
            <div class="mb-4">
                <h5 class="text-primary fw-bold">Regla del Trapecio</h5>
                <p class="small leading-relaxed">Es el método más directo. Une cada par de puntos con una línea recta, formando pequeños trapecios cuya área es fácil de calcular.
                <br><br><strong>Uso en costos:</strong> Es muy robusto y funciona con cualquier número de días, pero puede subestimar o sobreestimar el gasto si los precios cambian de forma muy curva.</p>
            </div>
            <div class="mb-4">
                <h5 class="text-primary fw-bold">Regla de Simpson 1/3</h5>
                <p class="small leading-relaxed">En lugar de líneas rectas, este método "ajusta" una parábola entre cada tres puntos. Esto permite capturar mejor las subidas y bajadas suaves de los precios.
                <br><br><strong>Requisito:</strong> Necesitas tener un número <strong>par</strong> de intervalos (n) para poder aplicarlo.</p>
            </div>
            <div class="mb-0">
                <h5 class="text-primary fw-bold">Regla de Simpson 3/8</h5>
                <p class="small leading-relaxed">Es aún más avanzado, utilizando polinomios de tercer grado (curvas cúbicas) para seguir la trayectoria de los datos. Ofrece una precisión superior en modelos con mucha volatilidad.
                <br><br><strong>Requisito:</strong> El número de intervalos (n) debe ser <strong>múltiplo de 3</strong>.</p>
            </div>
        `;
        new bootstrap.Modal(document.getElementById('algorithmModal')).show();
    },

    solve() {
        this.points.sort((a, b) => a.x - b.x);
        const n = this.points.length - 1, h = (this.points[n].x - this.points[0].x) / n;
        let cH = true; for (let i = 1; i < this.points.length; i++) if (Math.abs((this.points[i].x - this.points[i-1].x) - h) > 0.0001) cH = false;
        if (!cH) { alert("Intervalos deben ser constantes."); return; }
        const y = this.points.map(p => p.y);
        let resT = (h/2) * (y[0] + y[n] + 2 * y.slice(1, n).reduce((a,b)=>a+b, 0));
        let resS13 = (n % 2 === 0) ? (h/3) * (y[0] + y[n] + y.slice(1, n).reduce((s,v,i)=>(i+1)%2===0 ? s+2*v : s+4*v, 0)) : null;
        let resS38 = (n % 3 === 0) ? (3*h/8) * (y[0] + y[n] + y.slice(1, n).reduce((s,v,i)=>(i+1)%3===0 ? s+2*v : s+3*v, 0)) : null;
        
        document.getElementById('results-d').style.display = 'block';
        document.getElementById('res-trapecio').innerText = resT.toFixed(2);
        document.getElementById('res-simpson13').innerText = resS13 ? resS13.toFixed(2) : "---";
        document.getElementById('res-simpson38').innerText = resS38 ? resS38.toFixed(2) : "---";
        
        const mejor = resS38 || resS13 || resT;
        this.interpret(mejor, resT, resS13, resS38, n, h);
        this.renderChart(true);
    },

    renderChart(filled = false) {
        const ctx = document.getElementById('chart-d').getContext('2d');
        if (this.myChart) this.myChart.destroy();
        this.myChart = new Chart(ctx, {
            type: 'line',
            data: { labels: this.points.map(p => p.x), datasets: [{ label: 'Tasa (Bs/Día)', data: this.points.map(p => p.y), borderColor: '#0d1233', backgroundColor: filled ? 'rgba(13, 110, 253, 0.1)' : 'transparent', fill: true }] },
            options: { responsive: true, maintainAspectRatio: false }
        });
    },

    interpret(mejor, resT, resS13, resS38, n, h) {
        const actualS = mejor, iniR = this.points[0].y, per = this.points[n].x - this.points[0].x, spendW = iniR * per, loss = actualS - spendW;
        let met = resS38 ? "Simpson 3/8" : (resS13 ? "Simpson 1/3" : "Trapecio");
        
        document.getElementById('interpretation-d').innerHTML = `
            <div class="analysis-box">
                <h6 class="text-dark-blue mb-3 border-bottom pb-2 fw-bold">Análisis Procedimental del Gasto Acumulado</h6>
                
                <div class="row g-2 mb-4">
                    <div class="col-12">
                        <div class="p-3 border-start border-4 border-success bg-light bg-opacity-50 rounded-end mb-2">
                            <p class="mb-1 small">
                                <span class="badge bg-success me-2">Regla del Trapecio</span>
                                El gasto total acumulado calculado es de <strong>${resT.toFixed(2)} Bs</strong>.
                            </p>
                            <p class="x-small text-muted mb-0">
                                <strong>• Proceso:</strong> Este resultado se obtuvo conectando cada registro diario con líneas rectas. Representa un <strong>escenario de crecimiento lineal</strong>; es el cálculo más conservador y el único aplicable a cualquier cantidad de días registrados.
                            </p>
                        </div>
                    </div>
                    <div class="col-12">
                        <div class="p-3 border-start border-4 border-primary bg-light bg-opacity-50 rounded-end mb-2">
                            <p class="mb-1 small">
                                <span class="badge bg-primary me-2">Regla Simpson 1/3</span>
                                El gasto total acumulado calculado es de <strong>${resS13 ? resS13.toFixed(2) + ' Bs' : 'No Aplicable'}</strong>.
                            </p>
                            <p class="x-small text-muted mb-0">
                                <strong>• Proceso:</strong> Este valor se obtiene ajustando parábolas entre grupos de tres puntos. Logra capturar las <strong>curvaturas naturales del mercado</strong> con mayor fidelidad que el trapecio, siempre que se cuente con un número par de intervalos (n=${n}).
                            </p>
                        </div>
                    </div>
                    <div class="col-12">
                        <div class="p-3 border-start border-4 border-warning bg-light bg-opacity-50 rounded-end mb-4">
                            <p class="mb-1 small">
                                <span class="badge bg-warning text-dark me-2">Regla Simpson 3/8</span>
                                El gasto total acumulado calculado es de <strong>${resS38 ? resS38.toFixed(2) + ' Bs' : 'No Aplicable'}</strong>.
                            </p>
                            <p class="x-small text-muted mb-0">
                                <strong>• Proceso:</strong> Es el modelo de mayor precisión para este escenario, utilizando polinomios cúbicos para seguir la tasa de gasto. Es la herramienta definitiva para <strong>auditorías de costos volátiles</strong> donde los precios cambian bruscamente día tras día.
                            </p>
                        </div>
                    </div>
                </div>

                <div class="alert alert-success border-0 shadow-sm d-flex align-items-center mb-4">
                    <i class="bi bi-star-fill me-3 h4 mb-0"></i>
                    <div>
                        <strong class="d-block">Método Más Efectivo Aplicado: ${met}</strong>
                        <span class="small">Basado en el número de intervalos (n=${n}), el sistema ha seleccionado a <strong>${met}</strong> como la fuente de verdad. Este valor es el que debe usarse para <strong>cuantificar oficialmente la pérdida de poder adquisitivo</strong> y ajustar los presupuestos de ayuda social.</span>
                    </div>
                </div>

                <h6 class="text-dark-blue mb-3 border-bottom pb-2 text-uppercase fw-bold" style="font-size: 0.85rem;">Respuestas al Desafío Técnico</h6>
                
                <div class="mb-3">
                    <p class="mb-0 fw-bold small">• ¿Cuánto gastó una familia durante el mes?</p>
                    <p class="ms-3 small text-muted">El gasto total acumulado estimado es de <strong>${actualS.toFixed(2)} Bs</strong>.</p>
                </div>

                <div class="mb-3">
                    <p class="mb-0 fw-bold small">• ¿Cuánto hubiera gastado si los precios no subían?</p>
                    <p class="ms-3 small text-muted">Si el costo se mantenía en ${iniR.toFixed(2)} Bs/día, el gasto habría sido de <strong>${spendW.toFixed(2)} Bs</strong>.</p>
                </div>

                <div class="mb-3">
                    <p class="mb-0 fw-bold small">• ¿Cuál fue la pérdida aproximada del poder adquisitivo?</p>
                    <p class="ms-3 small text-muted">La familia perdió aproximadamente <strong>${loss.toFixed(2)} Bs</strong> por el incremento de costos.</p>
                </div>

                <div class="mb-3">
                    <p class="mb-0 fw-bold small">• ¿Qué método de integración fue más preciso?</p>
                    <p class="ms-3 small text-muted">${resS13 || resS38 ? 'Los métodos de Simpson son superiores al ajustar curvas suaves en lugar de líneas rectas.' : 'En este caso solo el Trapecio es aplicable debido al número de intervalos.'}</p>
                </div>

                <div class="mb-0">
                    <p class="mb-0 fw-bold small">• ¿Qué producto afectó más al gasto mensual?</p>
                    <p class="ms-3 small text-muted">Aquel cuya tasa de incremento sea más pronunciada (mayor área bajo su curva individual).</p>
                </div>
            </div>
        `;
    }
};
