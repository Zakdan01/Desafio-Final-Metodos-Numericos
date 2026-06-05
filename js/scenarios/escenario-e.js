const EscenarioE = {
    myChart: null,
    iterations: [],
    functions: {
        'precio': { name: 'Equilibrio de Precios', f: (x) => x*x - 10*x - 50, df: (x) => 2*x - 10, defaultRange: [10, 20], defaultX0: 15 },
        'stock': { name: 'Agotamiento de Reservas', f: (x) => 500 * Math.exp(-0.1 * x) - 100, df: (x) => -50 * Math.exp(-0.1 * x), defaultRange: [10, 25], defaultX0: 15 },
        'social': { name: 'Umbral de Conflicto', f: (x) => x*x*x - 20*x*x + 5, df: (x) => 3*x*x - 40*x, defaultRange: [15, 25], defaultX0: 18 }
    },

    init() {
        const container = document.getElementById('content-e');
        container.innerHTML = `
            <div class="problem-context mb-4 p-4 border-start border-5 border-warning bg-white shadow-sm rounded">
                <h5 class="fw-bold text-dark-blue mb-3"><i class="bi bi-exclamation-octagon-fill me-2"></i>Escenario Real: Detección de Umbrales Críticos</h5>
                <p class="mb-0 text-secondary leading-relaxed">
                    Toda crisis tiene un <strong>punto de no retorno</strong>. Este simulador aplica métodos de búsqueda de raíces para encontrar el valor exacto (el "cero") donde una situación se vuelve insostenible o alcanza un equilibrio precario.
                    <br><br>
                    Ya sea detectando el día exacto en que el stock se agota por completo o el precio máximo que disparará disturbios, encontrar estas <strong>raíces</strong> permite a los analistas predecir el momento preciso en que se deben activar los protocolos de emergencia.
                </p>
            </div>

            <div class="instructions mb-4">
                <h5 class="fw-bold mb-3"><i class="bi bi-bullseye me-2"></i>Guía de Búsqueda: Localizando el Quiebre</h5>
                <div class="row g-3 mb-4">
                    <div class="col-md-4">
                        <div class="p-3 border-0 rounded bg-warning bg-opacity-10 h-100 position-relative">
                            <span class="position-absolute top-0 start-0 translate-middle badge rounded-pill bg-warning text-dark">1</span>
                            <strong class="text-dark-orange d-block mb-1">Elige la Variable</strong>
                            <p class="x-small text-muted mb-0">Selecciona qué quieres monitorear: el equilibrio de precios, el agotamiento de stock o el umbral de conflicto social.</p>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="p-3 border-0 rounded bg-warning bg-opacity-10 h-100 position-relative">
                            <span class="position-absolute top-0 start-0 translate-middle badge rounded-pill bg-warning text-dark">2</span>
                            <strong class="text-dark-orange d-block mb-1">Ajusta el Rastreo</strong>
                            <p class="x-small text-muted mb-0">Define un rango de búsqueda [a, b] o una suposición inicial (x₀). La precisión dependerá de la <strong>Tolerancia</strong> definida.</p>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="p-3 border-0 rounded bg-warning bg-opacity-10 h-100 position-relative">
                            <span class="position-absolute top-0 start-0 translate-middle badge rounded-pill bg-warning text-dark">3</span>
                            <strong class="text-dark-orange d-block mb-1">Encuentra el Límite</strong>
                            <p class="x-small text-muted mb-0">Haz clic en Calcular para ver cómo el algoritmo "acorrala" la raíz y visualiza el punto exacto de cruce en el gráfico.</p>
                        </div>
                    </div>
                </div>

                <div class="bg-light p-3 rounded border">
                    <h6 class="fw-bold small text-dark-blue mb-3"><i class="bi bi-book me-2"></i>Diccionario de Parámetros</h6>
                    <div class="row g-3">
                        <div class="col-md-6">
                            <ul class="list-unstyled x-small mb-0">
                                <li class="mb-2"><strong><i class="bi bi-rulers text-warning me-1"></i> Rango [a, b]:</strong> Límites inferior y superior donde sospechas que ocurre el evento crítico.</li>
                                <li><strong><i class="bi bi-geo-fill text-warning me-1"></i> Valor Inicial (x₀):</strong> Punto de partida para el rastreo en métodos de alta velocidad (Newton).</li>
                            </ul>
                        </div>
                        <div class="col-md-6">
                            <ul class="list-unstyled x-small mb-0">
                                <li class="mb-2"><strong><i class="bi bi-bullseye text-warning me-1"></i> Tolerancia (Tol.):</strong> Qué tan cerca del cero exacto necesitas estar (Ej: 0.001 es muy preciso).</li>
                                <li><strong><i class="bi bi-arrow-repeat text-warning me-1"></i> Max. Iteraciones:</strong> El "tiempo de vida" del cálculo antes de detenerse si no halla la raíz.</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
            <div class="row mb-4">
                <div class="col-lg-4">
                    <div class="card shadow-sm h-100">
                        <div class="card-header bg-dark-blue text-white py-2"><h6 class="m-0 small">Configuración</h6></div>
                        <div class="card-body">
                            <label class="x-small fw-bold">Escenario:</label><select id="function-select-e" class="form-select form-select-sm mb-2" onchange="EscenarioE.updateFunction()"><option value="precio">Precios</option><option value="stock">Reservas</option><option value="social">Social</option></select>
                            <label class="x-small fw-bold">Método:</label><select id="method-select-e" class="form-select form-select-sm mb-2" onchange="EscenarioE.updateMethodUI()"><option value="biseccion">Bisección</option><option value="newton">Newton</option><option value="secante">Secante</option></select>
                            <hr><div id="method-params-ui-e"></div>
                            <div class="row g-2 mt-2"><div class="col-6"><label class="x-small">Tol.</label><input type="number" id="tol-e" class="form-control form-control-sm" value="0.001"></div><div class="col-6"><label class="x-small">Max. Iter</label><input type="number" id="max-iter-e" class="form-control form-control-sm" value="50"></div></div>
                        </div>
                        <div class="card-footer bg-light text-center py-3 d-flex gap-2 justify-content-center">
                            <button class="btn btn-primary btn-sm px-3" onclick="EscenarioE.solve()">Calcular</button>
                            <button class="btn btn-outline-info btn-sm" onclick="EscenarioE.showSelectedAlgorithm()">Fundamento</button>
                        </div>
                    </div>
                </div>
                <div class="col-lg-8"><div class="card shadow-sm h-100 p-2"><canvas id="chart-e" height="200"></canvas></div></div>
            </div>
            <div id="results-e" style="display:none;">
                <div class="card shadow-sm mb-4"><div class="card-body p-2"><div class="row text-center"><div class="col-4 border-end"><div>Raíz</div><div class="h6 m-0" id="final-root">0</div></div><div class="col-4 border-end"><div>Error</div><div class="h6 m-0" id="final-error">0</div></div><div class="col-4"><div>Iters</div><div class="h6 m-0" id="final-iters">0</div></div></div></div></div>
                <div class="card shadow-sm mb-4"><div class="card-header py-1 small fw-bold">Tabla de Iteraciones</div><div class="table-responsive" style="max-height:200px;"><table class="table table-sm table-hover mb-0 small"><thead class="table-dark"><tr id="table-head-e"></tr></thead><tbody id="iterations-body-e"></tbody></table></div></div>
                <div class="mt-3 p-4 bg-white rounded shadow-sm border-start border-4 border-info"><div id="interpretation-e"></div></div>
            </div>
        `;
        this.updateFunction();
    },

    updateFunction() { this.updateMethodUI(); this.renderChart(); document.getElementById('results-e').style.display='none'; },

    showSelectedAlgorithm() {
        const method = document.getElementById('method-select-e').value;
        const key = method === 'newton' ? 'newton-roots' : method;
        showAlgorithmDetail(key);
    },

    updateMethodUI() {
        const m = document.getElementById('method-select-e').value, fn = this.functions[document.getElementById('function-select-e').value], ui = document.getElementById('method-params-ui-e');
        if (m === 'biseccion' || m === 'secante') ui.innerHTML = `<div class="row g-2"><div class="col-6"><label class="x-small">a</label><input type="number" id="param-a-e" class="form-control form-control-sm" value="${fn.defaultRange[0]}"></div><div class="col-6"><label class="x-small">b</label><input type="number" id="param-b-e" class="form-control form-control-sm" value="${fn.defaultRange[1]}"></div></div>`;
        else ui.innerHTML = `<div><label class="x-small">x₀</label><input type="number" id="param-x0-e" class="form-control form-control-sm" value="${fn.defaultX0}"></div>`;
    },

    solve() {
        const m = document.getElementById('method-select-e').value, fnK = document.getElementById('function-select-e').value, tol = parseFloat(document.getElementById('tol-e').value), maxI = parseInt(document.getElementById('max-iter-e').value), f = this.functions[fnK].f, df = this.functions[fnK].df;
        this.iterations = []; let root = 0, error = 1, iter = 0;
        if (m === 'biseccion') {
            let a = parseFloat(document.getElementById('param-a-e').value), b = parseFloat(document.getElementById('param-b-e').value);
            if (f(a) * f(b) >= 0) { alert("Signos iguales en límites."); return; }
            while (iter < maxI && error > tol) {
                let c = (a+b)/2; let fc = f(c); iter++; this.iterations.push({ iter, a, b, c, fc, error });
                if (Math.abs(fc) < 1e-12) break; if (f(a) * fc < 0) b = c; else a = c; error = Math.abs(b-a); root = c;
            }
            this.renderTable(['#', 'a', 'b', 'xm', 'f(c)', 'Error']);
        } else if (m === 'newton') {
            root = parseFloat(document.getElementById('param-x0-e').value);
            while (iter < maxI && error > tol) {
                let fx = f(root), dfx = df(root); if (Math.abs(dfx) < 1e-12) break;
                let next = root - fx/dfx; error = Math.abs(next-root); iter++; this.iterations.push({ iter, xn: root, fx, dfx, error }); root = next;
            }
            this.renderTable(['#', 'xn', 'f(x)', 'f\'(x)', 'Error']);
        } else {
            let x0 = parseFloat(document.getElementById('param-a-e').value), x1 = parseFloat(document.getElementById('param-b-e').value);
            while (iter < maxI && error > tol) {
                let f0 = f(x0), f1 = f(x1); if (Math.abs(f1-f0) < 1e-12) break;
                let next = x1 - (f1*(x1-x0))/(f1-f0); error = Math.abs(next-x1); iter++; this.iterations.push({ iter, x0, x1, next, f1, error }); x0 = x1; x1 = next; root = next;
            }
            this.renderTable(['#', 'xn-1', 'xn', 'xn+1', 'f(x)', 'Error']);
        }
        document.getElementById('results-e').style.display='block';
        document.getElementById('final-root').innerText = root.toFixed(4);
        document.getElementById('final-error').innerText = error.toExponential(2);
        document.getElementById('final-iters').innerText = iter;
        this.interpret(root, iter, error, tol, m, fnK); this.renderChart(root);
    },

    renderTable(headers) {
        document.getElementById('table-head-e').innerHTML = headers.map(h => `<th>${h}</th>`).join('');
        const tbody = document.getElementById('iterations-body-e'); tbody.innerHTML = '';
        this.iterations.forEach(row => {
            const tr = document.createElement('tr');
            tr.innerHTML = Object.values(row).map((v, i) => `<td>${i === 0 ? v : v.toFixed(6)}</td>`).join('');
            tbody.appendChild(tr);
        });
    },

    renderChart(root = null) {
        const ctx = document.getElementById('chart-e').getContext('2d'); if (this.myChart) this.myChart.destroy();
        const fn = this.functions[document.getElementById('function-select-e').value], data = [];
        for (let x = fn.defaultRange[0]-5; x <= fn.defaultRange[1]+5; x += 0.5) data.push({ x: x, y: fn.f(x) });
        this.myChart = new Chart(ctx, {
            type: 'line',
            data: { datasets: [{ label: 'f(x)', data: data, showLine: true, borderColor: '#0d1233', pointRadius: 0, fill: false }, { label: 'Raíz', data: root ? [{x: root, y: 0}] : [], backgroundColor: 'red', pointRadius: 6, showLine: false }] },
            options: { responsive: true, maintainAspectRatio: false, scales: { x: { type: 'linear', position: 'bottom' } } }
        });
    },

    interpret(root, iters, error, tol, m, fnK) {
        const fnName = this.functions[fnK].name;
        let sig = "", soc = "", met = "";
        if (fnK === 'precio') { sig = `Equilibrio en ${root.toFixed(2)} Bs.`; soc = "Superar este valor dispara crisis de demanda."; }
        else if (fnK === 'stock') { sig = `Agotamiento en día ${root.toFixed(2)}.`; soc = "Fecha límite para nuevos suministros."; }
        else { sig = `Punto de quiebre en ${root.toFixed(2)}.`; soc = "Permite prevenir disturbios sociales."; }

        if (m === 'biseccion') met = `Bisección acorraló la raíz en ${iters} pasos dividiendo el error por mitad.`;
        else if (m === 'newton') met = `Newton-Raphson descendió velozmente en ${iters} pasos usando la derivada.`;
        else met = `La Secante proyectó la tendencia en ${iters} pasos usando registros anteriores.`;

        document.getElementById('interpretation-e').innerHTML = `
            <h6 class="text-dark-blue fw-bold mb-3 border-bottom pb-1">Interpretación del Escenario</h6>
            <div class="p-3 bg-light border-start border-3 border-secondary mb-4">
                <p class="mb-1 small"><strong>Análisis del Método:</strong></p>
                <p class="x-small mb-0 text-muted">${met}</p>
            </div>
            <h6 class="text-dark-blue mb-3 border-bottom pb-1 text-uppercase fw-bold small">Respuestas al Desafío Técnico</h6>
            <div class="mb-3 small"><strong>• ¿Cuál es el umbral detectado?:</strong> ${sig}</div>
            <div class="mb-3 small"><strong>• ¿Qué método fue más rápido?:</strong> ${m.toUpperCase()} (${iters} iters). Newton suele liderar.</div>
            <div class="mb-3 small"><strong>• ¿Significado social?:</strong> ${soc}</div>
            <div class="mb-3 small"><strong>• ¿Es confiable?:</strong> Sí, error de ${error.toExponential(2)} < tol.</div>
            <div class="small"><strong>• ¿Influencia de tolerancia?:</strong> Un valor menor (ej. 1e-6) asegura mayor precisión contra falsas alarmas.</div>
        `;
    }
};
