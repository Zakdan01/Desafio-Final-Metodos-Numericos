// Inicialización al cargar el documento
document.addEventListener('DOMContentLoaded', () => {
    // La sección de inicio se muestra por defecto en el HTML
});

function showAlgorithmDetail(methodKey) {
    const details = {
        // Escenario A
        'lu': {
            title: 'Descomposición LU',
            desc: 'Factoriza la matriz de coeficientes A en el producto de dos matrices triangulares: L (inferior) y U (superior). Resuelve el sistema Ax=b mediante dos pasos: Ly=b y luego Ux=y.'
        },
        'jacobi': {
            title: 'Método de Jacobi',
            desc: 'Algoritmo iterativo que resuelve cada ecuación para una incógnita, asumiendo que los demás valores corresponden a la iteración anterior.'
        },
        'gauss-seidel': {
            title: 'Método de Gauss-Seidel',
            desc: 'Mejora de Jacobi que utiliza los valores ya calculados en la iteración actual para obtener los siguientes, acelerando la convergencia.'
        },
        'sor': {
            title: 'Relajación (SOR)',
            desc: 'Versión optimizada de Gauss-Seidel que utiliza un factor de relajación (ω) para acelerar la convergencia en sistemas lentos.'
        },
        'conjugate-gradient': {
            title: 'Gradiente Conjugado',
            desc: 'Método iterativo para sistemas con matrices simétricas y definidas positivas. Busca el mínimo siguiendo direcciones ortogonales.'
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
            desc: 'Busca raíces dividiendo sistemáticamente el intervalo por la mitad. Garantiza convergencia si hay cambio de signo.'
        },
        'newton-roots': {
            title: 'Newton-Raphson',
            desc: 'Utiliza la derivada para proyectar tangentes hacia la raíz. Es extremadamente rápido si el valor inicial es cercano.'
        },
        'secante': {
            title: 'Método de la Secante',
            desc: 'Estima la raíz usando los dos últimos valores calculados para aproximar la pendiente, sin requerir la derivada exacta.'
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
