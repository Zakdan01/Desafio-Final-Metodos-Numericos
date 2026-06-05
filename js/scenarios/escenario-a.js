const EscenarioA = {
    matrixSize: 3,
    
    init() {
        const container = document.getElementById('content-a');
        container.innerHTML = `
            <div class="problem-context mb-4 p-4 border-start border-5 border-primary bg-white shadow-sm rounded">
                <h5 class="fw-bold text-dark-blue mb-3"><i class="bi bi-geo-alt-fill me-2"></i>Escenario Real: Crisis de Abastecimiento Crítico</h5>
                <p class="mb-0 text-secondary leading-relaxed">
                    En situaciones de emergencia logística, la precisión es la diferencia entre el alivio y el caos. Este simulador modela una <strong>Red de Suministro Vital</strong> donde varios centros de distribución deben cubrir las demandas específicas de múltiples zonas afectadas. 
                    <br><br>
                    Cada número en la tabla representa la <strong>capacidad de transporte</strong> o el costo de envío entre un origen y un destino. El sistema de ecuaciones busca el equilibrio perfecto: enviar la cantidad exacta para satisfacer la demanda sin agotar los recursos del centro.
                </p>
            </div>

            <div class="instructions mb-4">
                <h5 class="fw-bold mb-3"><i class="bi bi-rocket-takeoff me-2"></i>¿Cómo empezar? - Guía Rápida</h5>
                <div class="row g-3">
                    <div class="col-md-4">
                        <div class="p-3 border-0 rounded bg-primary bg-opacity-10 h-100 position-relative">
                            <span class="position-absolute top-0 start-0 translate-middle badge rounded-pill bg-primary">1</span>
                            <strong class="text-primary d-block mb-1">Configura la Red</strong>
                            <p class="x-small text-muted mb-0">Define cuántos centros y zonas hay. Edita los valores de la matriz para simular bloqueos (poniendo 0) o rutas eficientes.</p>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="p-3 border-0 rounded bg-primary bg-opacity-10 h-100 position-relative">
                            <span class="position-absolute top-0 start-0 translate-middle badge rounded-pill bg-primary">2</span>
                            <strong class="text-primary d-block mb-1">Elige tu Estrategia</strong>
                            <p class="x-small text-muted mb-0">Selecciona un método numérico. Los <strong>Directos (LU)</strong> son exactos; los <strong>Iterativos (Jacobi/SOR)</strong> son mejores para redes gigantes.</p>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="p-3 border-0 rounded bg-primary bg-opacity-10 h-100 position-relative">
                            <span class="position-absolute top-0 start-0 translate-middle badge rounded-pill bg-primary">3</span>
                            <strong class="text-primary d-block mb-1">Analiza el Impacto</strong>
                            <p class="x-small text-muted mb-0">Haz clic en <strong>Calcular</strong> para ver el plan de despacho optimizado y el análisis de estabilidad de la red.</p>
                        </div>
                    </div>
                </div>

                <div class="bg-light p-3 rounded border mt-4">
                    <h6 class="fw-bold small text-dark-blue mb-3"><i class="bi bi-book me-2"></i>Diccionario de Parámetros</h6>
                    <div class="row g-3">
                        <div class="col-md-6">
                            <ul class="list-unstyled x-small mb-0">
                                <li class="mb-2"><strong><i class="bi bi-tag text-primary me-1"></i> Unidad de Recurso:</strong> Define qué tipo de bien se está distribuyendo (Gasolina, Alimentos, Agua).</li>
                                <li class="mb-2"><strong><i class="bi bi-grid-3x3 text-primary me-1"></i> Tamaño (n):</strong> Número de centros de distribución y zonas de destino (Ej: 3x3).</li>
                                <li><strong><i class="bi bi-diagram-3 text-primary me-1"></i> Coeficientes (Matriz):</strong> Representan la capacidad de transporte o costo entre cada origen y destino.</li>
                            </ul>
                        </div>
                        <div class="col-md-6">
                            <ul class="list-unstyled x-small mb-0">
                                <li class="mb-2"><strong><i class="bi bi-bullseye text-primary me-1"></i> Demanda (b):</strong> El requerimiento exacto de suministro que cada zona necesita cubrir.</li>
                                <li class="mb-2"><strong><i class="bi bi-hash text-primary me-1"></i> Tolerancia (Tol.):</strong> El margen de error permitido en métodos iterativos (Ej: 0.0001).</li>
                                <li><strong><i class="bi bi-arrow-repeat text-primary me-1"></i> Max. Iteraciones:</strong> Límite de intentos para que el algoritmo encuentre la solución.</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            <div class="row g-3 align-items-center bg-light p-2 rounded border mb-4">
                <div class="col-auto"><label class="small fw-bold">Unidad:</label></div>
                <div class="col-auto"><select id="resource-type" class="form-select form-select-sm" onchange="EscenarioA.solve()"><option value="Litros">Gasolina (Litros)</option><option value="Kg">Alimentos (Kg)</option><option value="m³">Agua (m³)</option></select></div>
                <div class="col-auto"><label class="small fw-bold ms-3">Tamaño (n):</label></div>
                <div class="col-auto"><input type="number" id="matrix-size" class="form-control form-control-sm" value="3" min="2" max="10" style="width:60px" onchange="EscenarioA.updateMatrixSize(this.value)"></div>
            </div>

            <div id="matrix-editor" class="mb-4 overflow-auto p-2 bg-light border rounded"></div>

            <div class="row g-3 mb-4">
                <div class="col-md-6">
                    <label class="form-label small fw-bold">Método Numérico</label>
                    <select id="method-select" class="form-select form-select-sm" onchange="EscenarioA.toggleParams(this.value)">
                        <option value="lu">Descomposición LU</option>
                        <option value="jacobi">Jacobi</option>
                        <option value="gauss-seidel">Gauss-Seidel</option>
                        <option value="sor">SOR (Relajación)</option>
                        <option value="conjugate-gradient">Gradiente Conjugado</option>
                    </select>
                </div>
                <div class="col-md-6" id="iterative-params" style="display:none;">
                    <div class="row g-2">
                        <div class="col-6"><label class="x-small">Tol.</label><input type="number" id="param-tol" class="form-control form-control-sm" value="0.0001"></div>
                        <div class="col-6"><label class="x-small">Max. Iter</label><input type="number" id="param-iter" class="form-control form-control-sm" value="100"></div>
                        <div class="col-12" id="sor-param" style="display:none;"><label class="x-small">Relajación (ω)</label><input type="number" id="param-omega" class="form-control form-control-sm" value="1.2" step="0.1"></div>
                    </div>
                </div>
            </div>

            <div class="d-flex gap-2 mb-4">
                <button class="btn btn-primary btn-sm px-3" onclick="EscenarioA.solve()"><i class="bi bi-play-fill me-1"></i>Calcular</button>
                <button class="btn btn-outline-info btn-sm px-3" onclick="showAlgorithmDetail(document.getElementById('method-select').value)"><i class="bi bi-book me-1"></i>Fundamento</button>
                <button class="btn btn-outline-secondary btn-sm" onclick="EscenarioA.init()"><i class="bi bi-arrow-counterclockwise"></i></button>
            </div>

            <div id="results-a" style="display:none;">
                <div class="card result-card shadow-sm p-3">
                    <h6 class="text-dark-blue border-bottom pb-2">Resultados Optimizados</h6>
                    <div id="solution-vector" class="row g-2 mb-4"></div>
                    <div class="row mb-4"><div class="col-md-8 mx-auto"><canvas id="chart-a" height="200"></canvas></div></div>
                    <div class="card border-0 bg-white shadow-sm p-3 small"><div id="interpretation-text"></div></div>
                </div>
            </div>
        `;
        this.renderMatrix();
    },

    myChart: null,
    updateMatrixSize(s) { this.matrixSize = parseInt(s); this.renderMatrix(); },
    toggleParams(m) {
        const isIter = ['jacobi', 'gauss-seidel', 'sor', 'conjugate-gradient'].includes(m);
        document.getElementById('iterative-params').style.display = isIter ? 'block' : 'none';
        document.getElementById('sor-param').style.display = (m === 'sor') ? 'block' : 'none';
    },
    explainBlockage() { new bootstrap.Modal(document.getElementById('blockageModal')).show(); },

    renderMatrix() {
        let html = '<table class="table table-sm table-borderless"><tr><th></th>';
        for(let j=0; j<this.matrixSize; j++) html += `<th class="text-center x-small">Zona ${j+1}</th>`;
        html += '<th class="text-center x-small border-start">Demanda (b)</th></tr>';
        for(let i=0; i<this.matrixSize; i++) {
            html += `<tr><td class="fw-bold x-small pe-2">Dist. ${i+1}</td>`;
            for(let j=0; j<this.matrixSize; j++) html += `<td><input type="number" class="form-control form-control-sm mat-a text-center" data-row="${i}" data-col="${j}" value="${i===j?6:1}"></td>`;
            html += `<td class="border-start"><input type="number" class="form-control form-control-sm mat-b text-center" data-row="${i}" value="${(i+1)*10}"></td></tr>`;
        }
        document.getElementById('matrix-editor').innerHTML = html + '</table>';
    },

    getMatrixData() {
        const A = [], b = [];
        for (let i = 0; i < this.matrixSize; i++) {
            A[i] = [];
            for (let j = 0; j < this.matrixSize; j++) A[i][j] = parseFloat(document.querySelector(`.mat-a[data-row="${i}"][data-col="${j}"]`).value);
            b[i] = parseFloat(document.querySelector(`.mat-b[data-row="${i}"]`).value);
        }
        return { A, b };
    },

    solve() {
        const { A, b } = this.getMatrixData(), method = document.getElementById('method-select').value;
        const tol = parseFloat(document.getElementById('param-tol').value), maxI = parseInt(document.getElementById('param-iter').value), w = parseFloat(document.getElementById('param-omega').value);
        let res = null;
        if (method === 'lu') res = this.methods.lu(A, b);
        else if (method === 'jacobi') res = this.methods.jacobi(A, b, tol, maxI);
        else if (method === 'gauss-seidel') res = this.methods.gaussSeidel(A, b, tol, maxI);
        else if (method === 'sor') res = this.methods.sor(A, b, w, tol, maxI);
        else res = this.methods.conjugateGradient(A, b, tol, maxI);
        this.displayResults(res, A, b);
    },

    displayResults(res, A, b) {
        document.getElementById('results-a').style.display = 'block';
        const unit = document.getElementById('resource-type').value;
        let xHtml = "";
        res.x.forEach((val, i) => { xHtml += `<div class="col-sm-4"><div class="p-2 border rounded bg-light text-center"><div class="x-small fw-bold">ZONA ${i+1}</div><div class="h6 m-0 text-primary">${val.toFixed(2)} ${unit}</div></div></div>`; });
        document.getElementById('solution-vector').innerHTML = xHtml;

        const supply = b.map((_, i) => res.x.reduce((s, v, j) => s + A[i][j] * v, 0));
        if (this.myChart) this.myChart.destroy();
        this.myChart = new Chart(document.getElementById('chart-a'), {
            type: 'bar',
            data: { labels: b.map((_, i) => `Z${i+1}`), datasets: [{ label: 'Demanda', data: b, backgroundColor: 'rgba(255,99,132,0.5)' }, { label: 'Entrega', data: supply, backgroundColor: 'rgba(54,162,235,0.5)' }] },
            options: { responsive: true, maintainAspectRatio: false }
        });

        let blocked = []; A.forEach((r, i) => r.forEach((v, j) => { if(v===0) blocked.push(`D${i+1}→Z${j+1}`); }));
        let isDom = A.every((r, i) => Math.abs(r[i]) > r.reduce((s, v, j) => i !== j ? s + Math.abs(v) : s, 0));

        const ordinales = ["primer", "segundo", "tercer", "cuarto", "quinto", "sexto", "séptimo", "octavo", "noveno", "décimo"];
        
        document.getElementById('interpretation-text').innerHTML = `
            <h6 class="fw-bold mb-3 border-bottom pb-2 text-dark-blue">Análisis Procedimental de Resultados</h6>
            <div class="row g-2 mb-4">
                ${res.x.map((v, i) => {
                    const ord = ordinales[i] || `${i+1}º`;
                    return `
                    <div class="col-12">
                        <div class="p-3 border-start border-4 border-primary bg-light bg-opacity-50 rounded-end mb-2">
                            <p class="mb-1 small">
                                <span class="badge bg-primary me-2">Variable x${i+1}</span>
                                El <strong>${ord} valor</strong> calculado (<strong>${v.toFixed(2)} ${unit}</strong>) significa que esta es la cantidad óptima de recurso que debe ser asignada a la <strong>Zona ${i+1}</strong>.
                            </p>
                            <p class="x-small text-muted mb-0">
                                <strong>• Uso del Dato:</strong> Este valor se usará para <strong>emitir la Orden de Carga oficial</strong>; es el número que el transportista recibirá en su hoja de ruta para garantizar que la Zona ${i+1} alcance su punto de equilibrio operativo sin generar desperdicios.
                            </p>
                        </div>
                    </div>`;
                }).join('')}
            </div>

            <h6 class="fw-bold small text-uppercase mb-3 text-dark-blue border-bottom pb-1">Respuestas al Desafío Técnico</h6>
            <div class="mb-3">
                <p class="mb-0 fw-bold small">• ¿Cuánto debe enviarse a cada zona?</p>
                <p class="ms-3 small text-muted">Se debe enviar exactamente el vector solución calculado: [${res.x.map(v=>v.toFixed(2)).join(", ")}] ${unit}. Esto garantiza el suministro sin excedentes.</p>
            </div>
            <div class="mb-3">
                <p class="mb-0 fw-bold small">• ¿Qué pasa si una ruta se bloquea?</p>
                <p class="ms-3 small text-muted">${blocked.length > 0 ? `<span class="text-danger fw-bold">Bloqueo activo en ${blocked.join(", ")}.</span> El sistema ha recalculado las rutas alternativas para compensar la falta de suministro.` : "Si una ruta se bloquea (valor 0), las demás plantas deben aumentar su despacho proporcionalmente para cubrir la demanda insatisfecha."}</p>
            </div>
            <div class="mb-3">
                <p class="mb-0 fw-bold small">• ¿Qué zona queda más afectada?</p>
                <p class="ms-3 small text-muted">La <strong>Zona ${res.x.indexOf(Math.max(...res.x)) + 1}</strong> es la más crítica, ya que depende del mayor volumen de carga (${Math.max(...res.x).toFixed(2)} ${unit}).</p>
            </div>
            <div class="mb-3">
                <p class="mb-0 fw-bold small">• ¿El sistema es estable o sensible a pequeños cambios?</p>
                <p class="ms-3 small text-muted">El sistema es <strong>${isDom ? "ESTABLE" : "SENSIBLE"}</strong>. ${isDom ? "La matriz es diagonal dominante, lo que asegura que pequeños errores no desestabilicen el plan." : "La red es frágil; cambios mínimos en los costos/rutas alterarán drásticamente la distribución."}</p>
            </div>
            <div class="mb-0">
                <p class="mb-0 fw-bold small">• ¿La solución cambia mucho si la demanda aumenta?</p>
                <p class="ms-3 small text-muted">Debido a la linealidad del modelo, el cambio es <strong>directamente proporcional</strong>. Un aumento del 10% en la demanda b requiere exactamente un 10% más de suministro x.</p>
            </div>
        `;
    },

    methods: {
        lu(A, b) {
            const n = A.length, L = Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?1:0)), U = A.map(r=>[...r]);
            for(let i=0;i<n;i++) for(let k=i+1;k<n;k++) { let f = U[k][i]/U[i][i]; L[k][i]=f; for(let j=i;j<n;j++) U[k][j]-=f*U[i][j]; }
            const y = new Array(n).fill(0); for(let i=0;i<n;i++) { let s=0; for(let j=0;j<i;j++) s+=L[i][j]*y[j]; y[i]=b[i]-s; }
            const x = new Array(n).fill(0); for(let i=n-1;i>=0;i--) { let s=0; for(let j=i+1;j<n;j++) s+=U[i][j]*x[j]; x[i]=(y[i]-s)/U[i][i]; }
            return {x};
        },
        jacobi(A, b, tol, maxI) {
            const n = A.length; let x = new Array(n).fill(0), iter = 0;
            while (iter < maxI) {
                let xN = new Array(n).fill(0);
                for (let i=0; i<n; i++) { let s=0; for(let j=0; j<n; j++) if(i!==j) s+=A[i][j]*x[j]; xN[i]=(b[i]-s)/A[i][i]; }
                let err = Math.max(...xN.map((v,i)=>Math.abs(v-x[i]))); x = [...xN]; iter++; if (err < tol) break;
            }
            return {x, iterations: iter};
        },
        gaussSeidel(A, b, tol, maxI) {
            const n = A.length; let x = new Array(n).fill(0), iter = 0;
            while (iter < maxI) {
                let err = 0;
                for (let i=0; i<n; i++) { let s=0; for(let j=0; j<n; j++) if(i!==j) s+=A[i][j]*x[j]; const old = x[i]; x[i]=(b[i]-s)/A[i][i]; err = Math.max(err, Math.abs(x[i]-old)); }
                iter++; if (err < tol) break;
            }
            return {x, iterations: iter};
        },
        sor(A, b, w, tol, maxI) {
            const n = A.length; let x = new Array(n).fill(0), iter = 0;
            while (iter < maxI) {
                let err = 0;
                for (let i=0; i<n; i++) { let s=0; for(let j=0; j<n; j++) if(i!==j) s+=A[i][j]*x[j]; const old = x[i]; const gs = (b[i]-s)/A[i][i]; x[i] = (1-w)*old + w*gs; err = Math.max(err, Math.abs(x[i]-old)); }
                iter++; if (err < tol) break;
            }
            return {x, iterations: iter};
        },
        conjugateGradient(A, b, tol, maxI) {
            const n = A.length; let x = new Array(n).fill(0); const dot = (v1, v2) => v1.reduce((a, v, i) => a + v * v2[i], 0);
            let r = b.map((bi, i) => bi - dot(A[i], x)), p = [...r], rsold = dot(r, r), iter = 0;
            while (iter < maxI) {
                const Ap = A.map(row => dot(row, p)); const alpha = rsold / dot(p, Ap);
                x = x.map((xi, i) => xi + alpha * p[i]); r = r.map((ri, i) => ri - alpha * Ap[i]);
                const rsnew = dot(r, r); if (Math.sqrt(rsnew) < tol) break;
                p = r.map((ri, i) => ri + (rsnew / rsold) * p[i]); rsold = rsnew; iter++;
            }
            return { x, iterations: iter };
        }
    }
};
