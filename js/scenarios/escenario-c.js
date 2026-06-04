const EscenarioC = {
    myChart: null,
    points: [
        { x: 1, y: 8 },
        { x: 5, y: 10 },
        { x: 10, y: 13 },
        { x: 15, y: 16 },
        { x: 20, y: 19 },
        { x: 30, y: 22 }
    ],

    init() {
        const container = document.getElementById('content-c');
        container.innerHTML = `
            <div class="problem-context mb-4 p-3 border-start border-4 border-primary bg-light rounded">
                <h6 class="fw-bold text-dark-blue"><i class="bi bi-graph-up-arrow me-2"></i>Problema Real: Reconstrucción de Precios</h6>
                <p class="small mb-0 text-dark">En mercados desestabilizados, el registro de precios suele ser incompleto y disperso. Este escenario utiliza métodos de interpolación para unir los puntos de datos conocidos y reconstruir la trayectoria completa del costo de un producto durante el mes.</p>
            </div>

            <div class="instructions mb-4">
                <h5><i class="bi bi-info-circle me-2"></i>Guía de Interpolación de Precios</h5>
                <div class="row g-3 mb-3 text-center">
                    <div class="col-md-4"><div class="p-2 border rounded bg-white shadow-sm h-100"><strong class="text-primary small d-block">Día (x)</strong><span class="x-small text-muted">Día del registro.</span></div></div>
                    <div class="col-md-4"><div class="p-2 border rounded bg-white shadow-sm h-100"><strong class="text-primary small d-block">Precio (y)</strong><span class="x-small text-muted">Valor en Bs.</span></div></div>
                    <div class="col-md-4"><div class="p-2 border rounded bg-white shadow-sm h-100"><strong class="text-primary small d-block">Día a Predecir</strong><span class="x-small text-muted">Fecha a estimar.</span></div></div>
                </div>
            </div>

            <div class="row mb-4">
                <div class="col-lg-6 mx-auto">
                    <div class="card shadow-sm">
                        <div class="card-header bg-dark-blue text-white d-flex justify-content-between align-items-center py-2">
                            <h6 class="m-0" style="font-size: 0.9rem;">Registro de Precios Dispersos</h6>
                            <button class="btn btn-info btn-sm table-action-btn" onclick="EscenarioC.addRow()"><i class="bi bi-plus-lg"></i> Añadir</button>
                        </div>
                        <div class="card-body p-0">
                            <table class="table table-sm table-hover mb-0">
                                <thead><tr><th class="text-center">Día</th><th class="text-center">Precio (Bs)</th><th class="text-center">Acción</th></tr></thead>
                                <tbody id="points-body"></tbody>
                            </table>
                        </div>
                        <div class="card-footer bg-light py-3">
                            <div class="row g-3 align-items-center justify-content-center">
                                <div class="col-auto"><label class="fw-bold small mb-0">Día a consultar:</label></div>
                                <div class="col-auto" style="width: 80px;"><input type="number" id="predict-x" class="form-control form-control-sm text-center" value="12"></div>
                                <div class="col-auto"><button class="btn btn-primary btn-sm px-3" onclick="EscenarioC.solve()"><i class="bi bi-graph-up me-1"></i>Calcular</button></div>
                                <div class="col-auto"><button class="btn btn-outline-info btn-sm" onclick="EscenarioC.showAllAlgorithms()"><i class="bi bi-book me-1"></i>Fundamento</button></div>
                                <div class="col-auto"><button class="btn btn-outline-secondary btn-sm" onclick="EscenarioC.reset()"><i class="bi bi-arrow-counterclockwise"></i></button></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div id="results-c" style="display:none;">
                <div class="row g-3 mb-4">
                    <div class="col-md-4"><div class="card bg-light border-0 shadow-sm p-2 text-center border-bottom border-3 border-danger"><div class="x-small fw-bold text-muted">LAGRANGE</div><div class="h6 m-0 text-danger" id="res-lagrange">0.00</div></div></div>
                    <div class="col-md-4"><div class="card bg-light border-0 shadow-sm p-2 text-center border-bottom border-3 border-primary"><div class="x-small fw-bold text-muted">NEWTON</div><div class="h6 m-0 text-primary" id="res-newton">0.00</div></div></div>
                    <div class="col-md-4"><div class="card bg-info-subtle border-0 shadow-sm p-2 text-center border-bottom border-3 border-info"><div class="x-small fw-bold text-info-emphasis">SPLINES</div><div class="h6 m-0 text-dark-blue" id="res-splines">0.00</div></div></div>
                </div>
                <div class="card shadow-sm p-3 mb-4"><div style="height: 300px;"><canvas id="chart-c"></canvas></div></div>
                <div class="card result-card shadow-sm p-4"><div id="interpretation-text-c"></div></div>
            </div>
        `;
        this.renderPoints();
    },

    renderPoints() {
        const body = document.getElementById('points-body');
        body.innerHTML = '';
        this.points.sort((a, b) => a.x - b.x);
        this.points.forEach((p, i) => {
            body.innerHTML += `<tr>
                <td><input type="number" class="form-control form-control-sm text-center" value="${p.x}" onchange="EscenarioC.updatePoint(${i}, 'x', this.value)"></td>
                <td><input type="number" class="form-control form-control-sm text-center" value="${p.y}" onchange="EscenarioC.updatePoint(${i}, 'y', this.value)"></td>
                <td class="text-center"><button class="btn text-danger btn-sm p-0" onclick="EscenarioC.removeRow(${i})"><i class="bi bi-trash"></i></button></td>
            </tr>`;
        });
    },

    addRow() { const lastX = this.points.length > 0 ? Math.max(...this.points.map(p => p.x)) : 0; this.points.push({ x: lastX + 1, y: 0 }); this.renderPoints(); },

    showAllAlgorithms() {
        const body = document.getElementById('algorithm-modal-body');
        body.innerHTML = `
            <div class="mb-3"><h6 class="text-primary fw-bold">Lagrange</h6><p class="small">Usa polinomios base para crear una curva única que pasa por todos los puntos.</p></div>
            <div class="mb-3"><h6 class="text-primary fw-bold">Newton</h6><p class="small">Usa diferencias divididas; es más eficiente para añadir nuevos datos.</p></div>
            <div><h6 class="text-primary fw-bold">Splines Cúbicos</h6><p class="small">Usa trozos de curvas suaves, evitando oscilaciones irreales.</p></div>
        `;
        new bootstrap.Modal(document.getElementById('algorithmModal')).show();
    },

    removeRow(index) { this.points.splice(index, 1); this.renderPoints(); },
    updatePoint(index, field, value) { this.points[index][field] = parseFloat(value); },
    reset() { this.points = [{ x: 1, y: 8 }, { x: 5, y: 10 }, { x: 10, y: 13 }, { x: 15, y: 16 }, { x: 20, y: 19 }, { x: 30, y: 22 }]; this.init(); if (this.myChart) this.myChart.destroy(); },

    methods: {
        lagrange(pts, x) {
            let res = 0;
            for (let i = 0; i < pts.length; i++) {
                let term = pts[i].y;
                for (let j = 0; j < pts.length; j++) if (i !== j) term *= (x - pts[j].x) / (pts[i].x - pts[j].x);
                res += term;
            }
            return res;
        },
        newton(pts, x) {
            const n = pts.length, f = Array.from({ length: n }, () => new Array(n).fill(0));
            for (let i = 0; i < n; i++) f[i][0] = pts[i].y;
            for (let j = 1; j < n; j++) for (let i = 0; i < n - j; i++) f[i][j] = (f[i+1][j-1] - f[i][j-1]) / (pts[i+j].x - pts[i].x);
            let res = f[0][0], prod = 1;
            for (let i = 1; i < n; i++) { prod *= (x - pts[i-1].x); res += f[0][i] * prod; }
            return res;
        },
        splines(pts, x) {
            const n = pts.length - 1; if (n < 2) return this.methods.lagrange(pts, x);
            const h = []; for (let i = 0; i < n; i++) h.push(pts[i+1].x - pts[i].x);
            const a = [0]; for (let i = 1; i < n; i++) a.push((3/h[i])*(pts[i+1].y - pts[i].y) - (3/h[i-1])*(pts[i].y - pts[i-1].y));
            const l = [1], mu = [0], z = [0];
            for (let i = 1; i < n; i++) { l.push(2*(pts[i+1].x - pts[i-1].x) - h[i-1]*mu[i-1]); mu.push(h[i]/l[i]); z.push((a[i] - h[i-1]*z[i-1])/l[i]); }
            l.push(1); z.push(0); const c = new Array(n+1).fill(0), b = new Array(n).fill(0), d = new Array(n).fill(0);
            for (let j = n-1; j >= 0; j--) { c[j] = z[j] - mu[j]*c[j+1]; b[j] = (pts[j+1].y - pts[j].y)/h[j] - h[j]*(c[j+1] + 2*c[j])/3; d[j] = (c[j+1] - c[j])/(3*h[j]); }
            let i = 0; while (i < n - 1 && x > pts[i+1].x) i++;
            const dx = x - pts[i].x; return pts[i].y + b[i]*dx + c[i]*dx*dx + d[i]*dx*dx*dx;
        }
    },

    solve() {
        this.points.sort((a, b) => a.x - b.x);
        const px = parseFloat(document.getElementById('predict-x').value);
        const yL = this.methods.lagrange(this.points, px), yN = this.methods.newton(this.points, px), yS = this.methods.splines(this.points, px);
        document.getElementById('results-c').style.display = 'block';
        document.getElementById('res-lagrange').innerText = yL.toFixed(2) + " Bs";
        document.getElementById('res-newton').innerText = yN.toFixed(2) + " Bs";
        document.getElementById('res-splines').innerText = yS.toFixed(2) + " Bs";
        this.displayChart(px, yS); this.interpret(px, yL, yN, yS);
    },

    displayChart(px, py) {
        const ctx = document.getElementById('chart-c').getContext('2d');
        if (this.myChart) this.myChart.destroy();
        const dx = this.points.map(p => p.x), minX = Math.min(...dx), maxX = Math.max(...dx, px);
        const cS = [], cL = [], cN = [];
        for (let x = minX; x <= maxX; x += 0.5) {
            cS.push({ x: x, y: this.methods.splines(this.points, x) });
            cL.push({ x: x, y: this.methods.lagrange(this.points, x) });
            cN.push({ x: x, y: this.methods.newton(this.points, x) });
        }
        this.myChart = new Chart(ctx, {
            type: 'line',
            data: {
                datasets: [
                    { label: 'Reales', data: this.points, backgroundColor: '#0d1233', showLine: false, pointRadius: 5 },
                    { label: 'Splines', data: cS, borderColor: '#36a2eb', borderWidth: 2, pointRadius: 0, fill: false },
                    { label: 'Polinomio', data: cL, borderColor: '#ff6384', borderDash: [5, 5], borderWidth: 1, pointRadius: 0, fill: false },
                    { label: 'Predicción', data: [{x: px, y: py}], backgroundColor: 'red', pointRadius: 8 }
                ]
            },
            options: { responsive: true, maintainAspectRatio: false, scales: { x: { type: 'linear', position: 'bottom' } } }
        });
    },

    interpret(px, yL, yN, yS) {
        const maxP = Math.max(...this.points.map(p => p.y)), minP = Math.min(...this.points.map(p => p.y)), trend = this.points[this.points.length-1].y > this.points[0].y ? 'ALCISTA' : 'A LA BAJA';
        document.getElementById('interpretation-text-c').innerHTML = `
            <div class="analysis-box">
                <h6 class="text-dark-blue mb-3 border-bottom pb-2 fw-bold">Análisis de Interpolación</h6>
                <div class="p-3 bg-light border-start border-3 border-secondary mb-4">
                    <p class="mb-1 small"><strong>¿Qué indican los métodos?</strong></p>
                    <p class="x-small mb-0 text-muted">Lagrange y Newton crean un modelo global exacto en los puntos conocidos. Splines Cúbicos ofrece la trayectoria más realista al unir los puntos con curvas suaves independientes por tramo.</p>
                </div>

                <h6 class="text-dark-blue mb-3 border-bottom pb-2 text-uppercase fw-bold" style="font-size: 0.85rem;">Respuestas al Desafío Técnico</h6>
                
                <div class="mb-3">
                    <p class="mb-0 fw-bold small">• ¿Cuál sería el precio aproximado en un día sin dato?</p>
                    <p class="ms-3 small text-muted">Para el <strong>día ${px}</strong>, la curva reconstruida sugiere un precio de <strong>${yS.toFixed(2)} Bs</strong>.</p>
                </div>

                <div class="mb-3">
                    <p class="mb-0 fw-bold small">• ¿Cómo se comporta la curva de precios durante el mes?</p>
                    <p class="ms-3 small text-muted">La tendencia es claramente <strong>${trend}</strong>. El mercado ha oscilado un máximo de ${(maxP-minP).toFixed(2)} Bs.</p>
                </div>

                <div class="mb-3">
                    <p class="mb-0 fw-bold small">• ¿Qué producto tuvo mayor incremento?</p>
                    <p class="ms-3 small text-muted">El producto analizado pasó de ${this.points[0].y} Bs a ${this.points[this.points.length-1].y} Bs, un aumento del <strong>${((this.points[this.points.length-1].y/this.points[0].y-1)*100).toFixed(2)}%</strong>.</p>
                </div>

                <div class="mb-3">
                    <p class="mb-0 fw-bold small">• ¿Qué tan confiable es la interpolación?</p>
                    <p class="ms-3 small text-muted">Es altamente confiable para reconstruir trayectorias históricas. Los Splines Cúbicos minimizan el error de oscilación (Runge), dando una curva económica estable.</p>
                </div>

                <div class="mb-0">
                    <p class="mb-0 fw-bold small">• ¿Qué pasa si los datos son muy dispersos?</p>
                    <p class="ms-3 small text-muted">La falta de datos genera "zonas de sombra" donde el modelo podría ignorar picos repentinos de especulación ocurridos entre los registros conocidos.</p>
                </div>
            </div>
        `;
    }
};
