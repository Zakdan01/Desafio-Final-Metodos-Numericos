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
            <div class="problem-context mb-4 p-4 border-start border-5 border-purple bg-white shadow-sm rounded">
                <h5 class="fw-bold text-dark-blue mb-3"><i class="bi bi-graph-up-arrow me-2"></i>Escenario Real: Reconstrucción de Precios en Crisis</h5>
                <p class="mb-0 text-secondary leading-relaxed">
                    En mercados inestables, los registros de precios suelen ser fragmentados o incompletos. Este simulador utiliza <strong>Métodos de Interpolación</strong> para "conectar los puntos" y descubrir la tendencia oculta entre los datos conocidos.
                    <br><br>
                    Al reconstruir la curva de costos, es posible estimar valores para días donde no hubo registro oficial y analizar la volatilidad del mercado, permitiendo una planificación financiera familiar más robusta frente a la especulación.
                </p>
            </div>

            <div class="instructions mb-4">
                <h5 class="fw-bold mb-3"><i class="bi bi-map me-2"></i>Guía de Análisis: Trazado de Tendencias</h5>
                <div class="row g-3 mb-4">
                    <div class="col-md-4">
                        <div class="p-3 border-0 rounded bg-purple-light h-100 position-relative">
                            <span class="position-absolute top-0 start-0 translate-middle badge rounded-pill badge-purple">1</span>
                            <strong class="text-purple d-block mb-1">Carga el Historial</strong>
                            <p class="x-small text-muted mb-0">Añade los días y los precios registrados que tengas disponibles. Cuantos más puntos, más precisa será la curva.</p>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="p-3 border-0 rounded bg-purple-light h-100 position-relative">
                            <span class="position-absolute top-0 start-0 translate-middle badge rounded-pill badge-purple">2</span>
                            <strong class="text-purple d-block mb-1">Define la Consulta</strong>
                            <p class="x-small text-muted mb-0">Ingresa el día específico que te falta en el registro para que el sistema estime su valor de mercado.</p>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="p-3 border-0 rounded bg-purple-light h-100 position-relative">
                            <span class="position-absolute top-0 start-0 translate-middle badge rounded-pill badge-purple">3</span>
                            <strong class="text-purple d-block mb-1">Interpreta la Curva</strong>
                            <p class="x-small text-muted mb-0">Compara los modelos. Los <strong>Splines Cúbicos</strong> suelen dar el comportamiento más natural y menos "nervioso".</p>
                        </div>
                    </div>
                </div>

                <div class="bg-light p-3 rounded border">
                    <h6 class="fw-bold small text-dark-blue mb-3"><i class="bi bi-book me-2"></i>Diccionario de Parámetros</h6>
                    <div class="row g-3">
                        <div class="col-md-6">
                            <ul class="list-unstyled x-small mb-0">
                                <li class="mb-2"><strong><i class="bi bi-calendar3 text-purple me-1"></i> Día (x):</strong> La variable independiente que representa el momento del registro.</li>
                                <li><strong><i class="bi bi-currency-dollar text-purple me-1"></i> Precio (y):</strong> El valor monetario registrado en ese día específico.</li>
                            </ul>
                        </div>
                        <div class="col-md-6">
                            <ul class="list-unstyled x-small mb-0">
                                <li class="mb-2"><strong><i class="bi bi-search text-purple me-1"></i> Día a Consultar:</strong> El punto exacto en la línea de tiempo donde quieres estimar el precio.</li>
                                <li><strong><i class="bi bi-bezier2 text-purple me-1"></i> Splines:</strong> Uniones de curvas suaves que evitan oscilaciones artificiales (Efecto Runge).</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            <div class="row mb-4">
                <div class="col-lg-6 mx-auto">
                    <div class="card shadow-sm">
                        <div class="card-header bg-dark-blue text-white d-flex justify-content-between align-items-center py-2">
                            <h6 class="m-0" style="font-size: 0.9rem;">Registro de Precios Dispersos</h6>
                            <button class="btn btn-purple btn-sm table-action-btn" onclick="EscenarioC.addRow()"><i class="bi bi-plus-lg"></i> Añadir</button>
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
                                <div class="col-auto"><button class="btn btn-purple btn-sm px-3" onclick="EscenarioC.solve()"><i class="bi bi-graph-up me-1"></i>Calcular</button></div>
                                <div class="col-auto"><button class="btn btn-outline-purple btn-sm" onclick="EscenarioC.showAllAlgorithms()"><i class="bi bi-book me-1"></i>Fundamento</button></div>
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
                    <div class="col-md-4"><div class="card bg-purple-light border-0 shadow-sm p-2 text-center border-bottom border-3 border-purple"><div class="x-small fw-bold text-purple">SPLINES</div><div class="h6 m-0 text-dark-blue" id="res-splines">0.00</div></div></div>
                </div>
                <div class="card shadow-sm p-3 mb-4"><div style="height: 300px;"><canvas id="chart-c"></canvas></div></div>
                <div class="card result-card shadow-sm p-4"><div class="card border-0 bg-white p-2 small" id="interpretation-text-c"></div></div>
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
            <div class="mb-4">
                <h5 class="text-primary fw-bold">Interpolación de Lagrange</h5>
                <p class="small leading-relaxed">Imagina que quieres crear una sola fórmula que pase exactamente por todos tus puntos de precio. Lagrange lo logra sumando varios polinomios especiales que valen "1" en el punto que te interesa y "0" en todos los demás.
                <br><br><strong>Uso en precios:</strong> Es elegante y matemáticamente perfecto para pocos puntos, pero puede volverse muy inestable (oscilar demasiado) si añades muchos registros.</p>
            </div>
            <div class="mb-4">
                <h5 class="text-primary fw-bold">Interpolación de Newton</h5>
                <p class="small leading-relaxed">Funciona de forma acumulativa usando "Diferencias Divididas". Es como construir una pared ladrillo a ladrillo; si añades un nuevo día con su precio, no tienes que rehacer todo el cálculo, solo añades un piso más.
                <br><br><strong>Uso en precios:</strong> Es computacionalmente más eficiente que Lagrange cuando el registro de mercado crece constantemente.</p>
            </div>
            <div class="mb-0">
                <h5 class="text-primary fw-bold">Splines Cúbicos</h5>
                <p class="small leading-relaxed">Es el método más realista para la economía. En lugar de una sola curva gigante para todo el mes, une cada par de puntos con una "mini-curva" suave de tercer grado.
                <br><br><strong>Uso en precios:</strong> Garantiza que la transición entre un día y otro sea fluida y natural, evitando saltos bruscos o curvas imposibles que otros métodos polinómicos podrían generar.</p>
            </div>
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
                <h6 class="text-dark-blue mb-3 border-bottom pb-2 fw-bold">Análisis Procedimental de Precios</h6>
                
                <div class="row g-2 mb-4">
                    <div class="col-12">
                        <div class="p-3 border-start border-4 border-danger bg-light bg-opacity-50 rounded-end mb-2">
                            <p class="mb-1 small">
                                <span class="badge bg-danger me-2">Modelo Lagrange</span>
                                El precio estimado para el día <strong>${px}</strong> es de <strong>${yL.toFixed(2)} Bs</strong>.
                            </p>
                            <p class="x-small text-muted mb-0">
                                <strong>• Proceso:</strong> Este valor se obtuvo mediante un polinomio global de grado ${this.points.length - 1}. Aunque es exacto en los puntos registrados, su tendencia puede ser errática (oscilante) debido al <em>Fenómeno de Runge</em> al intentar unir todos los datos en una sola curva rígida.
                            </p>
                        </div>
                    </div>
                    <div class="col-12">
                        <div class="p-3 border-start border-4 border-primary bg-light bg-opacity-50 rounded-end mb-2">
                            <p class="mb-1 small">
                                <span class="badge bg-primary me-2">Modelo Newton</span>
                                El precio estimado para el día <strong>${px}</strong> es de <strong>${yN.toFixed(2)} Bs</strong>.
                            </p>
                            <p class="x-small text-muted mb-0">
                                <strong>• Proceso:</strong> Obtenido mediante diferencias divididas de forma incremental. Al igual que Lagrange, ofrece una visión global del mes, pero es el método ideal si se planea <strong>añadir nuevos registros diarios</strong> sin recalculitarlos desde cero.
                            </p>
                        </div>
                    </div>
                    <div class="col-12">
                        <div class="p-3 border-start border-4 border-purple bg-light bg-opacity-50 rounded-end mb-4">
                            <p class="mb-1 small">
                                <span class="badge badge-purple me-2 text-white">Modelo Splines</span>
                                El precio estimado para el día <strong>${px}</strong> es de <strong>${yS.toFixed(2)} Bs</strong>.
                            </p>
                            <p class="x-small text-muted mb-0">
                                <strong>• Proceso:</strong> Este resultado proviene de una reconstrucción por tramos usando curvas cúbicas suaves. Asegura que la transición de precios entre días sea natural y evita los saltos bruscos artificiales de los modelos anteriores.
                            </p>
                        </div>
                    </div>
                </div>

                <div class="alert bg-purple-light border-purple border-0 shadow-sm d-flex align-items-center mb-4">
                    <i class="bi bi-star-fill text-purple me-3 h4 mb-0"></i>
                    <div>
                        <strong class="d-block text-purple">Método Más Efectivo: Splines Cúbicos</strong>
                        <span class="small text-dark">Para el mercado de precios, los <strong>Splines</strong> son la opción superior. Al modelar el comportamiento tramo por tramo, evitan que un precio extremo en el día 1 afecte erróneamente la predicción del día 30, logrando la <strong>trayectoria económica más realista</strong>.</span>
                    </div>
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
