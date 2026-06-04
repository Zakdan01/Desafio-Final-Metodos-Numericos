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
            <div class="problem-context mb-4 p-3 border-start border-4 border-primary bg-light rounded">
                <h6 class="fw-bold text-dark-blue"><i class="bi bi-wallet2 me-2"></i>Problema Real: Gasto Familiar Acumulado</h6>
                <p class="small mb-0 text-dark">La inflación afecta el gasto total que una familia debe desembolsar. Este escenario calcula el área bajo la curva de la tasa de gasto para determinar el consumo real y la pérdida del poder adquisitivo.</p>
            </div>

            <div class="instructions mb-4">
                <h5><i class="bi bi-info-circle me-2"></i>Cálculo de Costo Acumulado</h5>
                <div class="alert alert-info py-2 shadow-sm mb-4">
                    <h6 class="alert-heading small fw-bold mb-1">Guía de Llenado:</h6>
                    <ul class="x-small mb-0">
                        <li><strong>Día (t):</strong> Ingrese los días (0, 2, 4...). Intervalos constantes (mismo <strong>h</strong>).</li>
                        <li><strong>n (Intervalos):</strong> Si tiene 6 días, tiene <strong>n=5</strong> intervalos.</li>
                    </ul>
                </div>
                <div class="row g-3 mb-3 text-center">
                    <div class="col-md-4"><div class="p-2 border rounded bg-white shadow-sm h-100"><strong class="text-success small d-block">Trapecio</strong><span class="x-small text-muted">Cualquier n.</span></div></div>
                    <div class="col-md-4"><div class="p-2 border rounded bg-white shadow-sm h-100"><strong class="text-primary small d-block">Simpson 1/3</strong><span class="x-small text-muted">n PAR.</span></div></div>
                    <div class="col-md-4"><div class="p-2 border rounded bg-white shadow-sm h-100"><strong class="text-warning small d-block">Simpson 3/8</strong><span class="x-small text-muted">n MULT. DE 3.</span></div></div>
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
                <div class="mt-4 p-3 bg-white rounded shadow-sm border-start border-4 border-info"><h6 class="small fw-bold">Interpretación</h6><div id="interpretation-d"></div></div>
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
            <div class="mb-3"><h6 class="text-primary fw-bold">Regla del Trapecio</h6><p class="small">Suma áreas de trapecios (rectas entre puntos). Método lineal simple.</p></div>
            <div class="mb-3"><h6 class="text-primary fw-bold">Simpson 1/3</h6><p class="small">Aproxima con parábolas. Requiere n par. Mayor precisión.</p></div>
            <div><h6 class="text-primary fw-bold">Simpson 3/8</h6><p class="small">Aproxima con curvas cúbicas. Requiere n múltiplo de 3.</p></div>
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
                <h6 class="text-dark-blue mb-3 border-bottom pb-2 fw-bold">Significado de los Resultados</h6>
                
                <div class="row g-3 mb-4">
                    <div class="col-12">
                        <div class="p-3 bg-light border-start border-3 border-secondary">
                            <ul class="x-small mb-0">
                                <li><strong>Trapecio (${resT.toFixed(2)} Bs):</strong> Gasto bajo crecimiento lineal simple.</li>
                                <li><strong>Simpson 1/3 (${resS13 ? resS13.toFixed(2) + ' Bs' : 'N/A'}):</strong> Refinamiento parabólico de la trayectoria.</li>
                                <li><strong>Simpson 3/8 (${resS38 ? resS38.toFixed(2) + ' Bs' : 'N/A'}):</strong> Mayor precisión para modelado complejo.</li>
                            </ul>
                            <div class="mt-2 small fw-bold text-primary">
                                <i class="bi bi-check-circle-fill me-1"></i> Método más preciso aplicado: ${met}
                            </div>
                        </div>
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
