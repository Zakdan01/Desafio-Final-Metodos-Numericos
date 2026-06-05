// Inicialización al cargar el documento
document.addEventListener('DOMContentLoaded', () => {
    // La sección de inicio se muestra por defecto en el HTML
});

function showAlgorithmDetail(methodKey) {
    const details = {
        // Escenario A: Sistemas de Ecuaciones
        'lu': {
            title: 'Descomposición LU (Método Directo)',
            desc: `
                <p>Es como "desarmar" una maquinaria compleja en dos piezas más simples. Factoriza la matriz A en:</p>
                <ul>
                    <li><strong>L (Lower):</strong> Una matriz triangular inferior que representa los pasos de eliminación.</li>
                    <li><strong>U (Upper):</strong> Una matriz triangular superior que es el resultado final de la eliminación.</li>
                </ul>
                <p><strong>¿Por qué usarlo?</strong> Es extremadamente eficiente si necesitas resolver el mismo sistema con diferentes demandas, ya que la factorización se hace una sola vez.</p>
            `
        },
        'jacobi': {
            title: 'Método de Jacobi (Iterativo)',
            desc: `
                <p>Es un proceso de "refinamiento progresivo". El algoritmo hace una suposición inicial y luego resuelve cada ecuación por separado para actualizar cada variable.</p>
                <p><strong>En este escenario:</strong> Calcula cuánto enviar a la Zona 1 asumiendo que los valores de las demás zonas son correctos, y repite este proceso hasta que los números dejen de cambiar.</p>
                <p class="small text-muted">Nota: Requiere que la matriz sea "Diagonal Dominante" para asegurar que la solución no se dispare al infinito.</p>
            `
        },
        'gauss-seidel': {
            title: 'Método de Gauss-Seidel',
            desc: `
                <p>Es una versión inteligente de Jacobi. A diferencia de este, Gauss-Seidel utiliza los valores nuevos <em>en el mismo instante</em> en que se calculan.</p>
                <p><strong>Ventaja:</strong> Converge casi el doble de rápido que Jacobi. En logística, esto significa encontrar el plan de abastecimiento en menos pasos computacionales.</p>
            `
        },
        'sor': {
            title: 'Relajación Excesiva Sucesiva (SOR)',
            desc: `
                <p>Es Gauss-Seidel con un "acelerador". Utiliza un factor llamado <strong>ω (omega)</strong> para extrapolar la solución.</p>
                <ul>
                    <li>Si ω > 1: Acelera la convergencia (ideal para sistemas lentos).</li>
                    <li>Si ω < 1: Suaviza las oscilaciones (ayuda si el sistema es inestable).</li>
                </ul>
                <p>Es el método preferido para sistemas de gran escala donde el tiempo de respuesta es crítico.</p>
            `
        },
        'conjugate-gradient': {
            title: 'Gradiente Conjugado',
            desc: `
                <p>En lugar de iterar por filas, este método ve el problema como una montaña y busca el punto más bajo (la solución) moviéndose en direcciones optimizadas (ortogonales).</p>
                <p><strong>Poder computacional:</strong> Es uno de los métodos más potentes para matrices simétricas. Encuentra la solución exacta en máximo <em>n</em> pasos, lo que lo hace muy predecible y robusto.</p>
            `
        },
        // Escenario B
        'euler': {
            title: 'Método de Euler',
            desc: 'Procedimiento numérico simple para resolver EDO. Estima el siguiente valor siguiendo la línea tangente en el punto actual.'
        },
        'heun': {
            title: 'Método de Heun',
            desc: 'Euler mejorado. Utiliza el promedio de la pendiente inicial y una estimada al final del intervalo para corregir la trayectoria.'
        },
        'rk4': {
            title: 'Runge-Kutta 4to Orden',
            desc: 'Estándar de alta precisión en simulación. Promedia 4 muestras de la pendiente para minimizar el error acumulado.'
        },
        // Escenario C
        'lagrange': {
            title: 'Interpolación de Lagrange',
            desc: 'Construye un polinomio único de grado n-1 que pasa exactamente por todos los puntos registrados.'
        },
        'newton-interp': {
            title: 'Interpolación de Newton',
            desc: 'Utiliza diferencias divididas para construir el polinomio de forma incremental y eficiente.'
        },
        'splines': {
            title: 'Splines Cúbicos',
            desc: 'Ajusta curvas de tercer grado entre cada par de puntos, garantizando una trayectoria suave y realista sin oscilaciones artificiales.'
        },
        // Escenario D
        'trapecio': {
            title: 'Regla del Trapecio',
            desc: 'Aproxima la integral mediante una serie de segmentos rectos entre puntos. Es una integración lineal simple.'
        },
        'simpson13': {
            title: 'Regla de Simpson 1/3',
            desc: 'Aproxima la función mediante parábolas. Ofrece alta precisión para curvas suaves y requiere n intervalos par.'
        },
        'simpson38': {
            title: 'Regla de Simpson 3/8',
            desc: 'Utiliza interpolación cúbica para el cálculo del área. Requiere que el número de intervalos sea múltiplo de 3.'
        },
        // Escenario E
        'biseccion': {
            title: 'Método de Bisección',
            desc: `
                <p>Es el método más seguro y robusto. Funciona como el juego de "adivina el número": divides el intervalo a la mitad y descartas la parte donde sabes que no está la raíz.</p>
                <p><strong>Ventaja:</strong> Siempre encuentra la solución si hay un cambio de signo. Es ideal para detectar agotamiento de stock donde la seguridad es prioridad sobre la rapidez.</p>
            `
        },
        'newton-roots': {
            title: 'Newton-Raphson',
            desc: `
                <p>Es un buscador de alta velocidad. En lugar de solo dividir el rango, usa la <strong>pendiente (derivada)</strong> de la curva para proyectar dónde cruzará el eje cero.</p>
                <p><strong>En la crisis:</strong> Es extremadamente rápido si tienes una buena suposición inicial. Encuentra el umbral crítico en poquísimos pasos, lo que ahorra tiempo vital de cómputo.</p>
            `
        },
        'secante': {
            title: 'Método de la Secante',
            desc: `
                <p>Es una alternativa inteligente a Newton. A veces no conocemos la fórmula exacta para derivar; la Secante soluciona esto usando dos puntos anteriores para estimar la pendiente.</p>
                <p><strong>Uso práctico:</strong> Ideal para modelos sociales complejos donde la tasa de cambio no es constante o es difícil de calcular matemáticamente.</p>
            `
        }
    };

    const data = details[methodKey];
    if (data) {
        const body = document.getElementById('algorithm-modal-body');
        body.innerHTML = `
            <h5 class="text-primary fw-bold">${data.title}</h5>
            <p class="mt-3" style="line-height: 1.6;">${data.desc}</p>
        `;
        const modal = new bootstrap.Modal(document.getElementById('algorithmModal'));
        modal.show();
    }
}

function toggleSidebar() {
    document.getElementById('sidebar-wrapper').classList.toggle('active');
}

function showScenario(scenarioId, element) {
    if (window.innerWidth <= 992) {
        const sidebar = document.getElementById('sidebar-wrapper');
        if (sidebar) sidebar.classList.remove('active');
    }

    const sections = document.querySelectorAll('.scenario-section');
    sections.forEach(section => {
        section.style.display = 'none';
    });

    const activeSection = document.getElementById(scenarioId);
    if (activeSection) {
        activeSection.style.display = 'block';
        
        if (scenarioId === 'escenario-a' && typeof EscenarioA !== 'undefined') {
            EscenarioA.init();
        } else if (scenarioId === 'escenario-b' && typeof EscenarioB !== 'undefined') {
            EscenarioB.init();
        } else if (scenarioId === 'escenario-c' && typeof EscenarioC !== 'undefined') {
            EscenarioC.init();
        } else if (scenarioId === 'escenario-d' && typeof EscenarioD !== 'undefined') {
            EscenarioD.init();
        } else if (scenarioId === 'escenario-e' && typeof EscenarioE !== 'undefined') {
            EscenarioE.init();
        }
    }

    const titles = {
        'inicio': 'Inicio',
        'escenario-a': 'Escenario A: Abastecimiento',
        'escenario-b': 'Escenario B: Reservas',
        'escenario-c': 'Escenario C: Precios',
        'escenario-d': 'Escenario D: Costo Acumulado',
        'escenario-e': 'Escenario E: Umbrales Críticos',
        'conclusiones': 'Conclusiones Generales'
    };
    document.getElementById('current-title').innerText = titles[scenarioId] || 'Simulación';

    if (element) {
        const links = document.querySelectorAll('#sidebar-wrapper .list-group-item');
        links.forEach(link => link.classList.remove('active'));
        element.classList.add('active');
    }
}
