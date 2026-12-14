/* ==================== ALL 12 UNITS COMPREHENSIVE BILINGUAL STUDY REVIEWS, SOLVED & UNSOLVED PRACTICE PROBLEMS, AND EQUATION SHEETS ==================== */
const UNIT_STUDY_GUIDES = {
  1: {
    unit: 1,
    teks: 'TEKS P.1B, P.1E, P.2D',
    en: {
      title: 'Unit 1: Introduction to Physics, Graphing & Algebra',
      subtitle: 'Scientific Method, Data Types, Position–Time Graph Slopes, Scientific Notation, Unit Conversions & Variable Isolation',
      sections: [
        {
          heading: '1. Scientific Method, Hypotheses, Theories & Laws',
          bullets: [
            '<strong>Hypothesis:</strong> A testable, falsifiable proposed explanation or prediction formulated before running an experiment.',
            '<strong>Scientific Theory:</strong> A comprehensive explanation of natural phenomena repeatedly confirmed through experimentation and observation (explains <em>why</em> something happens).',
            '<strong>Scientific Law:</strong> A concise statement or mathematical rule describing a consistent pattern in nature based on repeated observations (describes <em>what</em> happens).',
            '<strong>Experimental Controls:</strong> Keeping all other potential variables constant isolates the cause-and-effect relationship so only the independent variable drives changes in the dependent variable.'
          ]
        },
        {
          heading: '2. Data Types & Graphing Conventions',
          bullets: [
            '<strong>Qualitative vs. Quantitative Data:</strong> Qualitative data describes non-numerical traits (color, odor); quantitative data records numerical measurements with SI units ($12.5\\text{ kg}$, $4.2\\text{ s}$).',
            '<strong>Axes, Origin & Best-Fit Line:</strong> Plot the <strong>independent variable</strong> on the <strong>x-axis</strong> and the <strong>dependent variable</strong> on the <strong>y-axis</strong> with units in parentheses. $(0,0)$ is the <strong>origin</strong>. Draw a smooth <strong>best-fit line</strong> to find slope.',
            '<strong>Direct vs. Inverse Relationships:</strong> Direct = both variables increase together; Inverse = one increases while the other decreases.'
          ]
        },
        {
          heading: '3. Position–Time (P–T) Graph Slope & Conversions',
          bullets: [
            '<strong>Slope = Velocity ($v = \\frac{\\Delta x}{\\Delta t}$):</strong> Positive slope = moving forward; Zero slope (flat horizontal) = at rest ($v = 0\\text{ m/s}$); Negative slope = moving backward. Predict future position via $x_f = x_i + vt$.',
            '<strong>Scientific Notation ($M \\times 10^n$, $1 \\le M < 10$):</strong> Moving decimal left gives $+n$ ($2,312,000 = 2.312 \\times 10^6$); moving right gives $-n$ ($0.000045 = 4.5 \\times 10^{-5}$).',
            '<strong>Metric & Time Conversions:</strong> $1\\text{ km} = 1,000\\text{ m}$; $1\\text{ m} = 100\\text{ cm}$; $1\\text{ min} = 60\\text{ s}$; $1\\text{ hr} = 3,600\\text{ s}$; $1\\text{ day} = 1,440\\text{ min}$; $1\\text{ yr} = 8,760\\text{ hr} \\approx 3.15 \\times 10^7\\text{ s}$.'
          ]
        }
      ],
      solvedExamples: [
        {
          problem: '<strong>Solved Problem 1 (P–T Graph Slope):</strong> An object moves from $+15\\text{ m}$ at $t = 8\\text{ s}$ to $-5\\text{ m}$ at $t = 12\\text{ s}$. Find the slope and interpret the motion.',
          solution: 'Slope $= \\frac{x_2 - x_1}{t_2 - t_1} = \\frac{-5\\text{ m} - 15\\text{ m}}{12\\text{ s} - 8\\text{ s}} = \\frac{-20\\text{ m}}{4\\text{ s}} = -5.0\\text{ m/s}$. The negative slope shows the object moves backward at $5.0\\text{ m/s}$.'
        },
        {
          problem: '<strong>Solved Problem 2 (Variable Isolation):</strong> Solve $v_f^2 = v_i^2 + 2ad$ for $v_i$ when $v_f = 20\\text{ m/s}$, $a = 4\\text{ m/s}^2$, and $d = 18\\text{ m}$.',
          solution: '$20^2 = v_i^2 + 2(4)(18) \\Rightarrow 400 = v_i^2 + 144 \\Rightarrow v_i^2 = 256 \\Rightarrow v_i = \\sqrt{256} = 16.0\\text{ m/s}$.'
        }
      ],
      practiceProblems: [
        { q: 'Convert $3.45\\text{ km}$ into meters and express $0.000072$ in scientific notation.', ans: '$3,450\\text{ m}$ and $7.2 \\times 10^{-5}$' },
        { q: 'On a P–T graph, a cart moves from $4\\text{ m}$ at $t = 0\\text{ s}$ to $16\\text{ m}$ at $t = 5\\text{ s}$. What is its velocity?', ans: '$2.4\\text{ m/s}$' },
        { q: 'Solve $y = 4.9 t^2$ for $t$ when $y = 122.5\\text{ m}$.', ans: '$t = 5.0\\text{ s}$' }
      ],
      equations: [
        { name: 'Slope of a Line (P–T Velocity)', formula: 'm = (y₂ − y₁) / (x₂ − x₁) = Δx / Δt', vars: 'Δx = change in position (m), Δt = change in time (s)' },
        { name: 'Linear Position Prediction', formula: 'x_f = x_i + v · t', vars: 'x_f = final position (m), x_i = initial position (m), v = velocity (m/s)' },
        { name: 'Scientific Notation Form', formula: 'M × 10ⁿ   (where 1 ≤ M < 10)', vars: 'n > 0 for numbers ≥ 10; n < 0 for numbers < 1' },
        { name: 'Metric & Time Conversions', formula: '1 km = 1,000 m  |  1 m = 100 cm  |  1 hr = 3,600 s', vars: '1 day = 1,440 min; 1 yr = 8,760 hr ≈ 3.15 × 10⁷ s' },
        { name: 'Algebraic Variable Isolation', formula: 'y = a t² + c ⇒ t = √((y − c)/a)  |  v_i = √(v_f² − 2ad)', vars: 'Undo addition/subtraction before roots' }
      ]
    },
    es: {
      title: 'Unidad 1: Introducción a la Física, Gráficas y Álgebra',
      subtitle: 'Método Científico, Tipos de Datos, Pendientes en Gráficas Posición–Tiempo, Notación Científica y Conversiones',
      sections: [
        {
          heading: '1. Método Científico, Hipótesis, Teorías y Leyes',
          bullets: [
            '<strong>Hipótesis:</strong> Explicación o predicción comprobable y falsable formulada antes de experimentar.',
            '<strong>Teoría Científica:</strong> Explicación amplia confirmada repetidamente por experimentos (explica <em>por qué</em> ocurre).',
            '<strong>Ley Científica:</strong> Regla matemática o enunciado que describe un patrón constante en la naturaleza (describe <em>qué</em> ocurre).',
            '<strong>Variables Constantes:</strong> Mantener constantes las demás variables aísla la causa y el efecto entre la variable independiente (eje x) y la dependiente (eje y).'
          ]
        },
        {
          heading: '2. Gráficas Posición–Tiempo, Notación Científica y Conversiones',
          bullets: [
            '<strong>Pendiente = Velocidad ($v = \\frac{\\Delta x}{\\Delta t}$):</strong> Pendiente positiva = avanza; pendiente cero (horizontal) = en reposo; pendiente negativa = retrocede.',
            '<strong>Notación Científica ($M \\times 10^n$, $1 \\le M < 10$):</strong> Decimal a la izquierda $\\Rightarrow +n$; decimal a la derecha $\\Rightarrow -n$.',
            '<strong>Conversiones:</strong> $1\\text{ km} = 1,000\\text{ m}$; $1\\text{ m} = 100\\text{ cm}$; $1\\text{ min} = 60\\text{ s}$; $1\\text{ h} = 3,600\\text{ s}$; $1\\text{ día} = 1,440\\text{ min}$.'
          ]
        }
      ],
      solvedExamples: [
        {
          problem: '<strong>Problema Resuelto 1 (Pendiente P–T):</strong> Un objeto pasa de $+15\\text{ m}$ en $t = 8\\text{ s}$ a $-5\\text{ m}$ en $t = 12\\text{ s}$. Calcula la pendiente.',
          solution: 'Pendiente $= \\frac{-5 - 15}{12 - 8} = \\frac{-20}{4} = -5.0\\text{ m/s}$ (se mueve hacia atrás a $5.0\\text{ m/s}$).'
        },
        {
          problem: '<strong>Problema Resuelto 2 (Despeje):</strong> Despeja $v_i$ en $v_f^2 = v_i^2 + 2ad$ si $v_f = 20\\text{ m/s}$, $a = 4\\text{ m/s}^2$ y $d = 18\\text{ m}$.',
          solution: '$400 = v_i^2 + 2(4)(18) = v_i^2 + 144 \\Rightarrow v_i = \\sqrt{256} = 16.0\\text{ m/s}$.'
        }
      ],
      practiceProblems: [
        { q: 'Convierte $3.45\\text{ km}$ a metros y escribe $0.000072$ en notación científica.', ans: '$3,450\\text{ m}$ y $7.2 \\times 10^{-5}$' },
        { q: 'En una gráfica P–T, un carrito pasa de $4\\text{ m}$ ($t=0\\text{ s}$) a $16\\text{ m}$ ($t=5\\text{ s}$). Halla su velocidad.', ans: '$2.4\\text{ m/s}$' },
        { q: 'Despeja $t$ en $y = 4.9 t^2$ cuando $y = 122.5\\text{ m}$.', ans: '$t = 5.0\\text{ s}$' }
      ],
      equations: [
        { name: 'Pendiente (Velocidad P–T)', formula: 'm = (y₂ − y₁) / (x₂ − x₁) = Δx / Δt', vars: 'Δx = cambio de posición (m), Δt = cambio de tiempo (s)' },
        { name: 'Predicción de Posición', formula: 'x_f = x_i + v · t', vars: 'x_f = posición final (m), x_i = posición inicial (m)' },
        { name: 'Notación Científica', formula: 'M × 10ⁿ   (donde 1 ≤ M < 10)', vars: 'n > 0 para números ≥ 10; n < 0 para números < 1' },
        { name: 'Conversiones Métricas y Tiempo', formula: '1 km = 1,000 m  |  1 m = 100 cm  |  1 h = 3,600 s', vars: '1 día = 1,440 min; 1 año ≈ 3.15 × 10⁷ s' },
        { name: 'Despeje Algebraico', formula: 'y = a t² + c ⇒ t = √((y − c)/a)  |  v_i = √(v_f² − 2ad)', vars: 'Aísla el término cuadrático antes de aplicar raíz' }
      ]
    }
  },
  2: {
    unit: 2,
    teks: 'TEKS P.5A, P.5B, P.5C, IPC.5A, 7.7A–C',
    en: {
      title: 'Unit 2: Linear Motion, Speed, Velocity & Acceleration',
      subtitle: 'Scalars vs. Vectors, Distance vs. Displacement, Frames of Reference, Motion Graphs & Kinematics',
      sections: [
        {
          heading: '1. Distance vs. Displacement & Speed vs. Velocity',
          bullets: [
            '<strong>Distance ($d$, Scalar) vs. Displacement ($\\Delta x$, Vector):</strong> Distance adds total path length; displacement is straight-line change $\\Delta x = x_f - x_i$ with direction ($0\\text{ m}$ for a closed loop). Combine perpendicular legs via $R = \\sqrt{a^2 + b^2}$.',
            '<strong>Average Speed vs. Velocity:</strong> $v_{\\text{avg}} = \\frac{d_{\\text{total}}}{t_{\\text{total}}}$ (includes stops); $\\vec{v} = \\frac{\\Delta x}{\\Delta t}$ with direction. Speedometers measure instantaneous speed.'
          ]
        },
        {
          heading: '2. Frames of Reference, Graphs & Kinematics',
          bullets: [
            '<strong>Relative Motion:</strong> Same direction adds speeds ($v_1 + v_2$); opposite directions subtract ($v_{\\text{boat}} - v_{\\text{river}}$) or add closing speed ($v_1 + v_2$ for runners moving apart/toward each other).',
            '<strong>V–T Graphs & Ticker Tape:</strong> On a V–T graph, slope = acceleration ($a = \\frac{\\Delta v}{\\Delta t}$), and a flat line above zero means constant positive velocity ($a = 0$). Equally spaced ticker-tape dots = constant speed; spreading dots = speeding up.',
            '<strong>Acceleration Sign Rule:</strong> Same sign for $v$ and $a$ = speeding up; opposite signs = slowing down.'
          ]
        }
      ],
      solvedExamples: [
        {
          problem: '<strong>Solved Problem 1 (2D Displacement):</strong> Gary bikes $6.0\\text{ km}$ east and $8.0\\text{ km}$ south to a park. What is his total distance and net displacement?',
          solution: 'Total distance $= 6.0 + 8.0 = 14.0\\text{ km}$. Net displacement $R = \\sqrt{6.0^2 + 8.0^2} = \\sqrt{100} = 10.0\\text{ km SE}$.'
        },
        {
          problem: '<strong>Solved Problem 2 (Kinematics):</strong> A boat accelerates from $4.0\\text{ m/s}$ to $16.0\\text{ m/s}$ in $6.0\\text{ s}$. Find its acceleration and displacement.',
          solution: '$a = \\frac{16.0 - 4.0}{6.0} = 2.0\\text{ m/s}^2$. Displacement $\\Delta x = v_i t + \\frac{1}{2}at^2 = (4.0)(6.0) + 0.5(2.0)(36) = 24 + 36 = 60\\text{ m}$.'
        }
      ],
      practiceProblems: [
        { q: 'A truck drives $8\\text{ km}$ in $12\\text{ min}$, stops for $3\\text{ min}$, and drives $7\\text{ km}$ in $15\\text{ min}$. Find its average speed in km/h.', ans: '$30\\text{ km/h}$ ($15\\text{ km} \\div 0.5\\text{ hr}$)' },
        { q: 'A swimmer swims at $3\\text{ m/s}$ upstream against a $5\\text{ m/s}$ downstream river current. What is the swimmer’s velocity relative to shore?', ans: '$2\\text{ m/s}$ downstream' },
        { q: 'A car slows from $24\\text{ m/s}$ to a stop over $48\\text{ m}$. Calculate its acceleration.', ans: '$-6.0\\text{ m/s}^2$' }
      ],
      equations: [
        { name: 'Average Speed & Velocity', formula: 'v_avg = d_total / t_total   |   v = Δx / Δt', vars: 'd_total includes all segments; t_total includes stops' },
        { name: '2D Perpendicular Resultant', formula: 'R = √(a² + b²)', vars: 'a, b = perpendicular displacement or velocity legs' },
        { name: 'Acceleration Definition', formula: 'a = (v_f − v_i) / t', vars: 'Slope of Velocity–Time (V–T) graph (m/s²)' },
        { name: 'Kinematics 1 & 2', formula: 'v_f = v_i + a t   |   Δx = v_i t + ½ a t²', vars: 'Constant acceleration motion equations' },
        { name: 'Kinematics 3 (Timeless)', formula: 'v_f² = v_i² + 2 a Δx', vars: 'Use when time t is not given' }
      ]
    },
    es: {
      title: 'Unidad 2: Movimiento Lineal, Rapidez, Velocidad y Aceleración',
      subtitle: 'Escalares vs. Vectores, Distancia vs. Desplazamiento, Marcos de Referencia, Gráficas y Cinemática',
      sections: [
        {
          heading: '1. Distancia vs. Desplazamiento y Velocidad Relativa',
          bullets: [
            '<strong>Distancia vs. Desplazamiento:</strong> Distancia suma toda la ruta; desplazamiento es $\\Delta x = x_f - x_i$ con dirección ($R = \\sqrt{a^2 + b^2}$ en 2D).',
            '<strong>Gráficas V–T y Cinta de Puntos:</strong> La pendiente en V–T es la aceleración ($a = \\frac{\\Delta v}{\\Delta t}$). Puntos equidistantes = rapidez constante; puntos que se separan = acelerando.'
          ]
        }
      ],
      solvedExamples: [
        {
          problem: '<strong>Problema Resuelto 1 (Desplazamiento 2D):</strong> Gary pedalea $6.0\\text{ km}$ al este y $8.0\\text{ km}$ al sur. Halla distancia y desplazamiento.',
          solution: 'Distancia $= 6.0 + 8.0 = 14.0\\text{ km}$. Desplazamiento $R = \\sqrt{6.0^2 + 8.0^2} = 10.0\\text{ km SE}$.'
        },
        {
          problem: '<strong>Problema Resuelto 2 (Cinemática):</strong> Un bote acelera de $4.0\\text{ m/s}$ a $16.0\\text{ m/s}$ en $6.0\\text{ s}$. Calcula $a$ y $\\Delta x$.',
          solution: '$a = \\frac{16.0 - 4.0}{6.0} = 2.0\\text{ m/s}^2$; $\\Delta x = (4.0)(6.0) + 0.5(2.0)(36) = 60\\text{ m}$.'
        }
      ],
      practiceProblems: [
        { q: 'Un camión recorre $15\\text{ km}$ totales en $30\\text{ min}$ (incluyendo paradas). Halla su rapidez promedio en km/h.', ans: '$30\\text{ km/h}$' },
        { q: 'Un nadador avanza a $3\\text{ m/s}$ río arriba contra una corriente de $5\\text{ m/s}$ río abajo. ¿Cuál es su velocidad respecto a la orilla?', ans: '$2\\text{ m/s}$ río abajo' },
        { q: 'Un auto frena de $24\\text{ m/s}$ a $0\\text{ m/s}$ en $48\\text{ m}$. Calcula su aceleración.', ans: '$-6.0\\text{ m/s}^2$' }
      ],
      equations: [
        { name: 'Rapidez y Velocidad Promedio', formula: 'v_prom = d_total / t_total   |   v = Δx / Δt', vars: 't_total incluye tiempos de descanso' },
        { name: 'Resultante Perpendicular 2D', formula: 'R = √(a² + b²)', vars: 'Componentes en ángulo recto' },
        { name: 'Aceleración y Cinemática', formula: 'a = (v_f − v_i)/t  |  v_f = v_i + at  |  Δx = v_it + ½at²  |  v_f² = v_i² + 2aΔx', vars: 'Ecuaciones de aceleración constante' }
      ]
    }
  },
  3: {
    unit: 3,
    teks: 'TEKS P.5A, P.5C, P.5D',
    en: {
      title: 'Unit 3: Free Fall & Projectile Motion (1D & 2D)',
      subtitle: 'Acceleration Due to Gravity, Vertical Tosses, Horizontal Launches & Angled Parabolic Trajectories',
      sections: [
        {
          heading: '1. Free Fall & Vertical Tosses ($g = 9.8\\text{ m/s}^2$)',
          bullets: [
            '<strong>Mass Independence:</strong> Without air resistance, all objects accelerate downward at $g = 9.8\\text{ m/s}^2$ regardless of mass and hit the ground simultaneously.',
            '<strong>At the Peak of a Vertical Toss:</strong> Vertical velocity is momentarily $0\\text{ m/s}$, while acceleration stays $9.8\\text{ m/s}^2$ downward throughout the entire flight. Rise time equals fall time ($t_{\\text{total}} = 2 v_i / g$).'
          ]
        },
        {
          heading: '2. 2D Horizontal & Angled Projectiles',
          bullets: [
            '<strong>Horizontal Launches:</strong> Horizontal velocity $v_x$ is constant ($a_x = 0$). Hang time depends <em>only</em> on drop height: $t = \\sqrt{\\frac{2h}{g}}$, and range is $x = v_x \\cdot t$.',
            '<strong>Angled Launches:</strong> $v_x = v\\cos\\theta$ (constant; equals total speed at peak) and $v_{iy} = v\\sin\\theta$ (sets peak height and hang time). On level ground, $45^{\\circ}$ gives max range, and complementary angles ($\\theta_1 + \\theta_2 = 90^{\\circ}$) give equal range.'
          ]
        }
      ],
      solvedExamples: [
        {
          problem: '<strong>Solved Problem 1 (Horizontal Launch):</strong> A ball is thrown horizontally at $8.0\\text{ m/s}$ from a $20\\text{ m}$ cliff. Find its hang time, range, and total speed at impact.',
          solution: 'Hang time $t = \\sqrt{\\frac{2(20)}{9.8}} = 2.02\\text{ s}$. Range $x = (8.0)(2.02) = 16.2\\text{ m}$. Vertical impact speed $v_y = 9.8(2.02) = 19.8\\text{ m/s}$, so $v_{\\text{total}} = \\sqrt{8.0^2 + 19.8^2} = 21.4\\text{ m/s}$.'
        },
        {
          problem: '<strong>Solved Problem 2 (Angled Launch):</strong> A soccer ball is kicked with $v_x = 12\\text{ m/s}$ and $v_{iy} = 19.6\\text{ m/s}$. Find its hang time and range.',
          solution: 'Time to peak $= \\frac{19.6}{9.8} = 2.0\\text{ s} \\Rightarrow t_{\\text{total}} = 4.0\\text{ s}$. Range $x = (12\\text{ m/s})(4.0\\text{ s}) = 48\\text{ m}$.'
        }
      ],
      practiceProblems: [
        { q: 'A rock is dropped from a $45\\text{ m}$ bridge. How long does it fall and at what speed does it hit the water?', ans: '$t = 3.03\\text{ s}$, $v = 29.7\\text{ m/s}$' },
        { q: 'An arrow is thrown straight up at $29.4\\text{ m/s}$. Find its maximum height and total time in the air.', ans: '$h = 44.1\\text{ m}$, $t_{\\text{total}} = 6.0\\text{ s}$' },
        { q: 'A cannon fires at $25^{\\circ}$ and lands $80\\text{ m}$ away. What other launch angle at the same speed lands at $80\\text{ m}$?', ans: '$65^{\\circ}$ ($90^{\\circ} - 25^{\\circ}$)' }
      ],
      equations: [
        { name: 'Free-Fall Drop & Impact Speed', formula: 'h = ½ g t² ⇒ t = √(2h/g)   |   v = g t = √(2gh)', vars: 'g = 9.8 m/s² downward' },
        { name: 'Vertical Toss Peak & Hang Time', formula: 't_peak = v_i / g   |   t_total = 2 v_i / g', vars: 'At peak: v_y = 0 m/s, a_y = −9.8 m/s²' },
        { name: '2D Range & Total Velocity', formula: 'x = v_x · t   |   v_total = √(v_x² + v_y²)', vars: 'a_x = 0 m/s² (horizontal velocity is constant)' },
        { name: 'Angled Launch Components', formula: 'v_x = v cos(θ)   |   v_iy = v sin(θ)', vars: 'Max range at θ = 45°; equal range if θ₁ + θ₂ = 90°' }
      ]
    },
    es: {
      title: 'Unidad 3: Caída Libre y Movimiento de Proyectiles (1D y 2D)',
      subtitle: 'Gravedad, Tiros Verticales, Lanzamientos Horizontales y Trayectorias Parabólicas',
      sections: [
        {
          heading: '1. Caída Libre y Proyectiles en 2D',
          bullets: [
            '<strong>Caída Libre:</strong> Sin aire, todos los objetos caen con $g = 9.8\\text{ m/s}^2$ sin importar su masa. En el punto más alto de un tiro vertical, $v_y = 0\\text{ m/s}$ pero $a_y = -9.8\\text{ m/s}^2$.',
            '<strong>Proyectiles 2D:</strong> $v_x$ es constante ($a_x = 0$). El tiempo en el aire depende solo de la altura ($t = \\sqrt{2h/g}$) o de $v_{iy}$ ($t_{\\text{total}} = 2 v_{iy}/g$). Ángulos complementarios ($\\theta_1 + \\theta_2 = 90^{\\circ}$) logran el mismo alcance.'
          ]
        }
      ],
      solvedExamples: [
        {
          problem: '<strong>Problema Resuelto 1 (Lanzamiento Horizontal):</strong> Una pelota se lanza horizontalmente a $8.0\\text{ m/s}$ desde $20\\text{ m}$. Halla tiempo de vuelo y alcance.',
          solution: '$t = \\sqrt{\\frac{2(20)}{9.8}} = 2.02\\text{ s}$; alcance $x = (8.0)(2.02) = 16.2\\text{ m}$.'
        },
        {
          problem: '<strong>Problema Resuelto 2 (Componentes):</strong> Un balón sale con $v_x = 12\\text{ m/s}$ y $v_{iy} = 19.6\\text{ m/s}$. Halla tiempo en el aire y alcance.',
          solution: '$t_{\\text{total}} = \\frac{2(19.6)}{9.8} = 4.0\\text{ s}$; alcance $x = (12)(4.0) = 48\\text{ m}$.'
        }
      ],
      practiceProblems: [
        { q: 'Una roca cae desde $45\\text{ m}$. Halla el tiempo de caída y su rapidez de impacto.', ans: '$t = 3.03\\text{ s}$, $v = 29.7\\text{ m/s}$' },
        { q: 'Una flecha se lanza hacia arriba a $29.4\\text{ m/s}$. Calcula altura máxima y tiempo total.', ans: '$h = 44.1\\text{ m}$, $t_{\\text{total}} = 6.0\\text{ s}$' },
        { q: 'Un proyectil lanzado a $25^{\\circ}$ cae a $80\\text{ m}$. ¿Qué otro ángulo logra el mismo alcance?', ans: '$65^{\\circ}$' }
      ],
      equations: [
        { name: 'Caída Libre', formula: 'h = ½ g t² ⇒ t = √(2h/g)   |   v = g t = √(2gh)', vars: 'g = 9.8 m/s² hacia abajo' },
        { name: 'Tiro Vertical y Alcance 2D', formula: 't_total = 2 v_iy / g   |   x = v_x · t   |   v_total = √(v_x² + v_y²)', vars: 'v_x = v cos(θ), v_iy = v sin(θ)' }
      ]
    }
  },
  4: {
    unit: 4,
    teks: 'TEKS P.5E, P.5F, P.5G, IPC.5B, 8.7A–B',
    en: {
      title: 'Unit 4: Forces, Free-Body Diagrams & Newton’s Three Laws',
      subtitle: 'Contact vs. Field Forces, Net Force, Inertia, F = ma, Action–Reaction Pairs, Friction & Normal Force',
      sections: [
        {
          heading: '1. Forces, FBDs & Newton’s First Law (Inertia)',
          bullets: [
            '<strong>Contact vs. Field Forces:</strong> Contact: normal ($F_N$), tension ($F_T$), friction ($f$), applied push. Field (non-contact): gravity ($F_g$), magnetism, electrostatic force.',
            '<strong>Balanced vs. Unbalanced:</strong> $F_{\\text{net}} = 0\\text{ N}$ means constant velocity ($a = 0$). Unbalanced force ($F_{\\text{net}} \\ne 0$) causes acceleration.',
            '<strong>Newton’s First Law:</strong> Inertia is resistance to changes in velocity and depends <em>solely on mass</em>.'
          ]
        },
        {
          heading: '2. Newton’s Second & Third Laws, Friction & Inclines',
          bullets: [
            '<strong>Newton’s Second Law ($F_{\\text{net}} = ma$):</strong> Acceleration is directly proportional to $F_{\\text{net}}$ and inversely proportional to mass $m$. Mass ($\\text{kg}$) is constant everywhere; weight ($F_g = mg$, in $\\text{N}$) varies with gravity.',
            '<strong>Newton’s Third Law:</strong> Action–reaction forces are equal in magnitude and opposite in direction, acting on <em>two different objects</em> (so they never cancel).',
            '<strong>Friction & Inclines:</strong> $f_k = \\mu_k F_N$. On a ramp inclined at $\\theta$, $F_{g,\\parallel} = mg\\sin\\theta$ and $F_N = mg\\cos\\theta$.'
          ]
        }
      ],
      solvedExamples: [
        {
          problem: '<strong>Solved Problem 1 (Net Force & F = ma):</strong> A $10\\text{ kg}$ crate is pushed right with $65\\text{ N}$ while $25\\text{ N}$ of kinetic friction opposes it. Find its acceleration and coefficient of friction $\\mu_k$.',
          solution: '$F_{\\text{net}} = 65 - 25 = 40\\text{ N right} \\Rightarrow a = \\frac{40\\text{ N}}{10\\text{ kg}} = 4.0\\text{ m/s}^2$. Normal force $F_N = mg = (10)(9.8) = 98\\text{ N}$, so $\\mu_k = \\frac{f_k}{F_N} = \\frac{25}{98} = 0.26$.'
        },
        {
          problem: '<strong>Solved Problem 2 (Vertical Lift):</strong> A crane lifts a $20\\text{ kg}$ beam ($F_g = 196\\text{ N}$) with $250\\text{ N}$ of cable tension. Find net force and upward acceleration.',
          solution: '$F_{\\text{net}} = 250 - 196 = 54\\text{ N upward} \\Rightarrow a = \\frac{54\\text{ N}}{20\\text{ kg}} = 2.7\\text{ m/s}^2$.'
        }
      ],
      practiceProblems: [
        { q: 'Two perpendicular forces of $30\\text{ N}$ east and $40\\text{ N}$ north act on a $5\\text{ kg}$ drone. Find the net force and acceleration.', ans: '$F_{\\text{net}} = 50\\text{ N}$, $a = 10\\text{ m/s}^2$' },
        { q: 'A $10\\text{ kg}$ box ($F_g = 98\\text{ N}$) sits on a table while a student presses down on it with $32\\text{ N}$. What is the normal force?', ans: '$130\\text{ N}$' },
        { q: 'A $2,500\\text{ kg}$ truck collides with a $1,000\\text{ kg}$ car. Which vehicle experiences the larger impact force?', ans: 'Neither—by Newton’s Third Law, both forces are equal in magnitude.' }
      ],
      equations: [
        { name: 'Newton’s Second Law', formula: 'F_net = m · a   ⇒   a = F_net / m', vars: 'F_net in N, m in kg, a in m/s²' },
        { name: '2D Perpendicular Net Force', formula: 'F_net = √(F_x² + F_y²)', vars: 'Vector sum of perpendicular forces' },
        { name: 'Weight & Kinetic Friction', formula: 'F_g = m · g   |   f_k = μ_k · F_N', vars: 'g = 9.8 N/kg on Earth; μ_k is unitless' },
        { name: 'Inclined Plane Components', formula: 'F_g,∥ = m g sin(θ)   |   F_N = m g cos(θ)', vars: 'θ = ramp incline angle above horizontal' }
      ]
    },
    es: {
      title: 'Unidad 4: Fuerzas, Diagramas de Cuerpo Libre y Leyes de Newton',
      subtitle: 'Fuerzas de Contacto vs. Campo, Fuerza Neta, Inercia, F = ma, Acción–Reacción y Fricción',
      sections: [
        {
          heading: '1. Leyes de Newton, Fricción y Fuerza Normal',
          bullets: [
            '<strong>1ª Ley (Inercia):</strong> Resistencia a cambiar de velocidad; depende solo de la masa. Si $F_{\\text{neta}} = 0\\text{ N}$, la aceleración es cero.',
            '<strong>2ª Ley ($F_{\\text{neta}} = ma$):</strong> La masa ($\\text{kg}$) es constante; el peso ($F_g = mg$, en $\\text{N}$) cambia con la gravedad.',
            '<strong>3ª Ley (Acción–Reacción):</strong> Fuerzas iguales y opuestas sobre <em>dos objetos distintos</em> (no se cancelan). Fricción cinética: $f_k = \\mu_k F_N$.'
          ]
        }
      ],
      solvedExamples: [
        {
          problem: '<strong>Problema Resuelto 1:</strong> Una caja de $10\\text{ kg}$ se empuja con $65\\text{ N}$ contra $25\\text{ N}$ de fricción. Halla $a$ y $\\mu_k$.',
          solution: '$F_{\\text{neta}} = 65 - 25 = 40\\text{ N} \\Rightarrow a = \\frac{40}{10} = 4.0\\text{ m/s}^2$. $F_N = 98\\text{ N} \\Rightarrow \\mu_k = \\frac{25}{98} = 0.26$.'
        },
        {
          problem: '<strong>Problema Resuelto 2:</strong> Una grúa levanta una viga de $20\\text{ kg}$ ($F_g = 196\\text{ N}$) con tensión de $250\\text{ N}$. Halla $a$.',
          solution: '$F_{\\text{neta}} = 250 - 196 = 54\\text{ N} \\Rightarrow a = \\frac{54}{20} = 2.7\\text{ m/s}^2$.'
        }
      ],
      practiceProblems: [
        { q: 'Dos fuerzas perpendiculares de $30\\text{ N}$ este y $40\\text{ N}$ norte actúan sobre un dron de $5\\text{ kg}$. Halla $F_{\\text{neta}}$ y $a$.', ans: '$F_{\\text{neta}} = 50\\text{ N}$, $a = 10\\text{ m/s}^2$' },
        { q: 'Una caja de $10\\text{ kg}$ ($98\\text{ N}$) está en una mesa y la presionan hacia abajo con $32\\text{ N}$. Halla $F_N$.', ans: '$130\\text{ N}$' },
        { q: 'Un camión de $2,500\\text{ kg}$ choca con un auto de $1,000\\text{ kg}$. ¿Cuál recibe mayor fuerza?', ans: 'Ambos reciben exactamente la misma magnitud de fuerza (3ª Ley).' }
      ],
      equations: [
        { name: 'Segunda Ley de Newton', formula: 'F_neta = m · a   ⇒   a = F_neta / m', vars: 'F_neta en N, m en kg, a en m/s²' },
        { name: 'Peso, Fricción y Rampa', formula: 'F_g = m g  |  f_k = μ_k F_N  |  F_g,∥ = m g sin(θ)', vars: 'F_N = m g cos(θ) en plano inclinado' }
      ]
    }
  },
  5: {
    unit: 5,
    teks: 'TEKS P.5D, P.5F, P.5H',
    en: {
      title: 'Unit 5: Circular Motion, Universal Gravitation & Orbital Mechanics',
      subtitle: 'Centripetal Acceleration & Force, Tangential Speed, Newton’s Law of Gravitation, Fields & Kepler’s Laws',
      sections: [
        {
          heading: '1. Uniform Circular Motion & Centripetal Force',
          bullets: [
            '<strong>Inward Direction:</strong> Even at constant speed, direction changes continuously. Both $\\vec{a}_c$ and $\\vec{F}_c$ ALWAYS point <strong>radially inward toward the center</strong>, perpendicular ($90^{\\circ}$) to tangential velocity $\\vec{v}$. If released, inertia carries the object along a straight tangent line.',
            '<strong>Tangential Speed & Scaling:</strong> $v = \\frac{2\\pi r}{T} = 2\\pi r f$. Doubling speed ($2v$) quadruples ($4\\times$) $a_c = \\frac{v^2}{r}$ and $F_c = \\frac{mv^2}{r}$; doubling radius ($2r$) halves them.'
          ]
        },
        {
          heading: '2. Universal Gravitation, Orbits & Kepler’s Laws',
          bullets: [
            '<strong>Inverse-Square Law ($F_g = G \\frac{m_1 m_2}{r^2}$):</strong> Measure $r$ center-to-center ($r = R_1 + \\text{gap} + R_2$). Doubling $r$ reduces $F_g$ to $\\frac{1}{4}$; halving $r$ multiplies $F_g$ by $4$. Gravitational field $g = \\frac{GM}{r^2}$ is independent of test mass.',
            '<strong>Orbits & Kepler’s Laws:</strong> $v_{\\text{orbit}} = \\sqrt{\\frac{GM}{r}}$ (independent of satellite mass). (1) Orbits are ellipses with Sun at one focus. (2) Planets move fastest at perihelion. (3) $T^2 = r^3$ (years & AU).'
          ]
        }
      ],
      solvedExamples: [
        {
          problem: '<strong>Solved Problem 1 (Centripetal Force):</strong> A $1,500\\text{ kg}$ car rounds a $50\\text{ m}$ radius flat curve at $15\\text{ m/s}$. Find $a_c$ and required static friction $F_c$.',
          solution: '$a_c = \\frac{v^2}{r} = \\frac{15^2}{50} = 4.5\\text{ m/s}^2$. $F_c = m a_c = (1,500)(4.5) = 6,750\\text{ N}$ directed toward the center of the turn.'
        },
        {
          problem: '<strong>Solved Problem 2 (Universal Gravitation):</strong> Two planets experience $F_g = 4.0 \\times 10^{20}\\text{ N}$. If one mass doubles ($2m_1$) and distance is cut in half ($\\frac{1}{2}r$), find the new force.',
          solution: 'Numerator multiplies by $2$; denominator divides by $(1/2)^2 = 1/4$ (multiplying force by $4$). New force $= 2 \\times 4 \\times (4.0 \\times 10^{20}) = 3.2 \\times 10^{21}\\text{ N}$.'
        }
      ],
      practiceProblems: [
        { q: 'A Ferris wheel of radius $15\\text{ m}$ completes one rotation every $30\\text{ s}$. Find a rider’s tangential speed.', ans: '$3.14\\text{ m/s}$ ($v = 2\\pi(15)/30$)' },
        { q: 'Find the surface gravitational field $g$ of a planet with $M = 6.0 \\times 10^{24}\\text{ kg}$ and $r = 4.0 \\times 10^6\\text{ m}$ ($G = 6.67 \\times 10^{-11}$).', ans: '$25.0\\text{ N/kg}$' },
        { q: 'An exoplanet orbits a Sun-like star at $r = 4\\text{ AU}$. Use $T^2 = r^3$ to find its orbital period in Earth years.', ans: '$8.0\\text{ years}$' }
      ],
      equations: [
        { name: 'Tangential Speed & Period', formula: 'v = 2 π r / T = 2 π r f   |   T = 1 / f', vars: 'r = radius (m), T = period (s), f = frequency (Hz)' },
        { name: 'Centripetal Acceleration & Force', formula: 'a_c = v² / r   |   F_c = m v² / r', vars: 'Always directed toward center; v_max = √(μ_s g r) on flat turn' },
        { name: 'Universal Gravitation & Field', formula: 'F_g = G (m₁ m₂) / r²   |   g = G M / r²', vars: 'G = 6.67 × 10⁻¹¹ N·m²/kg², r = center-to-center distance' },
        { name: 'Orbital Speed & Kepler’s 3rd Law', formula: 'v_orbit = √(G M / r)   |   T² = r³ (years & AU)', vars: 'Satellite mass cancels out of circular orbital speed' }
      ]
    },
    es: {
      title: 'Unidad 5: Movimiento Circular, Gravitación Universal y Mecánica Orbital',
      subtitle: 'Aceleración y Fuerza Centrípeta, Rapidez Tangencial, Gravitación Universal y Leyes de Kepler',
      sections: [
        {
          heading: '1. Movimiento Circular Uniforme y Gravitación Universal',
          bullets: [
            '<strong>Dirección Centrípeta:</strong> $\\vec{a}_c$ y $\\vec{F}_c$ apuntan siempre hacia el centro ($90^{\\circ}$ respecto a $\\vec{v}$). Al soltarse, la inercia lleva al objeto en línea recta tangente.',
            '<strong>Gravitación ($F_g = G \\frac{m_1 m_2}{r^2}$):</strong> Ley del inverso del cuadrado: duplicar $r$ reduce $F_g$ a $\\frac{1}{4}$. Velocidad orbital $v = \\sqrt{GM/r}$ y 3ª Ley de Kepler $T^2 = r^3$.'
          ]
        }
      ],
      solvedExamples: [
        {
          problem: '<strong>Problema Resuelto 1:</strong> Un auto de $1,500\\text{ kg}$ gira en un radio de $50\\text{ m}$ a $15\\text{ m/s}$. Halla $a_c$ y $F_c$.',
          solution: '$a_c = \\frac{15^2}{50} = 4.5\\text{ m/s}^2$; $F_c = (1,500)(4.5) = 6,750\\text{ N}$ hacia el centro.'
        },
        {
          problem: '<strong>Problema Resuelto 2:</strong> Dos planetas tienen $F_g = 4.0 \\times 10^{20}\\text{ N}$. Si una masa se duplica y la distancia se reduce a la mitad, halla la nueva fuerza.',
          solution: '$2 \\times 4 \\times (4.0 \\times 10^{20}) = 3.2 \\times 10^{21}\\text{ N}$.'
        }
      ],
      practiceProblems: [
        { q: 'Una rueda de la fortuna de $15\\text{ m}$ de radio tarda $30\\text{ s}$ por vuelta. Halla la rapidez tangencial.', ans: '$3.14\\text{ m/s}$' },
        { q: 'Calcula el campo gravitacional $g$ de un planeta con $M = 6.0 \\times 10^{24}\\text{ kg}$ y $r = 4.0 \\times 10^6\\text{ m}$.', ans: '$25.0\\text{ N/kg}$' },
        { q: 'Un exoplaneta orbita a $r = 4\\text{ UA}$. Usa $T^2 = r^3$ para hallar su período en años.', ans: '$8.0\\text{ años}$' }
      ],
      equations: [
        { name: 'Rapidez Tangencial y Centrípeta', formula: 'v = 2πr/T  |  a_c = v²/r  |  F_c = mv²/r', vars: 'Siempre dirigida hacia el centro' },
        { name: 'Gravitación, Órbita y Kepler', formula: 'F_g = G(m₁m₂)/r²  |  g = GM/r²  |  v = √(GM/r)  |  T² = r³', vars: 'G = 6.67 × 10⁻¹¹ N·m²/kg²' }
      ]
    }
  },
  6: {
    unit: 6,
    teks: 'TEKS P.7A, P.7B, P.7C, IPC.6C, 6.8A–B, 7.8A',
    en: {
      title: 'Unit 6: Work, Power, Energy & Conservation of Mechanical Energy',
      subtitle: 'Mechanical Work, Power, Kinetic Energy, Work–Energy Theorem, Potential Energy, Conservation & Thermal Transfer',
      sections: [
        {
          heading: '1. Mechanical Work ($W = F d \\cos\\theta$) & Power ($P = W/t = Fv$)',
          bullets: [
            '<strong>When Work Is Done:</strong> Work (in Joules, $\\text{J}$) occurs only when a force component acts parallel to displacement. Holding a heavy barbell motionless ($d = 0$) or carrying a bag horizontally ($\\theta = 90^{\\circ}$) does <strong>$0\\text{ J}$</strong> of lifting work.',
            '<strong>Power ($P$, in Watts, $\\text{W} = \\text{J/s}$):</strong> Measures how fast work is done ($P = \\frac{W}{t} = Fv$). Running up stairs does the <em>same</em> work ($W = mgh$) as walking, but generates <em>more power</em> because time $t$ is shorter.'
          ]
        },
        {
          heading: '2. Kinetic Energy, Work–Energy Theorem & Potential Energy',
          bullets: [
            '<strong>Kinetic Energy ($KE = \\frac{1}{2}mv^2$):</strong> Scales linearly with mass $m$ and with the <em>square</em> of speed ($v^2$). Doubling speed ($2v$) quadruples ($4\\times$) kinetic energy and quadruples minimum braking distance.',
            '<strong>Work–Energy Theorem ($W_{\\text{net}} = \\Delta KE = KE_f - KE_i$):</strong> Positive net work speeds an object up; negative work (friction) slows it down.',
            '<strong>Potential Energy ($PE$):</strong> Gravitational $PE_g = mgh$; Elastic spring $PE_e = \\frac{1}{2}kx^2$; Chemical PE is stored in molecular bonds (batteries, fuel, food).'
          ]
        },
        {
          heading: '3. Conservation of Mechanical Energy & Heat Transfer',
          bullets: [
            '<strong>Total Mechanical Energy ($ME = KE + PE$):</strong> Without friction, $ME$ stays constant ($KE_i + PE_i = KE_f + PE_f$). At $h = \\frac{1}{2}H$ on a drop from rest, $PE_g = KE$ ($50\\%$ each). With friction, $E_{\\text{thermal}} = ME_i - ME_f$.',
            '<strong>Thermal Energy Transfer:</strong> <strong>Conduction</strong> = direct particle contact (metal spoon in hot cocoa); <strong>Convection</strong> = fluid circulation (warm air/water rising, cool sinking); <strong>Radiation</strong> = electromagnetic waves across space (sunlight, campfire warmth).'
          ]
        }
      ],
      solvedExamples: [
        {
          problem: '<strong>Solved Problem 1 (Work–Energy Theorem):</strong> A $1,200\\text{ kg}$ car traveling at $20\\text{ m/s}$ brakes to a complete stop over $40\\text{ m}$. Find the net braking work and average friction force.',
          solution: '$W_{\\text{net}} = \\Delta KE = 0 - \\frac{1}{2}(1,200)(20^2) = -240,000\\text{ J}$. Using $W = F d$, $F = \\frac{-240,000\\text{ J}}{40\\text{ m}} = -6,000\\text{ N}$ ($6,000\\text{ N}$ opposing motion).'
        },
        {
          problem: '<strong>Solved Problem 2 (Conservation of Energy):</strong> A $60\\text{ kg}$ diver steps off a $10\\text{ m}$ platform ($g = 9.8\\text{ m/s}^2$). Find their speed upon entering the water.',
          solution: 'Set $mgh = \\frac{1}{2}mv^2 \\Rightarrow v = \\sqrt{2gh} = \\sqrt{2(9.8)(10)} = \\sqrt{196} = 14.0\\text{ m/s}$.'
        }
      ],
      practiceProblems: [
        { q: 'Toby ($80\\text{ kg}$) climbs a $9.0\\text{ m}$ ladder in $12\\text{ s}$ ($g = 9.8\\text{ m/s}^2$). Calculate his work done and power output.', ans: '$W = 7,056\\text{ J}$, $P = 588\\text{ W}$' },
        { q: 'A spring with $k = 200\\text{ N/m}$ is compressed by $0.30\\text{ m}$. How much elastic potential energy is stored?', ans: '$9.0\\text{ J}$' },
        { q: 'A roller coaster starts at the top with $120,000\\text{ J}$ of mechanical energy and has $85,000\\text{ J}$ at the bottom. How much energy became heat/sound?', ans: '$35,000\\text{ J}$' }
      ],
      equations: [
        { name: 'Mechanical Work & Power', formula: 'W = F d cos(θ)   |   P = W / t = F v', vars: 'W in Joules (J), P in Watts (W = J/s)' },
        { name: 'Kinetic Energy & Work–Energy Theorem', formula: 'KE = ½ m v²   |   W_net = ΔKE = KE_f − KE_i', vars: 'Doubling v quadruples KE and stopping distance' },
        { name: 'Gravitational & Elastic Potential Energy', formula: 'PE_g = m g h   |   PE_e = ½ k x²', vars: 'k = spring constant (N/m), x = stretch/compression (m)' },
        { name: 'Conservation of Energy', formula: 'ME = KE + PE   |   KE_i + PE_i = KE_f + PE_f + E_thermal', vars: 'Total energy is conserved in all closed systems' }
      ]
    },
    es: {
      title: 'Unidad 6: Trabajo, Potencia, Energía y Conservación de la Energía',
      subtitle: 'Trabajo Mecánico, Potencia, Energía Cinética, Teorema Trabajo–Energía, Energía Potencial y Calor',
      sections: [
        {
          heading: '1. Trabajo, Potencia, Energía y Conservación',
          bullets: [
            '<strong>Trabajo ($W = Fd\\cos\\theta$) y Potencia ($P = W/t = Fv$):</strong> Si $d = 0$ o la fuerza es perpendicular ($90^{\\circ}$) al desplazamiento, $W = 0\\text{ J}$. Subir escaleras corriendo realiza el mismo trabajo que caminando, pero con mayor potencia.',
            '<strong>Energía Cinética y Potencial:</strong> $KE = \\frac{1}{2}mv^2$ (duplicar $v$ cuadruplica $KE$); $PE_g = mgh$; $PE_e = \\frac{1}{2}kx^2$. Teorema Trabajo–Energía: $W_{\\text{neto}} = \\Delta KE$.',
            '<strong>Conservación y Transferencia Térmica:</strong> $ME = KE + PE$ se conserva sin fricción. Calor: <strong>Conducción</strong> (contacto directo), <strong>Convección</strong> (corrientes en fluidos) y <strong>Radiación</strong> (ondas electromagnéticas).'
          ]
        }
      ],
      solvedExamples: [
        {
          problem: '<strong>Problema Resuelto 1:</strong> Un auto de $1,200\\text{ kg}$ a $20\\text{ m/s}$ frena hasta detenerse en $40\\text{ m}$. Halla el trabajo neto y la fuerza de fricción.',
          solution: '$W_{\\text{neto}} = 0 - \\frac{1}{2}(1,200)(20^2) = -240,000\\text{ J}$; $F = \\frac{-240,000}{40} = -6,000\\text{ N}$.'
        },
        {
          problem: '<strong>Problema Resuelto 2:</strong> Un clavadista de $60\\text{ kg}$ salta desde $10\\text{ m}$ ($g = 9.8\\text{ m/s}^2$). Halla su rapidez al tocar el agua.',
          solution: '$v = \\sqrt{2gh} = \\sqrt{2(9.8)(10)} = 14.0\\text{ m/s}$.'
        }
      ],
      practiceProblems: [
        { q: 'Toby ($80\\text{ kg}$) sube una escalera de $9.0\\text{ m}$ en $12\\text{ s}$. Calcula su trabajo y potencia.', ans: '$W = 7,056\\text{ J}$, $P = 588\\text{ W}$' },
        { q: 'Un resorte con $k = 200\\text{ N/m}$ se comprime $0.30\\text{ m}$. ¿Cuánta energía potencial elástica almacena?', ans: '$9.0\\text{ J}$' },
        { q: 'Una montaña rusa inicia con $120,000\\text{ J}$ de energía mecánica y llega abajo con $85,000\\text{ J}$. ¿Cuánto se convirtió en calor?', ans: '$35,000\\text{ J}$' }
      ],
      equations: [
        { name: 'Trabajo y Potencia', formula: 'W = F d cos(θ)   |   P = W / t = F v', vars: 'W en Joules (J), P en Watts (W)' },
        { name: 'Energía Cinética y Potencial', formula: 'KE = ½ m v²  |  PE_g = m g h  |  PE_e = ½ k x²', vars: 'W_neto = ΔKE; ME = KE + PE' }
      ]
    }
  },
  7: {
    unit: 7,
    teks: 'TEKS P.7D, P.7E, IPC.5C',
    en: {
      title: 'Unit 7: Linear Momentum, Impulse & Collisions',
      subtitle: 'Momentum Vectors, Impulse–Momentum Theorem, Cushioning Safety, Conservation of Momentum & Elastic vs. Inelastic Collisions',
      sections: [
        {
          heading: '1. Linear Momentum ($p = mv$) & Impulse–Momentum Theorem ($J = F\\Delta t = \\Delta p$)',
          bullets: [
            '<strong>Momentum ($p = mv$, in $\\text{kg}\\cdot\\text{m/s}$):</strong> Vector quantity pointing in the direction of velocity. An object at rest ($v = 0$) has $0$ momentum regardless of mass.',
            '<strong>Impulse ($J = F\\Delta t = m(v_f - v_i)$):</strong> Area under a Force–Time graph equals impulse. Rebounding (bouncing back, $v_f = -v_i$) produces $\\Delta p = -2mv$, twice the impulse of sticking ($v_f = 0$).',
            '<strong>Safety & Cushioning:</strong> Airbags, crumple zones, and foam pads keep $\\Delta p$ the same while <strong>increasing impact time $\\Delta t$</strong>, which <strong>decreases impact force $F = \\frac{\\Delta p}{\\Delta t}$</strong>.'
          ]
        },
        {
          heading: '2. Conservation of Momentum & Collision Types',
          bullets: [
            '<strong>Isolated Systems ($p_i = p_f$):</strong> Total momentum is conserved in ALL isolated collisions and explosions (recoil), regardless of whether kinetic energy is lost.',
            '<strong>Elastic Collisions:</strong> Objects bounce apart; <strong>BOTH</strong> total momentum and total kinetic energy ($KE_i = KE_f$) are conserved.',
            '<strong>Inelastic & Perfectly Inelastic Collisions:</strong> Momentum is conserved, but some $KE$ converts into heat, sound, and deformation. In <strong>perfectly inelastic</strong> collisions, objects stick together ($m_1 v_{1i} + m_2 v_{2i} = (m_1 + m_2)v_f$).'
          ]
        }
      ],
      solvedExamples: [
        {
          problem: '<strong>Solved Problem 1 (Impulse–Momentum):</strong> A $250\\text{ kg}$ bumper car moving at $12\\text{ m/s}$ hits a wall and stops in $0.50\\text{ s}$. Find the impulse and average stopping force.',
          solution: 'Impulse $J = \\Delta p = m(v_f - v_i) = (250)(0 - 12) = -3,000\\text{ N}\\cdot\\text{s}$. Average force $F = \\frac{\\Delta p}{\\Delta t} = \\frac{-3,000}{0.50} = -6,000\\text{ N}$ ($6,000\\text{ N}$ opposing motion).'
        },
        {
          problem: '<strong>Solved Problem 2 (Head-On Perfectly Inelastic Collision):</strong> A $3,600\\text{ kg}$ truck moving east at $11\\text{ m/s}$ collides head-on with a $1,673\\text{ kg}$ SUV moving west at $18\\text{ m/s}$, and they stick together. Find their final velocity.',
          solution: '$p_{\\text{net}} = (3,600)(11) - (1,673)(18) = 39,600 - 30,114 = +9,486\\text{ kg}\\cdot\\text{m/s}$. Combined mass $= 5,273\\text{ kg}$, so $v_f = \\frac{9,486}{5,273} = 1.80\\text{ m/s east}$.'
        }
      ],
      practiceProblems: [
        { q: 'A $300\\text{ kg}$ cannon at rest fires a $15\\text{ kg}$ cannonball at $60\\text{ m/s}$. What is the recoil speed of the cannon?', ans: '$3.0\\text{ m/s}$ backward' },
        { q: 'A $0.05\\text{ kg}$ bullet at $300\\text{ m/s}$ embeds into a stationary $2.95\\text{ kg}$ wooden block. Find their shared speed after impact.', ans: '$5.0\\text{ m/s}$' },
        { q: 'A $4\\text{ kg}$ cart at $8\\text{ m/s}$ sticks to an identical stationary $4\\text{ kg}$ cart ($v_f = 4\\text{ m/s}$). How much kinetic energy was lost?', ans: '$64\\text{ J}$ ($128\\text{ J} - 64\\text{ J}$)' }
      ],
      equations: [
        { name: 'Linear Momentum', formula: 'p = m · v', vars: 'Units: kg·m/s (equivalent to N·s); vector quantity' },
        { name: 'Impulse–Momentum Theorem', formula: 'J = F Δt = Δp = m (v_f − v_i)', vars: 'Area under Force–Time graph = Impulse J' },
        { name: 'General Momentum Conservation', formula: 'm₁ v₁ᵢ + m₂ v₂ᵢ = m₁ v₁f + m₂ v₂f', vars: 'Holds for all isolated collisions; watch +/- direction signs' },
        { name: 'Perfectly Inelastic (Sticking)', formula: 'm₁ v₁ᵢ + m₂ v₂ᵢ = (m₁ + m₂) v_f', vars: 'Momentum conserved; KE decreases (heat/sound/deformation)' },
        { name: 'Recoil / Explosion from Rest', formula: '0 = m₁ v₁f + m₂ v₂f   ⇒   m₁ |v₁| = m₂ |v₂|', vars: 'Two objects push apart in opposite directions' }
      ]
    },
    es: {
      title: 'Unidad 7: Cantidad de Movimiento (Momento Lineal), Impulso y Choques',
      subtitle: 'Momento Vectorial, Teorema Impulso–Momento, Seguridad en Impactos y Choques Elásticos vs. Inelásticos',
      sections: [
        {
          heading: '1. Momento Lineal, Impulso y Conservación',
          bullets: [
            '<strong>Momento ($p = mv$) e Impulso ($J = F\\Delta t = \\Delta p$):</strong> Las bolsas de aire y zonas de deformación aumentan el tiempo de impacto $\\Delta t$ para reducir la fuerza $F = \\frac{\\Delta p}{\\Delta t}$.',
            '<strong>Conservación ($p_i = p_f$):</strong> Se conserva en todo choque aislado. En <strong>choques elásticos</strong> también se conserva $KE$; en <strong>inelásticos</strong> se pierde $KE$ en calor/sonido; en <strong>perfectamente inelásticos</strong> los objetos quedan unidos.'
          ]
        }
      ],
      solvedExamples: [
        {
          problem: '<strong>Problema Resuelto 1:</strong> Un auto chocón de $250\\text{ kg}$ a $12\\text{ m/s}$ choca y se detiene en $0.50\\text{ s}$. Halla impulso y fuerza.',
          solution: '$J = 250(0 - 12) = -3,000\\text{ N}\\cdot\\text{s}$; $F = \\frac{-3,000}{0.50} = -6,000\\text{ N}$.'
        },
        {
          problem: '<strong>Problema Resuelto 2:</strong> Un camión de $3,600\\text{ kg}$ al este ($11\\text{ m/s}$) choca de frente con un SUV de $1,673\\text{ kg}$ al oeste ($18\\text{ m/s}$) y quedan unidos. Halla $v_f$.',
          solution: '$p_{\\text{neto}} = 39,600 - 30,114 = +9,486\\text{ kg}\\cdot\\text{m/s}$; $v_f = \\frac{9,486}{5,273} = 1.80\\text{ m/s}$ al este.'
        }
      ],
      practiceProblems: [
        { q: 'Un cañón de $300\\text{ kg}$ dispara una bala de $15\\text{ kg}$ a $60\\text{ m/s}$. Halla la rapidez de retroceso del cañón.', ans: '$3.0\\text{ m/s}$ hacia atrás' },
        { q: 'Una bala de $0.05\\text{ kg}$ a $300\\text{ m/s}$ se incrusta en un bloque de $2.95\\text{ kg}$ en reposo. Halla $v_f$.', ans: '$5.0\\text{ m/s}$' },
        { q: 'Un carrito de $4\\text{ kg}$ a $8\\text{ m/s}$ se acopla a otro igual en reposo ($v_f = 4\\text{ m/s}$). ¿Cuánta $KE$ se perdió?', ans: '$64\\text{ J}$' }
      ],
      equations: [
        { name: 'Momento e Impulso', formula: 'p = m v   |   J = F Δt = Δp = m(v_f − v_i)', vars: 'Unidades: kg·m/s = N·s' },
        { name: 'Conservación en Choques', formula: 'm₁v₁ᵢ + m₂v₂ᵢ = m₁v₁f + m₂v₂f   |   (m₁ + m₂)v_f', vars: 'Elástico conserva KE; inelástico pierde KE' }
      ]
    }
  },
  8: {
    unit: 8,
    teks: 'TEKS P.6A, P.6C, C.6A, C.6B, IPC.5E',
    en: {
      title: 'Unit 8: Electrostatics, Coulomb’s Law, Electric Fields & Atomic Models',
      subtitle: 'Charge Transfer, Conduction vs. Induction, Coulomb’s Inverse-Square Law, Electric Field Lines & Evolution of the Atom',
      sections: [
        {
          heading: '1. Electric Charge, Quantization & Charging Methods',
          bullets: [
            '<strong>Subatomic Charges & Electron Transfer:</strong> Protons ($+1$), Electrons ($-1$), Neutrons ($0$). Only electrons transfer between objects: gaining electrons makes an object negative; losing electrons makes it positive ($Q = N e$, where $e = 1.6 \\times 10^{-19}\\text{ C}$).',
            '<strong>Attraction vs. Repulsion:</strong> Like charges repel; opposite charges attract. A charged object also attracts a <em>neutral</em> object by polarizing (shifting) its electrons.',
            '<strong>Conduction vs. Induction:</strong> <strong>Conduction</strong> (direct touch) transfers the <em>same</em> sign of charge; <strong>Induction</strong> (without touching, with grounding) produces the <em>opposite</em> charge.'
          ]
        },
        {
          heading: '2. Coulomb’s Law ($F_e = k \\frac{|q_1 q_2|}{r^2}$) & Electric Fields ($E = F/q = kq/r^2$)',
          bullets: [
            '<strong>Coulomb’s Law ($k = 8.99 \\times 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$):</strong> Obeys the inverse-square law ($1/r^2$) and Newton’s Third Law (unequal charges still exert <em>equal</em> force magnitudes on each other).',
            '<strong>Electric Field Lines:</strong> Point in the direction of force on a positive test charge—<strong>AWAY from positive ($+$)</strong> charges and <strong>TOWARD negative ($-$)</strong> charges. Field lines never cross.'
          ]
        },
        {
          heading: '3. Historical Atomic Models (TEKS C.6A–B)',
          bullets: [
            '<strong>Chronological Progression:</strong> <strong>Dalton (1803)</strong> indivisible solid sphere $\\rightarrow$ <strong>Thomson (1897)</strong> cathode-ray tube discovers electron (plum pudding model) $\\rightarrow$ <strong>Rutherford (1911)</strong> gold-foil experiment discovers dense positive nucleus $\\rightarrow$ <strong>Bohr (1913)</strong> quantized circular energy orbits $\\rightarrow$ <strong>Quantum Model (1926)</strong> 3D electron probability clouds (orbitals) + <strong>Chadwick (1932)</strong> discovers neutral neutron.'
          ]
        }
      ],
      solvedExamples: [
        {
          problem: '<strong>Solved Problem 1 (Coulomb’s Law):</strong> Find the electrostatic force between $+2.0 \\times 10^{-6}\\text{ C}$ and $-3.0 \\times 10^{-6}\\text{ C}$ separated by $0.30\\text{ m}$ ($k = 9.0 \\times 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$).',
          solution: '$F_e = \\frac{(9.0 \\times 10^9)(2.0 \\times 10^{-6})(3.0 \\times 10^{-6})}{(0.30)^2} = \\frac{0.054}{0.09} = 0.60\\text{ N}$ (attractive, since signs are opposite).'
        },
        {
          problem: '<strong>Solved Problem 2 (Electric Field Strength):</strong> Calculate the electric field $2.0\\text{ m}$ away from a $+4.0 \\times 10^{-6}\\text{ C}$ point charge.',
          solution: '$E = \\frac{kq}{r^2} = \\frac{(9.0 \\times 10^9)(4.0 \\times 10^{-6})}{(2.0)^2} = \\frac{36,000}{4} = 9,000\\text{ N/C}$ pointing radially outward.'
        }
      ],
      practiceProblems: [
        { q: 'How many electrons make up a net charge of $-4.8 \\times 10^{-12}\\text{ C}$ ($e = 1.6 \\times 10^{-19}\\text{ C}$)?', ans: '$3.0 \\times 10^7$ electrons' },
        { q: 'Two charges exert $180\\text{ N}$ of force on each other. If the distance between them is tripled ($3r$), what is the new force?', ans: '$20\\text{ N}$ ($180 \\div 9$)' },
        { q: 'Which experiment proved the atom has a tiny, dense, positively charged nucleus?', ans: 'Ernest Rutherford’s gold-foil experiment' }
      ],
      equations: [
        { name: 'Quantization of Electric Charge', formula: 'Q = N · e', vars: 'e = 1.60 × 10⁻¹⁹ C, N = integer number of electrons transferred' },
        { name: 'Coulomb’s Electrostatic Law', formula: 'F_e = k |q₁ q₂| / r²', vars: 'k = 8.99 × 10⁹ N·m²/C² (≈ 9.0 × 10⁹), r in meters' },
        { name: 'Electric Field Strength', formula: 'E = F_e / q_test = k |q_source| / r²', vars: 'Units: N/C; points away from + and toward −' }
      ]
    },
    es: {
      title: 'Unidad 8: Electrostática, Ley de Coulomb, Campos Eléctricos y Modelos Atómicos',
      subtitle: 'Transferencia de Carga, Conducción vs. Inducción, Ley de Coulomb, Líneas de Campo y Modelos del Átomo',
      sections: [
        {
          heading: '1. Carga Eléctrica, Ley de Coulomb y Modelos Atómicos',
          bullets: [
            '<strong>Carga y Métodos:</strong> Solo los electrones ($-1$) se transfieren ($Q = Ne$, $e = 1.6 \\times 10^{-19}\\text{ C}$). Cargas iguales se repelen; opuestas se atraen. <strong>Conducción</strong> (contacto) da la misma carga; <strong>Inducción</strong> (sin contacto + tierra) da carga opuesta.',
            '<strong>Coulomb y Campo Eléctrico:</strong> $F_e = k\\frac{|q_1 q_2|}{r^2}$ y $E = \\frac{F}{q} = \\frac{kq}{r^2}$ (las líneas salen de $+$ y entran en $-$).',
            '<strong>Modelos Atómicos:</strong> Dalton (esfera sólida) $\\rightarrow$ Thomson (budín con electrones) $\\rightarrow$ Rutherford (lámina de oro, núcleo) $\\rightarrow$ Bohr (órbitas cuantizadas) $\\rightarrow$ Cuántico (nubes de probabilidad).'
          ]
        }
      ],
      solvedExamples: [
        {
          problem: '<strong>Problema Resuelto 1:</strong> Halla la fuerza entre $+2.0 \\times 10^{-6}\\text{ C}$ y $-3.0 \\times 10^{-6}\\text{ C}$ separados por $0.30\\text{ m}$.',
          solution: '$F_e = \\frac{(9.0 \\times 10^9)(2.0 \\times 10^{-6})(3.0 \\times 10^{-6})}{(0.30)^2} = 0.60\\text{ N}$ (atractiva).'
        },
        {
          problem: '<strong>Problema Resuelto 2:</strong> Calcula el campo eléctrico a $2.0\\text{ m}$ de una carga de $+4.0 \\times 10^{-6}\\text{ C}$.',
          solution: '$E = \\frac{(9.0 \\times 10^9)(4.0 \\times 10^{-6})}{2.0^2} = 9,000\\text{ N/C}$ hacia afuera.'
        }
      ],
      practiceProblems: [
        { q: '¿Cuántos electrones forman una carga de $-4.8 \\times 10^{-12}\\text{ C}$?', ans: '$3.0 \\times 10^7$ electrones' },
        { q: 'Dos cargas ejercen $180\\text{ N}$. Si se triplica la distancia ($3r$), ¿cuál es la nueva fuerza?', ans: '$20\\text{ N}$' },
        { q: '¿Qué experimento descubrió el núcleo denso y positivo del átomo?', ans: 'El experimento de la lámina de oro de Rutherford' }
      ],
      equations: [
        { name: 'Carga Cuantizada y Ley de Coulomb', formula: 'Q = N e   |   F_e = k |q₁ q₂| / r²', vars: 'e = 1.60 × 10⁻¹⁹ C; k = 8.99 × 10⁹ N·m²/C²' },
        { name: 'Campo Eléctrico', formula: 'E = F_e / q = k |q| / r²', vars: 'Unidades: N/C' }
      ]
    }
  },
  9: {
    unit: 9,
    teks: 'TEKS P.6D, P.6B, IPC.6A, IPC.5D, IPC.6B',
    en: {
      title: 'Unit 9: Electric Circuits, Ohm’s Law, Power & Electromagnetism',
      subtitle: 'Series, Parallel & Combination Circuits, Electrical Power, Magnets, Electromagnetic Induction & Fundamental Forces',
      sections: [
        {
          heading: '1. Current, Ohm’s Law ($V = IR$) & Electrical Power ($P = IV$)',
          bullets: [
            '<strong>Current ($I = \\frac{Q}{t}$, in Amperes, $\\text{A}$):</strong> Flows only in a complete, closed loop. Conventional current flows from $+$ to $-$ outside the battery.',
            '<strong>Ohm’s Law ($V = IR$):</strong> For constant voltage, current is inversely proportional to resistance ($R$, in $\\Omega$). Lower resistance = better conductor.',
            '<strong>Power & Circuit Safety:</strong> $P = IV = I^2 R = \\frac{V^2}{R}$ (in Watts). Fuses and circuit breakers open the circuit automatically if current exceeds a safe limit.'
          ]
        },
        {
          heading: '2. Series vs. Parallel vs. Combination Circuits',
          bullets: [
            '<strong>Series Circuits (1 Path):</strong> Same current everywhere ($I_T = I_1 = I_2$); voltages add ($V_T = V_1 + V_2$); resistances add ($R_{\\text{eq}} = R_1 + R_2 + \\dots$). If one bulb burns out, all go out.',
            '<strong>Parallel Circuits (Multiple Branches):</strong> Same voltage across every branch ($V_T = V_1 = V_2$); branch currents add ($I_T = I_1 + I_2$); $\\frac{1}{R_{\\text{eq}}} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\dots$ (for $N$ identical resistors, $R_{\\text{eq}} = R/N$). Devices operate independently.'
          ]
        },
        {
          heading: '3. Magnetism, Induction & Four Fundamental Forces',
          bullets: [
            '<strong>Magnets & Induction:</strong> Like magnetic poles repel ($N\\text{–}N, S\\text{–}S$); opposite poles attract. Moving a magnet through a coil changes magnetic flux and induces current without a battery (<strong>generators</strong> convert mechanical $\\to$ electrical; <strong>motors</strong> electrical $\\to$ mechanical; <strong>transformers</strong> step AC voltage via $\\frac{V_s}{V_p} = \\frac{N_s}{N_p}$).',
            '<strong>Four Fundamental Forces (Strongest $\\to$ Weakest):</strong> <strong>Strong nuclear</strong> (binds nucleus) $>$ <strong>Electromagnetic</strong> (infinite range, holds atoms/molecules) $>$ <strong>Weak nuclear</strong> (radioactive decay/fission) $>$ <strong>Gravity</strong> (infinite range, weakest).'
          ]
        }
      ],
      solvedExamples: [
        {
          problem: '<strong>Solved Problem 1 (Combination Circuit):</strong> Two $4.0\\ \\Omega$ resistors in parallel are connected in series with two $3.0\\ \\Omega$ resistors across a $60\\text{ V}$ battery. Find $R_{\\text{eq}}$ and total current.',
          solution: 'Parallel section: $R_p = \\frac{4.0\\ \\Omega}{2} = 2.0\\ \\Omega$. Series section: $R_s = 3.0 + 3.0 = 6.0\\ \\Omega$. Total $R_{\\text{eq}} = 2.0 + 6.0 = 8.0\\ \\Omega$, so $I = \\frac{60\\text{ V}}{8.0\\ \\Omega} = 7.5\\text{ A}$.'
        },
        {
          problem: '<strong>Solved Problem 2 (Parallel Power & Current):</strong> A $15\\text{ V}$ battery is wired in parallel to a $4.0\\ \\Omega$ and an $8.0\\ \\Omega$ resistor. Find total current.',
          solution: '$I_{\\text{total}} = I_4 + I_8 = \\frac{15}{4.0} + \\frac{15}{8.0} = 3.75\\text{ A} + 1.875\\text{ A} = 5.63\\text{ A}$.'
        }
      ],
      practiceProblems: [
        { q: 'If $6,300\\text{ C}$ of charge passes through a wire in $17\\text{ minutes}$, what is the current?', ans: '$6.18\\text{ A}$ ($6,300\\text{ C} \\div 1,020\\text{ s}$)' },
        { q: 'Find the equivalent resistance of $4\\ \\Omega$, $6\\ \\Omega$, and $12\\ \\Omega$ resistors wired in parallel.', ans: '$2.0\\ \\Omega$' },
        { q: 'A transformer has $100$ primary turns and $400$ secondary turns with a $120\\text{ V}$ input. Find the secondary voltage.', ans: '$480\\text{ V}$' }
      ],
      equations: [
        { name: 'Current, Ohm’s Law & Power', formula: 'I = Q / t   |   V = I R   |   P = I V = I² R = V² / R', vars: 'I in Amperes (A), V in Volts (V), R in Ohms (Ω), P in Watts (W)' },
        { name: 'Series Circuit Rules', formula: 'R_eq = R₁ + R₂ + ...  |  I_T = I₁ = I₂  |  V_T = V₁ + V₂', vars: 'Single current path' },
        { name: 'Parallel Circuit Rules', formula: '1/R_eq = 1/R₁ + 1/R₂ + ...  |  V_T = V₁ = V₂  |  I_T = I₁ + I₂', vars: 'For N identical resistors: R_eq = R / N' },
        { name: 'Transformer Voltage Ratio', formula: 'V_s / V_p = N_s / N_p', vars: 'N_p = primary turns, N_s = secondary turns' }
      ]
    },
    es: {
      title: 'Unidad 9: Circuitos Eléctricos, Ley de Ohm, Potencia y Electromagnetismo',
      subtitle: 'Circuitos en Serie, Paralelo y Mixtos, Potencia Eléctrica, Inducción y Fuerzas Fundamentales',
      sections: [
        {
          heading: '1. Ley de Ohm, Circuitos y Electromagnetismo',
          bullets: [
            '<strong>Corriente y Ley de Ohm:</strong> $I = \\frac{Q}{t}$, $V = IR$, $P = IV = I^2R = \\frac{V^2}{R}$.',
            '<strong>Serie vs. Paralelo:</strong> En serie $R_{\\text{eq}} = R_1 + R_2$ y la corriente es igual; en paralelo $\\frac{1}{R_{\\text{eq}}} = \\frac{1}{R_1} + \\frac{1}{R_2}$ y el voltaje es igual en cada rama.',
            '<strong>Inducción y Fuerzas Fundamentales:</strong> Un campo magnético cambiante induce corriente sin batería. Fuerzas de mayor a menor: Nuclear fuerte $>$ Electromagnética $>$ Nuclear débil $>$ Gravedad.'
          ]
        }
      ],
      solvedExamples: [
        {
          problem: '<strong>Problema Resuelto 1:</strong> Dos resistencias de $4.0\\ \\Omega$ en paralelo están en serie con dos de $3.0\\ \\Omega$ y una batería de $60\\text{ V}$. Halla $I$.',
          solution: '$R_p = 4.0/2 = 2.0\\ \\Omega$; $R_s = 3.0 + 3.0 = 6.0\\ \\Omega$; $R_{\\text{eq}} = 8.0\\ \\Omega \\Rightarrow I = \\frac{60}{8.0} = 7.5\\text{ A}$.'
        },
        {
          problem: '<strong>Problema Resuelto 2:</strong> Una batería de $15\\text{ V}$ alimenta en paralelo resistencias de $4.0\\ \\Omega$ y $8.0\\ \\Omega$. Halla $I_{\\text{total}}$.',
          solution: '$I_{\\text{total}} = \\frac{15}{4.0} + \\frac{15}{8.0} = 3.75 + 1.875 = 5.63\\text{ A}$.'
        }
      ],
      practiceProblems: [
        { q: 'Si pasan $6,300\\text{ C}$ en $17\\text{ minutos}$, ¿cuál es la corriente?', ans: '$6.18\\text{ A}$' },
        { q: 'Calcula $R_{\\text{eq}}$ de $4\\ \\Omega$, $6\\ \\Omega$ y $12\\ \\Omega$ en paralelo.', ans: '$2.0\\ \\Omega$' },
        { q: 'Un transformador tiene $100$ espiras primarias y $400$ secundarias con entrada de $120\\text{ V}$. Halla $V_s$.', ans: '$480\\text{ V}$' }
      ],
      equations: [
        { name: 'Ley de Ohm y Potencia', formula: 'I = Q/t  |  V = I R  |  P = I V = I² R = V²/R', vars: 'I en A, V en V, R en Ω, P en W' },
        { name: 'Serie, Paralelo y Transformador', formula: 'Serie: R_eq = ΣR  |  Paralelo: 1/R_eq = Σ(1/R)  |  V_s/V_p = N_s/N_p', vars: 'En paralelo R_eq es menor que la menor resistencia' }
      ]
    }
  },
  10: {
    unit: 10,
    teks: 'TEKS P.8A, P.8B, P.8C, P.8D, P.9B, 6.8C, 8.8A, IPC.6F',
    en: {
      title: 'Unit 10: Oscillatory Motion, Mechanical Waves & Wave Behaviors',
      subtitle: 'Pendulums, Mass–Spring Oscillators, Wave Speed, Interference, Diffraction, Resonance, Doppler Effect & Polarization',
      sections: [
        {
          heading: '1. Simple Harmonic Oscillators: Pendulums & Springs',
          bullets: [
            '<strong>Simple Pendulum ($T = 2\\pi\\sqrt{\\frac{L}{g}}$):</strong> Period depends ONLY on length $L$ and gravity $g$—independent of bob mass or small swing amplitude. Quadrupling length ($4L$) doubles the period ($2T$).',
            '<strong>Mass–Spring Oscillator ($T = 2\\pi\\sqrt{\\frac{m}{k}}$):</strong> Period depends ONLY on mass $m$ and spring constant $k$.'
          ]
        },
        {
          heading: '2. Wave Types, Anatomy & Speed ($v = f\\lambda$)',
          bullets: [
            '<strong>Transverse vs. Longitudinal:</strong> Transverse waves vibrate <em>perpendicular</em> ($90^{\\circ}$) to wave travel (light, strings, water ripples; crests & troughs). Longitudinal waves vibrate <em>parallel</em> to wave travel (sound; compressions & rarefactions).',
            '<strong>Wave Speed ($v = f\\lambda$ & $T = 1/f$):</strong> Speed is determined by the <em>medium</em> (sound travels fastest in solids, slowest in gases). Amplitude measures wave energy ($E \\propto A^2$).'
          ]
        },
        {
          heading: '3. Seven Key Wave Behaviors & Applications',
          bullets: [
            '<strong>Reflection ($\\theta_i = \\theta_r$) & Refraction:</strong> Echoes and echolocation use reflection; waves bending when changing speed in a new medium (or warm/cool air) is refraction.',
            '<strong>Diffraction & Interference:</strong> Diffraction is bending around corners/openings (short wavelengths diffract least). Constructive interference adds amplitudes ($A_1 + A_2$); destructive subtracts ($|A_1 - A_2|$, used in noise-canceling headphones and standing wave nodes).',
            '<strong>Resonance, Doppler Effect & Polarization:</strong> Resonance occurs when driving frequency matches natural frequency (Tacoma Narrows Bridge). Doppler shift raises pitch/frequency when approaching and lowers it when receding (astronomical redshift). Polarizers filter transverse light along one axis.'
          ]
        }
      ],
      solvedExamples: [
        {
          problem: '<strong>Solved Problem 1 (Foucault Pendulum Length):</strong> The Foucault pendulum at Texas A&M has a period of $10.23\\text{ s}$ ($g = 9.8\\text{ m/s}^2$). Calculate its length $L$.',
          solution: 'From $T = 2\\pi\\sqrt{L/g}$, $L = \\frac{g T^2}{4\\pi^2} = \\frac{(9.8)(10.23^2)}{4\\pi^2} = \\frac{1025.6}{39.478} = 26.0\\text{ m}$.'
        },
        {
          problem: '<strong>Solved Problem 2 (Wave Speed & Superposition):</strong> A standing wave on a $24\\text{ m}$ rope forms $4$ loops ($2\\lambda = 24\\text{ m}$) and oscillates $75\\text{ times}$ per minute. Find wave speed.',
          solution: 'Wavelength $\\lambda = \\frac{24\\text{ m}}{2} = 12\\text{ m}$; frequency $f = \\frac{75}{60\\text{ s}} = 1.25\\text{ Hz}$. Wave speed $v = f\\lambda = (1.25)(12) = 15\\text{ m/s}$.'
        }
      ],
      practiceProblems: [
        { q: 'A $0.10\\text{ kg}$ ball hangs from an elastic band with $k = 10\\text{ N/m}$. Find its oscillation period.', ans: '$0.628\\text{ s}$' },
        { q: 'A sound wave travels at $346\\text{ m/s}$ with a wavelength of $69.0\\text{ m}$. Calculate its frequency.', ans: '$5.01\\text{ Hz}$' },
        { q: 'Two waves with amplitudes $1.7\\text{ cm}$ and $0.5\\text{ cm}$ interfere. Find the maximum and minimum resultant amplitudes.', ans: 'Max: $2.2\\text{ cm}$, Min: $1.2\\text{ cm}$' }
      ],
      equations: [
        { name: 'Pendulum & Mass–Spring Periods', formula: 'T_pend = 2π √(L / g)   |   T_spring = 2π √(m / k)', vars: 'L = string length (m), m = mass (kg), k = spring constant (N/m)' },
        { name: 'Period, Frequency & Wave Speed', formula: 'T = 1 / f   |   f = 1 / T   |   v = f λ = λ / T', vars: 'f in Hz (cycles/s), λ in meters (m), v in m/s' },
        { name: 'Standing Wave Harmonics', formula: 'λ = 2 L / n   (where n = number of antinodal loops)', vars: 'Each antinodal loop equals ½ λ' },
        { name: 'Superposition (Interference)', formula: 'A_max = A₁ + A₂   |   A_min = |A₁ − A₂|', vars: 'Constructive (in phase) vs. destructive (180° out of phase)' }
      ]
    },
    es: {
      title: 'Unidad 10: Movimiento Oscilatorio, Ondas Mecánicas y Comportamiento Ondulatorio',
      subtitle: 'Péndulos, Resortes, Rapidez de Onda, Interferencia, Difracción, Resonancia, Efecto Doppler y Polarización',
      sections: [
        {
          heading: '1. Osciladores, Rapidez de Onda y Fenómenos Ondulatorios',
          bullets: [
            '<strong>Péndulo y Resorte:</strong> $T_{\\text{péndulo}} = 2\\pi\\sqrt{L/g}$ (no depende de la masa); $T_{\\text{resorte}} = 2\\pi\\sqrt{m/k}$.',
            '<strong>Ondas ($v = f\\lambda$, $T = 1/f$):</strong> Transversales vibran perpendicularmente (luz, cuerdas); longitudinales vibran paralelamente (sonido).',
            '<strong>Comportamientos:</strong> Reflexión ($\\theta_i = \\theta_r$), Refracción (cambio de rapidez al cambiar de medio), Difracción (rodear bordes), Interferencia constructiva/destructiva, Resonancia, Efecto Doppler (mayor frecuencia al acercarse) y Polarización.'
          ]
        }
      ],
      solvedExamples: [
        {
          problem: '<strong>Problema Resuelto 1:</strong> El péndulo de Foucault tiene período $T = 10.23\\text{ s}$ ($g = 9.8\\text{ m/s}^2$). Halla su longitud $L$.',
          solution: '$L = \\frac{g T^2}{4\\pi^2} = \\frac{(9.8)(10.23^2)}{4\\pi^2} = 26.0\\text{ m}$.'
        },
        {
          problem: '<strong>Problema Resuelto 2:</strong> Una onda estacionaria en una cuerda de $24\\text{ m}$ forma $4$ bucles ($\\lambda = 12\\text{ m}$) a $75\\text{ ciclos/min}$ ($1.25\\text{ Hz}$). Halla $v$.',
          solution: '$v = f\\lambda = (1.25\\text{ Hz})(12\\text{ m}) = 15\\text{ m/s}$.'
        }
      ],
      practiceProblems: [
        { q: 'Una bola de $0.10\\text{ kg}$ cuelga de un elástico con $k = 10\\text{ N/m}$. Halla su período.', ans: '$0.628\\text{ s}$' },
        { q: 'Una onda sonora viaja a $346\\text{ m/s}$ con $\\lambda = 69.0\\text{ m}$. Calcula su frecuencia.', ans: '$5.01\\text{ Hz}$' },
        { q: 'Dos ondas de amplitudes $1.7\\text{ cm}$ y $0.5\\text{ cm}$ interfieren. Halla las amplitudes máxima y mínima.', ans: 'Máx: $2.2\\text{ cm}$, Mín: $1.2\\text{ cm}$' }
      ],
      equations: [
        { name: 'Osciladores y Ondas', formula: 'T_p = 2π√(L/g)  |  T_s = 2π√(m/k)  |  v = f λ  |  T = 1/f', vars: 'v en m/s, f en Hz, λ en m' }
      ]
    }
  },
  11: {
    unit: 11,
    teks: 'TEKS P.8B, P.8E, P.8G, IPC.6E',
    en: {
      title: 'Unit 11: Electromagnetic Spectrum, Reflection, Refraction & Lenses',
      subtitle: 'EM Spectrum Order, Speed of Light, Law of Reflection, Plane Mirrors, Index of Refraction, Snell’s Law & Thin Lenses',
      sections: [
        {
          heading: '1. Electromagnetic Spectrum & Photon Energy ($c = f\\lambda$, $E = hf$)',
          bullets: [
            '<strong>Universal Vacuum Speed ($c = 3.0 \\times 10^8\\text{ m/s}$):</strong> All EM waves travel at $c$ in a vacuum. From <strong>lowest energy/frequency (longest $\\lambda$)</strong> to <strong>highest energy/frequency (shortest $\\lambda$)</strong>: <strong>Radio $\\to$ Microwaves $\\to$ Infrared $\\to$ Visible (ROYGBIV) $\\to$ Ultraviolet $\\to$ X-rays $\\to$ Gamma rays</strong>.',
            '<strong>Applications:</strong> Radio/Microwaves (GPS, Wi-Fi, radar); Infrared (thermal imaging, heat lamps); UV (sterilization, sunburn); X-rays (bone/CT imaging); Gamma rays (cancer radiation therapy).'
          ]
        },
        {
          heading: '2. Reflection ($\\theta_i = \\theta_r$) & Plane Mirrors',
          bullets: [
            '<strong>Angles Measured from the Normal:</strong> Always measure $\\theta_i$ and $\\theta_r$ from the perpendicular <strong>normal</strong> ($\\theta_i = 90^{\\circ} - \\theta_{\\text{surface}}$).',
            '<strong>Plane Mirror Images:</strong> Always <strong>virtual, upright, and same size</strong> ($d_i = d_o$). Total person-to-image distance is $2 d_o$.'
          ]
        },
        {
          heading: '3. Refraction ($n = c/v$), Snell’s Law & Converging/Diverging Lenses',
          bullets: [
            '<strong>Refraction Direction:</strong> Entering a higher-index medium ($n_2 > n_1$, e.g., air $\\to$ water/diamond) slows light down and bends it <strong>toward the normal</strong>; frequency stays constant. Total internal reflection occurs when $n_1 > n_2$ and $\\theta_i > \\theta_c$ (fiber optics).',
            '<strong>Thin-Lens Equation ($\\frac{1}{f} = \\frac{1}{d_o} + \\frac{1}{d_i}$, $m = -\\frac{d_i}{d_o}$):</strong> Convex (converging) lenses form real, inverted images when $d_o > f$ (enlarged between $f$ and $2f$; reduced beyond $2f$), and upright, enlarged virtual images when $d_o < f$. Concave (diverging) lenses always form upright, reduced virtual images.'
          ]
        }
      ],
      solvedExamples: [
        {
          problem: '<strong>Solved Problem 1 (Two-Mirror Reflection):</strong> Mirrors $K$ and $L$ meet at an $80^{\\circ}$ angle. A ray hits Mirror $K$ at $40^{\\circ}$ to $K$’s surface and bounces to Mirror $L$. Find the angle of reflection off Mirror $L$.',
          solution: 'In the triangle formed by the mirrors ($80^{\\circ}$) and the ray leaving $K$ at $40^{\\circ}$ to $K$, the ray hits $L$ at $180^{\\circ} - 80^{\\circ} - 40^{\\circ} = 60^{\\circ}$ to $L$’s surface. Measured from $L$’s normal, $\\theta_r = 90^{\\circ} - 60^{\\circ} = 30^{\\circ}$.'
        },
        {
          problem: '<strong>Solved Problem 2 (Thin-Lens Equation):</strong> An object is placed $25\\text{ cm}$ in front of a convex lens with focal length $f = 15\\text{ cm}$. Find image distance $d_i$ and magnification $m$.',
          solution: '$\\frac{1}{d_i} = \\frac{1}{15} - \\frac{1}{25} = \\frac{5 - 3}{75} = \\frac{2}{75} \\Rightarrow d_i = 37.5\\text{ cm}$. Magnification $m = -\\frac{37.5}{25} = -1.5$ (real, inverted, $1.5\\times$ larger).'
        }
      ],
      practiceProblems: [
        { q: 'An FM station broadcasts at $98.6\\text{ MHz}$ ($9.86 \\times 10^7\\text{ Hz}$). Find the wavelength of its radio waves.', ans: '$3.04\\text{ m}$' },
        { q: 'Light travels through cubic zirconia ($n = 2.15$). What is the speed of light inside this crystal?', ans: '$1.40 \\times 10^8\\text{ m/s}$' },
        { q: 'An object $15\\text{ cm}$ from a converging lens forms a real image $30\\text{ cm}$ away. Find the focal length $f$.', ans: '$10\\text{ cm}$' }
      ],
      equations: [
        { name: 'Speed of Light & EM Waves', formula: 'c = f λ = 3.0 × 10⁸ m/s', vars: 'Radio < Microwave < IR < Visible < UV < X-ray < Gamma' },
        { name: 'Law of Reflection & Plane Mirror', formula: 'θ_i = θ_r = 90° − θ_surface   |   d_i = d_o', vars: 'Angles measured from perpendicular normal line' },
        { name: 'Index of Refraction & Snell’s Law', formula: 'n = c / v   |   n₁ sin(θ₁) = n₂ sin(θ₂)', vars: 'n₁ > n₂ bends away from normal; n₂ > n₁ bends toward normal' },
        { name: 'Thin-Lens & Magnification Equations', formula: '1 / f = 1 / d_o + 1 / d_i   |   m = −d_i / d_o = h_i / h_o', vars: 'f > 0 converging, f < 0 diverging; d_i > 0 real, d_i < 0 virtual' }
      ]
    },
    es: {
      title: 'Unidad 11: Espectro Electromagnético, Reflexión, Refracción y Lentes',
      subtitle: 'Orden del Espectro EM, Ley de Reflexión, Espejos Planos, Índice de Refracción, Ley de Snell y Lentes Delgadas',
      sections: [
        {
          heading: '1. Espectro Electromagnético, Reflexión, Refracción y Lentes',
          bullets: [
            '<strong>Espectro EM ($c = f\\lambda = 3.0 \\times 10^8\\text{ m/s}$):</strong> De menor a mayor frecuencia/energía: Radio $\\to$ Microondas $\\to$ Infrarrojo $\\to$ Visible $\\to$ Ultravioleta $\\to$ Rayos X $\\to$ Rayos Gamma.',
            '<strong>Reflexión y Refracción:</strong> $\\theta_i = \\theta_r$ respecto a la normal. Al pasar a un medio con mayor $n$ ($n = c/v$), la luz frena y se acerca a la normal sin cambiar su frecuencia.',
            '<strong>Lentes Delgadas ($\\frac{1}{f} = \\frac{1}{d_o} + \\frac{1}{d_i}$):</strong> Lentes convergentes ($f > 0$) forman imágenes reales invertidas si $d_o > f$ y virtuales derechas si $d_o < f$.'
          ]
        }
      ],
      solvedExamples: [
        {
          problem: '<strong>Problema Resuelto 1:</strong> Un rayo incide a $23^{\\circ}$ respecto a la superficie de un espejo plano. Halla el ángulo de reflexión.',
          solution: '$\\theta_i = 90^{\\circ} - 23^{\\circ} = 67^{\\circ} \\Rightarrow \\theta_r = 67^{\\circ}$ respecto a la normal.'
        },
        {
          problem: '<strong>Problema Resuelto 2:</strong> Un objeto está a $25\\text{ cm}$ de una lente convergente con $f = 15\\text{ cm}$. Halla $d_i$.',
          solution: '$\\frac{1}{d_i} = \\frac{1}{15} - \\frac{1}{25} = \\frac{2}{75} \\Rightarrow d_i = 37.5\\text{ cm}$.'
        }
      ],
      practiceProblems: [
        { q: 'Una estación FM transmite a $98.6\\text{ MHz}$. Halla la longitud de onda.', ans: '$3.04\\text{ m}$' },
        { q: 'La luz viaja en circonia cúbica ($n = 2.15$). Calcula su rapidez en el cristal.', ans: '$1.40 \\times 10^8\\text{ m/s}$' },
        { q: 'Un objeto a $15\\text{ cm}$ de una lente convergente forma imagen real a $30\\text{ cm}$. Halla $f$.', ans: '$10\\text{ cm}$' }
      ],
      equations: [
        { name: 'Luz, Refracción y Lentes', formula: 'c = fλ  |  n = c/v  |  n₁ sinθ₁ = n₂ sinθ₂  |  1/f = 1/d_o + 1/d_i', vars: 'm = −d_i / d_o' }
      ]
    }
  },
  12: {
    unit: 12,
    teks: 'TEKS P.8F, P.9A, P.9C, P.9D, IPC.7D–E, C.6C, C.6E',
    en: {
      title: 'Unit 12: Quantum Physics, Photoelectric Effect, Spectra & Quantum Tech',
      subtitle: 'Photon Energy, Photoelectric Effect, Atomic Spectra, Wave–Particle Duality, Uncertainty Principle & Quantum Computing',
      sections: [
        {
          heading: '1. Photon Energy ($E = hf = hc/\\lambda$) & The Photoelectric Effect',
          bullets: [
            '<strong>Quantized Photons:</strong> Light consists of discrete packets (photons) with energy $E = hf = \\frac{hc}{\lambda}$ ($h = 6.626 \\times 10^{-34}\\text{ J}\\cdot\\text{s} = 4.14 \\times 10^{-15}\\text{ eV}\\cdot\\text{s}$; $hc \\approx 1240\\text{ eV}\\cdot\\text{nm}$).',
            '<strong>Photoelectric Effect ($KE_{\\max} = hf - \\phi$):</strong> One photon interacts 1-to-1 with one electron. Emission occurs ONLY if $hf \\ge \\phi$ (work function). Increasing light <em>intensity</em> (brightness) ejects <em>more electrons</em>, while increasing <em>frequency</em> increases each electron’s <em>maximum kinetic energy</em>. Used in solar panels and digital camera sensors.'
          ]
        },
        {
          heading: '2. Atomic Emission/Absorption Spectra & Energy Transitions',
          bullets: [
            '<strong>Spectral Fingerprints:</strong> Every element has unique quantized energy levels, producing distinct bright emission lines (electrons dropping $E_{\\text{high}} \\to E_{\\text{low}}$) and dark absorption lines at the exact same wavelengths (used to identify star compositions). Hydrogen has the simplest spectrum ($1$ electron).',
            '<strong>Allowed Transitions & Ionization:</strong> Bound electrons absorb only photons whose energy matches an exact gap $\\Delta E = E_f - E_i$, or any photon exceeding the ionization threshold ($KE = E_{\\text{photon}} - E_{\\text{ion}}$).'
          ]
        },
        {
          heading: '3. Wave–Particle Duality, Uncertainty Principle & Quantum Computing',
          bullets: [
            '<strong>Wave–Particle Duality:</strong> Young’s double-slit experiment proves light’s wave nature; the photoelectric effect proves its particle nature. Electrons also have de Broglie matter wavelengths ($\\lambda = \\frac{h}{mv}$, used in electron microscopes; stable orbits satisfy $2\\pi r = n\\lambda$).',
            '<strong>Heisenberg Uncertainty & Quantum Computing:</strong> Position and momentum cannot both be known with arbitrary precision simultaneously ($\\Delta x \\Delta p \\ge \\hbar/2$). Quantum computers use <strong>qubits</strong> in <strong>superposition</strong> and <strong>entanglement</strong> to solve complex problems rapidly and enable quantum key distribution.'
          ]
        }
      ],
      solvedExamples: [
        {
          problem: '<strong>Solved Problem 1 (Photoelectric Effect):</strong> Light of wavelength $400\\text{ nm}$ strikes Calcium ($\\phi = 2.9\\text{ eV}$). Find the photon energy and maximum kinetic energy of emitted electrons ($hc = 1240\\text{ eV}\\cdot\\text{nm}$).',
          solution: '$E_{\\text{photon}} = \\frac{1240\\text{ eV}\\cdot\\text{nm}}{400\\text{ nm}} = 3.10\\text{ eV}$. Since $3.10\\text{ eV} > 2.90\\text{ eV}$, electrons are ejected with $KE_{\\max} = 3.10 - 2.90 = 0.20\\text{ eV}$.'
        },
        {
          problem: '<strong>Solved Problem 2 (Atomic Transition & Ionization):</strong> An atom has levels $n=1\\,(0\\text{ eV})$, $n=2\\,(2.9\\text{ eV})$, $n=3\\,(4.5\\text{ eV})$, and ionization at $6.0\\text{ eV}$. What happens if an electron in $n=2$ absorbs a $3.5\\text{ eV}$ photon?',
          solution: 'Total energy becomes $2.9\\text{ eV} + 3.5\\text{ eV} = 6.4\\text{ eV} > 6.0\\text{ eV}$, so the electron ionizes (escapes the atom) with $6.4 - 6.0 = 0.4\\text{ eV}$ of kinetic energy.'
        }
      ],
      practiceProblems: [
        { q: 'Calculate the wavelength (in nm) of a photon carrying $2.5\\text{ eV}$ of energy ($hc = 1240\\text{ eV}\\cdot\\text{nm}$).', ans: '$496\\text{ nm}$' },
        { q: 'Electrons are ejected from Aluminum ($\\phi = 4.1\\text{ eV}$) with $KE_{\\max} = 2.0\\text{ eV}$. Find the incoming photon’s energy and wavelength.', ans: '$E = 6.1\\text{ eV}$, $\\lambda = 203\\text{ nm}$' },
        { q: 'An electron ($m = 9.11 \\times 10^{-31}\\text{ kg}$) moves at $2.0 \\times 10^6\\text{ m/s}$. Find its de Broglie wavelength ($h = 6.63 \\times 10^{-34}\\text{ J}\\cdot\\text{s}$).', ans: '$0.364\\text{ nm}$ ($3.64 \\times 10^{-10}\\text{ m}$)' }
      ],
      equations: [
        { name: 'Planck’s Photon Energy', formula: 'E = h f = h c / λ', vars: 'h = 6.626 × 10⁻³⁴ J·s = 4.14 × 10⁻¹⁵ eV·s; hc ≈ 1240 eV·nm' },
        { name: 'Einstein’s Photoelectric Equation', formula: 'KE_max = h f − φ = E_photon − φ', vars: 'φ = work function (eV); threshold frequency f₀ = φ / h' },
        { name: 'Atomic Spectral Transitions', formula: 'ΔE = |E_f − E_i| = h f = h c / λ', vars: 'Emission: high → low; Absorption: low → high' },
        { name: 'De Broglie Matter Wavelength', formula: 'λ = h / (m v) = h / p   |   2π r = n λ', vars: 'Links particle momentum mv to matter wavelength λ' }
      ]
    },
    es: {
      title: 'Unidad 12: Física Cuántica, Efecto Fotoeléctrico, Espectros y Tecnología Cuántica',
      subtitle: 'Energía del Fotón, Efecto Fotoeléctrico, Espectros Atómicos, Dualidad Onda–Partícula y Computación Cuántica',
      sections: [
        {
          heading: '1. Fotones, Efecto Fotoeléctrico, Espectros y Mecánica Cuántica',
          bullets: [
            '<strong>Energía del Fotón ($E = hf = hc/\\lambda$):</strong> $h = 6.626 \\times 10^{-34}\\text{ J}\\cdot\\text{s} = 4.14 \\times 10^{-15}\\text{ eV}\\cdot\\text{s}$; $hc \\approx 1240\\text{ eV}\\cdot\\text{nm}$.',
            '<strong>Efecto Fotoeléctrico ($KE_{\\max} = hf - \\phi$):</strong> Requiere $hf \\ge \\phi$. Aumentar el brillo emite <em>más electrones</em>; aumentar la frecuencia aumenta su <em>energía cinética</em>.',
            '<strong>Espectros y Dualidad:</strong> Cada elemento tiene líneas espectrales únicas ($\\Delta E = |E_f - E_i|$). La longitud de onda de de Broglie es $\\lambda = \\frac{h}{mv}$. El Principio de Incertidumbre impide medir posición y momento exactos a la vez.'
          ]
        }
      ],
      solvedExamples: [
        {
          problem: '<strong>Problema Resuelto 1:</strong> Luz de $400\\text{ nm}$ incide sobre Calcio ($\\phi = 2.9\\text{ eV}$). Halla $E_{\\text{fotón}}$ y $KE_{\\max}$.',
          solution: '$E = \\frac{1240}{400} = 3.10\\text{ eV} \\Rightarrow KE_{\\max} = 3.10 - 2.90 = 0.20\\text{ eV}$.'
        },
        {
          problem: '<strong>Problema Resuelto 2:</strong> Un electrón en $n=2$ ($2.9\\text{ eV}$) absorbe un fotón de $3.5\\text{ eV}$ (ionización en $6.0\\text{ eV}$). ¿Qué ocurre?',
          solution: '$2.9 + 3.5 = 6.4\\text{ eV} > 6.0\\text{ eV}$: el electrón escapa (se ioniza) con $0.4\\text{ eV}$ de energía cinética.'
        }
      ],
      practiceProblems: [
        { q: 'Calcula la longitud de onda (en nm) de un fotón de $2.5\\text{ eV}$ ($hc = 1240\\text{ eV}\\cdot\\text{nm}$).', ans: '$496\\text{ nm}$' },
        { q: 'Se emiten electrones de Aluminio ($\\phi = 4.1\\text{ eV}$) con $KE_{\\max} = 2.0\\text{ eV}$. Halla $E$ y $\\lambda$ del fotón.', ans: '$E = 6.1\\text{ eV}$, $\\lambda = 203\\text{ nm}$' },
        { q: 'Un electrón ($m = 9.11 \\times 10^{-31}\\text{ kg}$) viaja a $2.0 \\times 10^6\\text{ m/s}$. Halla su longitud de onda de de Broglie.', ans: '$0.364\\text{ nm}$' }
      ],
      equations: [
        { name: 'Fotones y Efecto Fotoeléctrico', formula: 'E = h f = h c / λ   |   KE_max = h f − φ', vars: 'hc ≈ 1240 eV·nm; h = 6.626 × 10⁻³⁴ J·s' },
        { name: 'Transiciones y De Broglie', formula: 'ΔE = |E_f − E_i|   |   λ = h / (m v)', vars: 'Dualidad onda–partícula' }
      ]
    }
  }
};
