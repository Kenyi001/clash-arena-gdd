// Base de datos del GDD - Realms of Ruin: 1v1 Clash (Versión de Alta Fidelidad Gráfica y Técnica)
const DEFAULT_GDD_DATABASE = [
  {
    id: "vision_general",
    title: "1. Visión General y Concepto",
    category: "concept",
    summary: "La visión: la diversión táctica de un RTS clásico (Warcraft 3) con los controles táctiles de Clash of Clans — base pre-construida, ejércitos autónomos liderados por un héroe y la Bandera de Comando como único control.",
    content: `
      <h2>1.1 Resumen del Proyecto</h2>
      <p><strong>Realms of Ruin: 1v1 Clash</strong> es un juego de estrategia en tiempo real para móviles nacido de una idea concreta: recuperar la diversión táctica y competitiva de los RTS clásicos como <strong>Warcraft 3</strong>, eliminando lo único que los hace imposibles en móvil — sus controles. En duelos 1v1 síncronos de 3 minutos, cada jugador ataca la base del rival mientras sus propias defensas, pre-construidas antes de la batalla, contienen el asalto de forma autónoma.</p>

      <div class="note-box" style="border-left-color: var(--color-concept);">
        <strong>Estética Visual:</strong> El juego se enmarca en la <em>Fantasía Oscura y Rúnica</em>. Los mapas están compuestos por ruinas góticas, cementerios olvidados, ríos de fuego azul y defensas que cada facción interpreta con sus propios rituales, reliquias y runas.
      </div>

      <h2>1.2 La Problemática y la Solución</h2>
      <p>Un RTS tradicional exige seleccionar unidades, dar órdenes constantes y microgestionar — inviable en una pantalla táctil. La solución de Realms of Ruin es adoptar el <strong>lenguaje táctil de Clash of Clans</strong> y repartir el control entre tres capas:</p>
      <ul>
        <li><strong>Tú decides QUÉ y CUÁNDO:</strong> eliges qué unidades desplegar, dónde soltarlas y en qué momento — con un simple tap. Cero micromanagement.</li>
        <li><strong>Las unidades deciden CÓMO:</strong> pathfinding por campos de flujo y auto-targeting determinista (ver capítulo 3). Una vez desplegadas, se dirigen y combaten solas.</li>
        <li><strong>La Bandera de Comando decide HACIA DÓNDE:</strong> el único control táctico en batalla. Plantas la bandera en un punto del mapa y tus unidades convergen hacia él — inspirada en el comandante Stukov y sus infestados del cooperativo de StarCraft 2. Reposicionarla es tu forma de dirigir la ofensiva sin tocar una sola unidad.</li>
      </ul>

      <h2>1.3 Pilares de Diseño</h2>
      <ul>
        <li><strong>Diversión Ante Todo:</strong> cada mecánica se valida contra una pregunta: ¿hace la partida más divertida? Si una capa de complejidad no aporta diversión táctica, se corta.</li>
        <li><strong>Fácil de Controlar, Profundo de Dominar:</strong> tap para desplegar y una bandera para dirigir; la profundidad emerge de qué despliegas, dónde y cuándo — no de la velocidad de tus dedos.</li>
        <li><strong>Base Pre-construida Estratégica:</strong> el plano defensivo (Torres Rúnicas, Murallas, Cañones Necróticos, Trampas) se diseña ANTES de la batalla. Durante el duelo no se construye: tu base ya está lista y se defiende sola.</li>
        <li><strong>El Héroe al Frente:</strong> tu primera y más importante decisión de despliegue. El héroe lidera el ejército con habilidades activas, y los <strong>Tótems consumibles</strong> — recursos que se gastan en batalla — permiten jugadas decisivas de un solo uso.</li>
        <li><strong>Duelos Rápidos de Alta Intensidad:</strong> 3 minutos, generación acelerada de recursos en el último minuto y muerte súbita basada en daño. Móvil primero: una partida cabe en cualquier pausa.</li>
      </ul>

      <h2>1.4 Público Objetivo</h2>
      <p>Dos audiencias que convergen: veteranos de <strong>Warcraft 3</strong> y los RTS clásicos que extrañan esa cultura competitiva pero juegan hoy en el móvil, y jugadores de <strong>Clash of Clans / Clash Royale</strong> que dominan el lenguaje táctil y buscan una ambientación más madura, oscura y gótica con mayor profundidad táctica.</p>
    `
  },
  {
    id: "bucle_principal",
    title: "2. Bucle de Juego Principal (Core Loop)",
    category: "gameplay",
    summary: "Construcción defensiva pre-partida, combate con mazo de cartas, héroe, Bandera de Comando y tótems, más ciclo de recompensas.",
    content: `
      <h2>2.1 El Ciclo del Comandante de las Sombras</h2>
      <p>El bucle de juego principal entrelaza la gestión de la base y la colección de cartas de combate:</p>
      
      <div class="diagram-container">
        <svg viewBox="0 0 500 120" width="100%" height="120">
          <defs>
            <linearGradient id="g-purple" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#a78bfa" />
              <stop offset="100%" stop-color="#6d28d9" />
            </linearGradient>
            <linearGradient id="g-cyan" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#22d3ee" />
              <stop offset="100%" stop-color="#0891b2" />
            </linearGradient>
            <linearGradient id="g-pink" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#f472b6" />
              <stop offset="100%" stop-color="#db2777" />
            </linearGradient>
          </defs>
          <rect x="35" y="35" width="90" height="50" rx="8" fill="url(#g-purple)" stroke="rgba(255,255,255,0.2)" stroke-width="1.5"/>
          <text x="80" y="65" fill="#fff" font-size="10" text-anchor="middle" font-family="'Outfit', sans-serif" font-weight="bold">1. DISEÑAR BASE</text>
          
          <path d="M 125 60 L 160 60" fill="none" stroke="#64748b" stroke-width="2"/>
          
          <rect x="175" y="35" width="100" height="50" rx="8" fill="url(#g-cyan)" stroke="rgba(255,255,255,0.2)" stroke-width="1.5"/>
          <text x="225" y="65" fill="#fff" font-size="10" text-anchor="middle" font-family="'Outfit', sans-serif" font-weight="bold">2. DUELO 1v1 (CARTAS)</text>
          
          <path d="M 275 60 L 310 60" fill="none" stroke="#64748b" stroke-width="2"/>
          
          <rect x="325" y="35" width="100" height="50" rx="8" fill="url(#g-pink)" stroke="rgba(255,255,255,0.2)" stroke-width="1.5"/>
          <text x="375" y="65" fill="#fff" font-size="9" text-anchor="middle" font-family="'Outfit', sans-serif" font-weight="bold">3. REUNIR RUNAS</text>

          <path d="M 425 60 L 450 60 A 10 10 0 0 1 460 70 L 460 100 A 10 10 0 0 1 450 110 L 50 110 A 10 10 0 0 1 40 100 L 40 70 A 10 10 0 0 1 50 60 L 75 60" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="4 4"/>
        </svg>
      </div>

      <h2>2.2 El Héroe y la Bandera de Comando</h2>
      <p>El héroe entra primero en la arena: siempre está disponible al inicio del duelo y no compite por espacio en el mazo inicial de cartas. Su presencia marca el eje de la ofensiva, una figura de mando que abre camino antes de que las legiones de ceniza respondan al llamado.</p>
      <p>La <strong>Bandera de Comando</strong> se planta tocando cualquier punto accesible del campo. Mientras su mandato rúnico permanece activo, anula temporalmente la prioridad natural de objetivo de las unidades propias: convergen hacia ese punto o refuerzan los ataques cercanos. Replantarla tiene un cooldown corto, de unos segundos, para que sea una decisión táctica puntual y no un control continuo tipo joystick, preservando el pilar de <em>cero micromanagement</em>.</p>
      <p>Los <strong>Tótems</strong> son reliquias consumibles elegidas antes del combate junto al plano de base. Cada comandante puede equipar un máximo de 1-2 por duelo; se activan una sola vez y su valor depende del timing exacto, no de improvisar nuevas herramientas durante la batalla.</p>

      <h2>2.3 Economía de Combate (Éter y Ceniza)</h2>
      <p>Dentro de cada duelo en la arena, la colocación de tropas está limitada por dos factores económicos:</p>
      
      <table class="stats-table">
        <tr>
          <td class="stat-label">Cenizas de Almas</td>
          <td class="stat-value">Recurso básico generado de forma pasiva por segundo durante el duelo. Se consume para invocar unidades de tu mazo de cartas (ej: Esqueletos, Caballeros de la Muerte).</td>
        </tr>
        <tr>
          <td class="stat-label">Cristales de Éter Oscuro</td>
          <td class="stat-value">Se extraen en zonas de conflicto del mapa. Permiten lanzar hechizos devastadores (ej: Lluvia de Fuego Azul).</td>
        </tr>
      </table>

      <div class="note-box" style="border-left-color: var(--color-concept);">
        <strong>Escalada de Recursos:</strong> La generación de recursos se duplica durante el último minuto de la partida y se triplica durante la muerte súbita, empujando el cierre del duelo hacia decisiones agresivas y visibles.
      </div>

      <h2>2.4 Colección y Mejoras</h2>
      <p>Los jugadores coleccionan cartas de tropas y hechizos, así como planos de defensas para su base. Al abrir cofres obtenidos en PvP, adquieren <strong>Runas de Sangre</strong> para subir el nivel de sus estructuras o tropas, incrementando el daño de sus cañones góticos y los puntos de vida de sus guerreros espectrales.</p>
      <p>La complejidad del mazo y del ejército disponible se desbloquea de forma progresiva mediante el <strong>Rango de Mando</strong>. Cada nuevo rango introduce más opciones tácticas sin saturar al jugador durante sus primeros duelos.</p>
    `
  },
  {
    id: "pvp_combate",
    title: "3. Sistema Multijugador (PvP)",
    category: "pvp_pve",
    summary: "Detalles del sistema de combate 1v1, zonas de invocación y reglas del asalto.",
    content: `
      <h2>3.1 Reglas del Enfrentamiento 1v1</h2>
      <p>Al iniciar la partida, el mapa se divide en dos campos simétricos. En tu mitad se renderiza tu base pre-diseñada. En la mitad superior se encuentra la base del oponente. Un río de energía espiritual separa ambos territorios, conectados únicamente por dos puentes rúnicos.</p>

      <div class="note-box" style="border-left-color: var(--color-pvp);">
        <strong>Mecánica de Despliegue:</strong> Solo puedes invocar tropas dentro de tu "Zona de Despliegue" autorizada (que inicialmente cubre tu mitad de mapa). A medida que destruyes torres defensivas enemigas, la zona de invocación se expande en el territorio enemigo, permitiéndote atacar más cerca del Ayuntamiento rival.
      </div>

      <div class="note-box" style="border-left-color: var(--color-pvp);">
        <strong>Sin Refugio Pasivo:</strong> El enfrentamiento es simultáneo y mutuo, no una procesión de turnos. Ambos comandantes atacan y defienden al mismo tiempo, bajo el mismo reloj maldito. Quedarte inmóvil, sin desplegar tropas, no detiene la ofensiva enemiga contra tu base: el rival sigue avanzando igual. La pasividad solo entrega tu Zona de Despliegue al estancamiento y renuncia a presionar al adversario. No existe turtlear para forzar un empate seguro; el tiempo y el enemigo corren contra ti, actúes o no.
      </div>

      <div class="note-box" style="border-left-color: var(--color-pvp);">
        <strong>Orientación y Cámara:</strong> El duelo se juega con el teléfono en horizontal, como una mesa maldita vista desde el filo propio. El mapa tiene forma de rombo/diamante, pero cada cliente renderiza la guerra desde abajo hacia arriba: tu base siempre arde en la parte inferior de la pantalla y la rival espera arriba. La vista está espejada por cliente; no hay cámara compartida donde un comandante vea el mundo al revés, sino una primera persona táctica al estilo Clash Royale.
      </div>

      <h2>3.2 IA de Unidades: Selección de Objetivos (Targeting)</h2>
      <p>El comportamiento y trayectoria de las tropas desplegadas está regido por un conjunto de reglas deterministas que los jugadores pueden manipular tácticamente:</p>
      <ul>
        <li><strong>Prioridad por Favoritos:</strong> Las unidades tienen un objetivo predefinido. Los <em>Caballeros de la Muerte</em> y <em>Nigromantes</em> buscan el objetivo enemigo más cercano (unidades o edificios). Sin embargo, ciertas tropas pesadas o de asedio priorizan <strong>únicamente edificios</strong>, ignorando por completo el fuego de las tropas defensoras hasta golpear las estructuras.</li>
        <li><strong>Umbral de Visión (Sight Range):</strong> Cada tropa posee un radio de detección rúnica. Si un enemigo entra en este radio, la tropa fijará su objetivo en él. Si el objetivo sale del radio o es destruido, la tropa reevaluará el mapa para seleccionar el siguiente objetivo más cercano.</li>
        <li><strong>Estrategias de "Pulling" (Tirón):</strong> Los jugadores avanzados aprovechan esta heurística de proximidad. Al desplegar tropas o cartas baratas como cebo en el centro del mapa, pueden "atraer" a una tropa atacante pesada enemiga fuera de su carril original, distrayéndola para que sea eliminada por las torres del Ayuntamiento.</li>
      </ul>

      <h2>3.3 Navegación y Evitación de Obstáculos (Pathfinding)</h2>
      <p>Para evitar un coste de procesamiento prohibitivo en dispositivos móviles al calcular rutas en tiempo real con docenas de tropas activas, Realms of Ruin utiliza un sistema híbrido optimizado:</p>
      <ul>
        <li><strong>Campos de Flujo de Carriles (Lane Flow Fields):</strong> El mapa cuenta con vectores de dirección precalculados invisibles instalados en las calles que conducen a los puentes y torres. Las unidades terrestres simplemente leen el vector debajo de sus pies y avanzan en esa dirección, lo que garantiza que sigan las rutas lógicas del mapa sin ejecutar algoritmos complejos como A* en cada tick.</li>
        <li><strong>Fuerzas de Dirección Locales (Steering Behaviors):</strong> Para evitar que las tropas atraviesen muros o se encallen entre ellas, se aplican fuerzas locales de <em>Separación</em> y <em>Evitación</em>. Esto permite que los ejércitos de esqueletos fluyan de forma orgánica alrededor de las esquinas o se empujen sutilmente al cruzar los angostos puentes de la arena.</li>
        <li><strong>Unidades Aéreas:</strong> Las gárgolas e invocaciones voladoras ignoran la grilla de colisiones de tierra y los campos de flujo de carriles, trazando una línea recta (vector directo) hacia su objetivo activo.</li>
      </ul>
    `
  },
  {
    id: "pve_campana",
    title: "4. Modo Campaña (PvE)",
    category: "pvp_pve",
    summary: "Campaña PvE en cuatro actos para la Corte Sepulcral, el Verdín, los Relojeros del Eco y la Procesión del Alba Falsa, con jefes, reliquias y puzzles propios.",
    content: `
      <h2>4.1 Campaña: "Las Tierras Baldías del Caos"</h2>
      <p>La campaña PvE conserva las <strong>Tierras Baldías del Caos</strong> como marco general: una franja de ruinas donde los cuatro pueblos del capítulo 8 dejaron fortalezas, reliquias y errores que todavía combaten. Cada acto enseña al jugador a leer una estética táctica distinta, con bases pre-diseñadas, jefes de arena completa y recompensas de runas ligadas a su facción.</p>

      <h3>Acto I — Corte Sepulcral</h3>
      <p>El jugador entra en tribunales hundidos y cámaras de acta donde la muerte no interrumpe ningún proceso. El jefe es <strong>El Rey de las Cenizas</strong>, antiguo juez que se condenó a sí mismo a archivar para siempre. No gobierna como monarca, sino como sentencia ambulante: un eco corrompido de la obsesión de la Corte por registrar, sellar y preservar. Sus salas dejan rastros de un escriba inmóvil que quizá precede a la propia Corte, un guiño al rumor del Coro sin confirmarlo.</p>
      <ul>
        <li><strong>Purgatorio de Jefes:</strong> el Rey marca unidades con edictos funerarios; si no se rompe el sello a tiempo, la sentencia cae sobre todo el carril.</li>
        <li><strong>Defensa de Reliquia:</strong> proteger el <em>Sello del Primer Pacto</em> ante oleadas de testigos muertos que intentan reabrir casos cerrados.</li>
        <li><strong>Puzzles Rúnicos:</strong> cartas fijas para destruir torres-notaría en el orden legal correcto, anulando capas de defensa por precedente.</li>
      </ul>

      <h3>Acto II — El Verdín</h3>
      <p>Los templos-jardín aparecen cubiertos de liquen, raíces y piedra blanda. El jefe es <strong>la Espora Madre</strong>, primer nodo del que brotaron todas las Criaturas-Nodo, ahora descomunal, feral y hambrienta de mapa. Su cuerpo recuerda una versión salvaje del milagro que hizo posible el Primer Injerto: la vida no sana una herida, la convierte en patrón reproducible.</p>
      <ul>
        <li><strong>Purgatorio de Jefes:</strong> la Espora Madre planta nodos que regeneran defensas y expulsan nubes tóxicas si el jugador no los poda rápido.</li>
        <li><strong>Defensa de Reliquia:</strong> defender un corazón vegetal sellado en resina mientras oleadas de esporas intentan germinar encima de la reliquia.</li>
        <li><strong>Puzzles Rúnicos:</strong> cenizas limitadas para cortar rutas de propagación, quemar raíces clave y aislar una torre antes de que rebrote.</li>
      </ul>

      <h3>Acto III — Relojeros del Eco</h3>
      <p>El tercer acto transcurre en talleres donde los relojes tartamudean y cada puerta parece cerrarse un segundo tarde. El jefe es <strong>el Regente de Cuerda Rota</strong>, autómata colosal cuyo resorte principal nunca terminó de darse cuerda. Avanza con un movimiento eterno, casi completo, siempre a punto de obedecer una orden final. Las ranuras de su pecho tienen la forma de una llave ausente, evocando la Llave Madre de Siran Mott sin convertirla en explicación directa.</p>
      <ul>
        <li><strong>Purgatorio de Jefes:</strong> el Regente rebobina daño reciente, adelanta oleadas y congela tropas dentro de campanadas incompletas.</li>
        <li><strong>Defensa de Reliquia:</strong> proteger un mecanismo central ante oleadas cronometradas que llegan por turnos exactos, con ventanas breves para reparar.</li>
        <li><strong>Puzzles Rúnicos:</strong> resolver secuencias de despliegue por ritmo: una carta antes de tiempo activa trampas, una tarde deja girar la muralla.</li>
      </ul>

      <h3>Acto IV — Procesión del Alba Falsa</h3>
      <p>La campaña cierra en caminos crepusculares, campamentos con lámparas y horizontes que prometen amanecer sin cumplirlo. El jefe es <strong>la Sombra del Alba</strong>, un eco que nunca dejó de arder: no persigue al jugador, lo empuja hacia una luz que consume. Su arena conserva brasas rituales ligadas al <em>Cuenco de las Cenizas Guardadas</em> de Mara Luen, como si aquella primera carrera hubiera quedado repitiéndose en la frontera del mundo.</p>
      <ul>
        <li><strong>Purgatorio de Jefes:</strong> la Sombra abre líneas de fuego azul que obligan a avanzar; quedarse atrás aumenta el daño de la falsa aurora.</li>
        <li><strong>Defensa de Reliquia:</strong> sostener una lámpara central mientras oleadas de peregrinos ardientes corren hacia un alba falsa al borde del mapa.</li>
        <li><strong>Puzzles Rúnicos:</strong> usar cartas fijas para redirigir columnas de luz, apagar braseros en cadena y romper una torre antes del amanecer final.</li>
      </ul>
    `
  },
  {
    id: "pila_tecnologica",
    title: "5. Pila Tecnológica y Arquitectura",
    category: "tech",
    summary: "Netcode síncrono para despliegue de cartas, héroe, Bandera de Comando, tótems, bases de datos y simulación en servidor.",
    content: `
      <h2>5.1 Arquitectura del Servidor y Cliente</h2>
      <p>Para garantizar una sincronización fluida del despliegue de cartas, la Bandera de Comando, la activación de Tótems y el movimiento de la inteligencia artificial de las tropas, se propone la siguiente pila:</p>
      
      <table class="stats-table">
        <tr>
          <td class="stat-label">Motor de Juego (Cliente)</td>
          <td class="stat-value"><strong>Unity Engine (C#)</strong> con canalizaciones de renderizado ligero (URP). Esencial para lograr shaders de fuego azul, niebla espiritual y modelado gótico optimizados para dispositivos móviles antiguos. Incluye <strong>Astar Pathfinding Project</strong> como plugin concreto para el pathfinding de las unidades autónomas.</td>
        </tr>
        <tr>
          <td class="stat-label">Netcode de Combate</td>
          <td class="stat-value">Servidor de simulación autoritativa basado en <strong>Go (Golang)</strong>. Dado que las tropas se mueven de forma autónoma tras ser desplegadas, el servidor solo necesita recibir eventos como "Carta Desplegada en Coordenadas X/Y", "Bandera de Comando Activada en Coordenadas X/Y" y "Tótem Activado", procesándolos con el mismo modelo de tick determinista para simular el movimiento de la IA de forma idéntica en ambos clientes con sincronización de ticks de 30Hz.</td>
        </tr>
        <tr>
          <td class="stat-label">Matchmaking y Colas</td>
          <td class="stat-value"><strong>Redis</strong> y microservicios en Node.js que manejan el registro de emparejamientos dinámicos de duelos rápidos.</td>
        </tr>
        <tr>
          <td class="stat-label">Base de Datos</td>
          <td class="stat-value"><strong>Firebase (Firestore)</strong> junto con <strong>Google Play Games Services (GPGS)</strong> en vez de una base de datos relacional propia: login sin fricción para el jugador, logros y guardado en la nube gratuito, alineado con Android como primera plataforma de lanzamiento. Almacena plantillas de base, progresión del héroe, raza seleccionada, loadout de tótems e historial de compras.</td>
        </tr>
        <tr>
          <td class="stat-label">Hosting y Orquestación</td>
          <td class="stat-value"><strong>Google Cloud (GKE)</strong> con <strong>Agones</strong> — el orquestador open-source co-desarrollado por Google y Ubisoft para servidores de juego dedicados de baja latencia sobre Kubernetes, que crea y destruye instancias del servidor de simulación según el volumen de duelos 1v1 activos.</td>
        </tr>
      </table>

      <div class="note-box" style="border-left-color: var(--color-tech);">
        <strong>Requisitos Android:</strong> El lanzamiento inicial fija API mínima 29 (Android 10) para concentrar QA en dispositivos modernos sin abandonar gama media. Vulkan será la API gráfica prioritaria; OpenGL ES 3.2 queda solo como fallback de compatibilidad. El empaquetado de producción debe publicarse como Android App Bundle (.aab). Si los assets 3D superan el límite de 200 MB del módulo base, se distribuirán mediante Play Asset Delivery.
      </div>

      <div class="note-box" style="border-left-color: var(--color-tech);">
        <strong>Dirección de Arte: Miniaturas de Mesa:</strong> Los modelos 3D siguen una miniatura de mesa low-poly, con espíritu de figura pintada a mano e inspiración directa en Dungeons & Dragons, Warhammer y las unidades de Warcraft 3 de su época. Siluetas gruesas, poses icónicas y detalle justo: lo suficiente para sugerir armadura, rito y materia sin saturar. Algunas partes quedan a la imaginación, como en una pieza física. Prima la lectura a distancia en pantalla pequeña sobre el foto-realismo, alineado con el bajo coste de renderizado móvil.
      </div>

      <h2>5.2 Consistencia del Servidor: Matemática de Punto Fijo (Fixed-Point Math)</h2>
      <div class="note-box" style="border-left-color: var(--color-tech);">
        <strong>El Desafío de la Sincronización Móvil:</strong> El juego se ejecuta tanto en dispositivos iOS (ARM) como Android (diversos procesadores ARM y x86). Los cálculos matemáticos de punto flotante estándar de los procesadores varían sutilmente a nivel de hardware, lo que provocaría que un Caballero de la Muerte se desplace una fracción de píxel diferente en cada teléfono, causando desincronizaciones críticas del estado de batalla tras unos segundos.
      </div>
      <p>Para resolver esto, Realms of Ruin utiliza un motor físico y matemático de <strong>Punto Fijo (Fixed-Point Math)</strong> en lugar de números flotantes (float). Todas las posiciones, colisiones, rangos de ataque y daño se calculan utilizando enteros puros con una resolución fija (por ejemplo, multiplicando los floats por 1000 internamente). Esto garantiza determinismo puro y absoluto: la simulación matemática de la IA en el servidor y en ambos dispositivos da exactamente el mismo resultado bit por bit.</p>

      <h2>5.3 Diagrama de Flujo de Red (Sincronización Síncrona 1v1)</h2>
      <p>El siguiente flujo ilustra cómo se coordinan las acciones de cartas, mitigando la latencia en tiempo real sin desincronizar la posición de las unidades:</p>

      <div class="diagram-container">
        <!-- Diagrama Complejo de Sincronización Netcode -->
        <svg viewBox="0 0 700 240" width="100%" height="240" style="background:#090d16; border-radius:12px;">
          <defs>
            <linearGradient id="grad-cyan-glow" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#06b6d4" />
              <stop offset="100%" stop-color="#0891b2" />
            </linearGradient>
            <linearGradient id="grad-purple-glow" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#8b5cf6" />
              <stop offset="100%" stop-color="#6d28d9" />
            </linearGradient>
            <linearGradient id="grad-gray-box" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#1e293b" />
              <stop offset="100%" stop-color="#0f172a" />
            </linearGradient>
          </defs>

          <!-- Cliente 1 (Local) -->
          <rect x="30" y="50" width="160" height="140" rx="8" fill="url(#grad-gray-box)" stroke="#06b6d4" stroke-width="1.5"/>
          <text x="110" y="80" fill="#fff" font-size="12" font-family="'Outfit', sans-serif" font-weight="bold" text-anchor="middle">CLIENTE 1 (Jugador)</text>
          <rect x="45" y="100" width="130" height="30" rx="4" fill="rgba(6, 182, 212, 0.1)" stroke="rgba(6, 182, 212, 0.3)" stroke-width="1"/>
          <text x="110" y="118" fill="#06b6d4" font-size="9" font-family="sans-serif" text-anchor="middle">1. Despliega Carta</text>
          <rect x="45" y="140" width="130" height="30" rx="4" fill="rgba(255, 255, 255, 0.05)"/>
          <text x="110" y="158" fill="#94a3b8" font-size="9" font-family="sans-serif" text-anchor="middle">2. Predicción Visual Local</text>

          <!-- Flecha Cliente 1 -> Servidor -->
          <path d="M 200 95 L 260 95" fill="none" stroke="#06b6d4" stroke-width="2" stroke-dasharray="4 2"/>
          <text x="230" y="85" fill="#06b6d4" font-size="9" text-anchor="middle">JSON Event</text>

          <!-- Servidor Autoritativo -->
          <rect x="270" y="30" width="160" height="180" rx="8" fill="url(#grad-gray-box)" stroke="#8b5cf6" stroke-width="1.5"/>
          <text x="350" y="60" fill="#fff" font-size="12" font-family="'Outfit', sans-serif" font-weight="bold" text-anchor="middle">SERVIDOR (Go/WSS)</text>
          <rect x="285" y="80" width="130" height="40" rx="4" fill="rgba(139, 92, 246, 0.1)" stroke="rgba(139, 92, 246, 0.3)"/>
          <text x="350" y="98" fill="#c084fc" font-size="9" text-anchor="middle" font-weight="bold">3. Simulación Ticks 30Hz</text>
          <text x="350" y="110" fill="#a78bfa" font-size="8" text-anchor="middle">Valida Cenizas y Coordenadas</text>
          <rect x="285" y="140" width="130" height="50" rx="4" fill="rgba(255, 255, 255, 0.03)" stroke="rgba(255, 255, 255, 0.1)"/>
          <text x="350" y="158" fill="#94a3b8" font-size="8" text-anchor="middle">4. Resuelve Colisión de IA</text>
          <text x="350" y="170" fill="#94a3b8" font-size="8" text-anchor="middle">y Daño de Torres</text>

          <!-- Flecha Servidor -> Cliente 2 -->
          <path d="M 440 95 L 500 95" fill="none" stroke="#8b5cf6" stroke-width="2"/>
          <text x="470" y="85" fill="#8b5cf6" font-size="9" text-anchor="middle">Broadcast</text>
          
          <!-- Flecha Retorno Servidor -> Cliente 1 (Confirmación) -->
          <path d="M 260 145 L 200 145" fill="none" stroke="#2ec4b6" stroke-width="2"/>
          <text x="230" y="160" fill="#2ec4b6" font-size="9" text-anchor="middle">Ack / Ticks</text>

          <!-- Cliente 2 (Rival) -->
          <rect x="510" y="50" width="160" height="140" rx="8" fill="url(#grad-gray-box)" stroke="#cbd5e1" stroke-width="1.5"/>
          <text x="590" y="80" fill="#fff" font-size="12" font-family="'Outfit', sans-serif" font-weight="bold" text-anchor="middle">CLIENTE 2 (Oponente)</text>
          <rect x="525" y="100" width="130" height="30" rx="4" fill="rgba(255,255,255,0.05)"/>
          <text x="590" y="118" fill="#cbd5e1" font-size="9" text-anchor="middle">5. Recibe Spawn</text>
          <rect x="525" y="140" width="130" height="30" rx="4" fill="rgba(139, 92, 246, 0.1)" stroke="rgba(139, 92, 246, 0.3)"/>
          <text x="590" y="158" fill="#a78bfa" font-size="9" text-anchor="middle">6. Renderiza Spawn e IA</text>
        </svg>
      </div>
    `
  },
  {
    id: "roadmap_desarrollo",
    title: "6. Roadmap y Plan de Desarrollo",
    category: "roadmap",
    summary: "Línea de tiempo de producción del juego y fases de balanceo artístico.",
    content: `
      <h2>6.1 Hitos del Proyecto</h2>
      <p>El plan de desarrollo de Realms of Ruin contempla 10 meses de trabajo estructurado:</p>
      
      <div class="note-box" style="border-left-color: var(--color-roadmap);">
        <strong>Fase 1: Prototipo Mecánico (Meses 1-2)</strong><br>
        Implementar la grilla de diseño de bases y el despliegue táctil de tropas cuerpo a cuerpo y de rango, pero con el foco real en el héroe jugable con su habilidad activa, la Bandera de Comando con su cooldown de replanteo y 1-2 tótems equipables. Validar que "tocar para desplegar + bandera + habilidad de héroe" se sienta bien en un prototipo con una sola raza, la Corte Sepulcral, jugable contra una IA simple.
      </div>
      
      <div class="note-box" style="border-left-color: var(--color-pvp);">
        <strong>Fase 2: Red y Ticks de Servidor (Meses 3-5)</strong><br>
        Implementación del servidor autoritativo de combate en Go y sincronización de la IA de tropas bajo condiciones de red inestables (compensación de lag). Sincronizar también los eventos de Bandera de Comando y activación de Tótems entre clientes, no solo el despliegue de tropas.
      </div>
      
      <div class="note-box" style="border-left-color: var(--color-gameplay);">
        <strong>Fase 3: Dirección Artística y Balance de Lanzamiento (Meses 6-8)</strong><br>
        Dirección artística de las 3 razas de lanzamiento: Corte Sepulcral, El Verdín y Procesión del Alba Falsa. Crear modelados, texturas, VFX y sonido propios de cada una, no solo un tratamiento nigromántico general. Balancear las estadísticas de las fichas de esas 3 razas, cada una con su propio catálogo.
      </div>
      
      <div class="note-box" style="border-left-color: var(--color-concept);">
        <strong>Fase 4: Lanzamiento y Contenido de Temporada (Meses 9-10)</strong><br>
        Lanzamiento con las 3 razas base balanceadas y monetización (pasarelas de pago, Pase de Batalla) solo después de validar que el núcleo héroe/bandera/tótems/1v1 funciona bien. Los Relojeros del Eco entran como la raza de la primera temporada post-lanzamiento, puliendo su balance delicado con datos reales de las 3 razas base.
      </div>
    `
  },
  {
    id: "catalogo_unidades",
    title: "7. Catálogo de Tropas y Enemigos",
    category: "gameplay",
    summary: "Fichas técnicas y estadísticas de las 4 razas jugables y los enemigos oscuros del PvE.",
    content: `
      <h2>7.1 Ejércitos Espectrales (Temática Rúnica y Gótica)</h2>
      <p>El catálogo reúne tropas de las 4 razas jugables —Corte Sepulcral, El Verdín, Relojeros del Eco y Procesión del Alba Falsa— junto con los enemigos de la campaña PvE, todos filtrados por la estética oscura y rúnica de Realms of Ruin:</p>

      <h3>Cartas de Tropas Básicas (Jugador)</h3>
      <div class="gdd-entity-grid">
        <!-- Tarjeta 1: Caballero de la Muerte -->
        <div class="gdd-entity-card troop">
          <div class="gdd-entity-visual">
            <svg viewBox="0 0 100 100" width="80" height="80">
              <defs>
                <linearGradient id="grad-dk-shield" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#1e293b" />
                  <stop offset="100%" stop-color="#0b1329" />
                </linearGradient>
                <linearGradient id="grad-cyan-glow" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#22d3ee" />
                  <stop offset="100%" stop-color="#06b6d4" />
                </linearGradient>
              </defs>
              <!-- Espadas cruzadas de fondo -->
              <path d="M15 85 L85 15 M20 15 L80 85" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
              <path d="M15 85 L22 78 M85 15 L78 22 M20 15 L27 22 M80 85 L73 78" stroke="#06b6d4" stroke-width="4" stroke-linecap="round"/>
              <!-- Escudo Principal -->
              <path d="M25 20 Q50 15 75 20 Q75 60 50 85 Q25 60 25 20 Z" fill="url(#grad-dk-shield)" stroke="#06b6d4" stroke-width="2"/>
              <!-- Símbolo Rúnico Espectral -->
              <path d="M50 30 L50 65 M40 40 L60 40 M42 55 L58 55" fill="none" stroke="url(#grad-cyan-glow)" stroke-width="3" stroke-linecap="round"/>
              <!-- Ojos brillantes en el escudo -->
              <circle cx="43" cy="35" r="2.5" fill="#fff" filter="drop-shadow(0 0 3px #00ffff)"/>
              <circle cx="57" cy="35" r="2.5" fill="#fff" filter="drop-shadow(0 0 3px #00ffff)"/>
            </svg>
          </div>
          <div class="gdd-entity-info">
            <h4>Caballero de la Muerte</h4>
            <p class="gdd-entity-role">Cuerpo a Cuerpo • Tanque</p>
            <p class="gdd-entity-desc">Cubierto por armadura rúnica pesada. Ataca lentamente con un mandoble impregnado de fuego azul y bloquea proyectiles.</p>
            <div class="gdd-entity-stats">
              <span><strong>Costo:</strong> 4 Cenizas</span>
              <span><strong>HP:</strong> 1,100</span>
              <span><strong>Daño:</strong> 75/s</span>
              <span><strong>Prioriza:</strong> Objetivo más cercano</span>
            </div>
          </div>
        </div>
        
        <!-- Tarjeta 2: Ballestera Espectral -->
        <div class="gdd-entity-card troop">
          <div class="gdd-entity-visual">
            <svg viewBox="0 0 100 100" width="80" height="80">
              <defs>
                <linearGradient id="grad-bow" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#fbbf24" />
                  <stop offset="100%" stop-color="#d97706" />
                </linearGradient>
              </defs>
              <!-- Cuerda del arco tensa -->
              <line x1="25" y1="25" x2="25" y2="75" stroke="#fef08a" stroke-width="1.5" opacity="0.6"/>
              <!-- Cuerpo del Arco de Hueso Rúnico -->
              <path d="M 25 25 Q 75 50 25 75" fill="none" stroke="url(#grad-bow)" stroke-width="4.5" stroke-linecap="round" filter="drop-shadow(0 0 5px rgba(245,158,11,0.4))"/>
              <!-- Flecha de Energía Azul -->
              <line x1="15" y1="50" x2="65" y2="50" stroke="#22d3ee" stroke-width="3" stroke-linecap="round" filter="drop-shadow(0 0 4px #00ffff)"/>
              <polygon points="65,46 75,50 65,54" fill="#22d3ee"/>
              <path d="M12 43 L20 50 L12 57" fill="none" stroke="#fbbf24" stroke-width="2"/>
            </svg>
          </div>
          <div class="gdd-entity-info">
            <h4>Ballestera Espectral</h4>
            <p class="gdd-entity-role">Rango • Daño Continuo</p>
            <p class="gdd-entity-desc">Una arquera incorpórea que dispara saetas cargadas de energía fría. Puede atacar a unidades aéreas.</p>
            <div class="gdd-entity-stats">
              <span><strong>Costo:</strong> 3 Cenizas</span>
              <span><strong>HP:</strong> 310</span>
              <span><strong>Daño:</strong> 42/s</span>
              <span><strong>Prioriza:</strong> Objetivo más cercano</span>
            </div>
          </div>
        </div>

        <!-- Tarjeta 3: Nigromante de la Plaga -->
        <div class="gdd-entity-card troop">
          <div class="gdd-entity-visual">
            <svg viewBox="0 0 100 100" width="80" height="80">
              <defs>
                <linearGradient id="grad-hood" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stop-color="#4c1d95" />
                  <stop offset="100%" stop-color="#1e1b4b" />
                </linearGradient>
              </defs>
              <!-- Aura mágica verde de fondo -->
              <circle cx="50" cy="50" r="35" fill="none" stroke="#4ade80" stroke-width="2" stroke-dasharray="8 4" opacity="0.5"/>
              <!-- Capucha -->
              <path d="M 25 75 Q 50 15 75 75 Q 50 85 25 75 Z" fill="url(#grad-hood)" stroke="#8b5cf6" stroke-width="2"/>
              <!-- Rostro Calavera Sombría -->
              <path d="M 38 68 Q 50 48 62 68 Q 50 78 38 68 Z" fill="#f8fafc" stroke="#475569" stroke-width="1"/>
              <!-- Cuencas de ojos oscuras con fuego verde -->
              <circle cx="44" cy="62" r="4" fill="#0f172a"/>
              <circle cx="56" cy="62" r="4" fill="#0f172a"/>
              <circle cx="44" cy="62" r="1.5" fill="#4ade80" filter="drop-shadow(0 0 2px #22c55e)"/>
              <circle cx="56" cy="62" r="1.5" fill="#4ade80" filter="drop-shadow(0 0 2px #22c55e)"/>
              <!-- Nariz y Dientes -->
              <polygon points="50,66 48,70 52,70" fill="#0f172a"/>
              <path d="M 45 72 L 55 72" stroke="#475569" stroke-width="1.5"/>
            </svg>
          </div>
          <div class="gdd-entity-info">
            <h4>Nigromante de la Plaga</h4>
            <p class="gdd-entity-role">Rango • Invocador</p>
            <p class="gdd-entity-desc">Lanza esferas de veneno y resucita a dos pequeños esqueletos de combate cada 8 segundos.</p>
            <div class="gdd-entity-stats">
              <span><strong>Costo:</strong> 5 Cenizas</span>
              <span><strong>HP:</strong> 480</span>
              <span><strong>Daño:</strong> 55/s</span>
              <span><strong>Prioriza:</strong> Objetivo más cercano</span>
            </div>
          </div>
        </div>

        <div class="gdd-entity-card troop">
          <div class="gdd-entity-visual">
            <svg viewBox="0 0 100 100" width="80" height="80">
              <defs>
                <linearGradient id="grad-archivist-robe" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stop-color="#1e293b" />
                  <stop offset="100%" stop-color="#0b1329" />
                </linearGradient>
                <linearGradient id="grad-archivist-rune" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#22d3ee" />
                  <stop offset="100%" stop-color="#06b6d4" />
                </linearGradient>
              </defs>
              <circle cx="50" cy="50" r="36" fill="none" stroke="#22d3ee" stroke-width="1.5" stroke-dasharray="6 5" opacity="0.45"/>
              <path d="M 28 78 Q 36 25 50 17 Q 64 25 72 78 Q 50 88 28 78 Z" fill="url(#grad-archivist-robe)" stroke="#67e8f9" stroke-width="2"/>
              <path d="M 39 49 Q 50 38 61 49 L 58 66 Q 50 72 42 66 Z" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5"/>
              <circle cx="45" cy="55" r="2" fill="#06b6d4" filter="drop-shadow(0 0 3px #22d3ee)"/>
              <circle cx="55" cy="55" r="2" fill="#06b6d4" filter="drop-shadow(0 0 3px #22d3ee)"/>
              <path d="M 36 38 L 64 38 L 59 45 L 41 45 Z" fill="#e2e8f0" stroke="#67e8f9" stroke-width="1.5"/>
              <line x1="31" y1="67" x2="69" y2="67" stroke="#22d3ee" stroke-width="2" stroke-linecap="round" opacity="0.8"/>
              <path d="M 64 32 L 78 18 L 73 38 Z" fill="url(#grad-archivist-rune)" stroke="#cffafe" stroke-width="1.5"/>
              <line x1="58" y1="42" x2="73" y2="27" stroke="#cffafe" stroke-width="2" stroke-linecap="round"/>
              <rect x="26" y="68" width="15" height="11" rx="2" fill="#0b1329" stroke="#22d3ee" stroke-width="1.5"/>
              <polyline points="29,73 34,76 39,71" fill="none" stroke="#67e8f9" stroke-width="1.5" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="gdd-entity-info">
            <h4>la Gran Archivista</h4>
            <p class="gdd-entity-role">Héroe • Soporte</p>
            <p class="gdd-entity-desc">Cita a los caídos de vuelta al expediente, resucitándolos en área, y sella zonas del mapa con runas de acta.</p>
            <div class="gdd-entity-stats">
              <span><strong>Costo:</strong> Héroe</span>
              <span><strong>HP:</strong> 850</span>
              <span><strong>Efecto:</strong> Resurrección en área</span>
            </div>
          </div>
        </div>

        <div class="gdd-entity-card totem">
          <div class="gdd-entity-visual">
            <svg viewBox="0 0 100 100" width="80" height="80">
              <defs>
                <linearGradient id="grad-contract-paper" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#f8fafc" />
                  <stop offset="100%" stop-color="#cbd5e1" />
                </linearGradient>
                <linearGradient id="grad-contract-shadow" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#1e293b" />
                  <stop offset="100%" stop-color="#0b1329" />
                </linearGradient>
              </defs>
              <circle cx="50" cy="50" r="35" fill="none" stroke="#22d3ee" stroke-width="1.5" stroke-dasharray="5 5" opacity="0.4"/>
              <path d="M 25 25 Q 32 20 39 25 L 75 25 L 75 75 Q 68 80 61 75 L 25 75 Z" fill="url(#grad-contract-paper)" stroke="#67e8f9" stroke-width="2"/>
              <path d="M 25 25 Q 32 31 39 25" fill="none" stroke="#0b1329" stroke-width="1.5" opacity="0.6"/>
              <path d="M 61 75 Q 68 69 75 75" fill="none" stroke="#0b1329" stroke-width="1.5" opacity="0.6"/>
              <line x1="34" y1="39" x2="66" y2="39" stroke="#1e293b" stroke-width="2" stroke-linecap="round" opacity="0.8"/>
              <line x1="34" y1="48" x2="61" y2="48" stroke="#1e293b" stroke-width="2" stroke-linecap="round" opacity="0.65"/>
              <line x1="34" y1="57" x2="53" y2="57" stroke="#1e293b" stroke-width="2" stroke-linecap="round" opacity="0.55"/>
              <circle cx="63" cy="61" r="10" fill="#0b1329" stroke="#22d3ee" stroke-width="2" filter="drop-shadow(0 0 5px #06b6d4)"/>
              <path d="M 58 61 L 62 65 L 69 56" fill="none" stroke="#cffafe" stroke-width="2" stroke-linecap="round"/>
              <path d="M 20 82 L 31 69 L 42 82" fill="url(#grad-contract-shadow)" stroke="#67e8f9" stroke-width="1.5" opacity="0.9"/>
              <path d="M 58 82 L 69 69 L 80 82" fill="url(#grad-contract-shadow)" stroke="#67e8f9" stroke-width="1.5" opacity="0.9"/>
            </svg>
          </div>
          <div class="gdd-entity-info">
            <h4>Contratos Lacrados</h4>
            <p class="gdd-entity-role">Tótem • Un Solo Uso</p>
            <p class="gdd-entity-desc">Pactos firmados antes de la batalla. Romper el lacre ejecuta la cláusula: invoca una oleada de esqueletos aliados o levanta una barrera de hueso temporal. Ningún contrato construye nada permanente.</p>
            <div class="gdd-entity-stats">
              <span><strong>Costo:</strong> 4 Cenizas</span>
              <span><strong>Uso Único:</strong> Oleada de esqueletos o barrera temporal</span>
              <span><strong>Duración:</strong> 10 s</span>
            </div>
          </div>
        </div>

      </div>

      <h3>El Verdín</h3>
      <div class="gdd-entity-grid">
        <div class="gdd-entity-card troop">
          <div class="gdd-entity-visual">
            <svg viewBox="0 0 100 100" width="80" height="80">
              <defs>
                <linearGradient id="grad-verdin-injerto-armor" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#14532d" />
                  <stop offset="100%" stop-color="#052e16" />
                </linearGradient>
                <linearGradient id="grad-verdin-injerto-root" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#4ade80" />
                  <stop offset="100%" stop-color="#f5f5dc" />
                </linearGradient>
              </defs>
              <path d="M25 80 Q50 65 75 80" fill="none" stroke="#4ade80" stroke-width="4" stroke-linecap="round"/>
              <path d="M32 28 Q50 18 68 28 L64 72 Q50 82 36 72 Z" fill="url(#grad-verdin-injerto-armor)" stroke="#4ade80" stroke-width="2"/>
              <path d="M38 34 L32 18 M62 34 L70 18 M45 72 Q40 88 28 92 M55 72 Q62 88 74 92" fill="none" stroke="url(#grad-verdin-injerto-root)" stroke-width="3" stroke-linecap="round"/>
              <circle cx="43" cy="42" r="3" fill="#f5f5dc"/>
              <circle cx="57" cy="42" r="3" fill="#f5f5dc"/>
              <path d="M50 48 L50 66 M42 58 L58 58" stroke="#4ade80" stroke-width="3" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="gdd-entity-info">
            <h4>el Injerto</h4>
            <p class="gdd-entity-role">Héroe • Cuerpo a Cuerpo</p>
            <p class="gdd-entity-desc">Armadura hueca a medio digerir, movida por raíces voraces. Cada golpe planta semillas que brotan bajo el enemigo.</p>
            <div class="gdd-entity-stats">
              <span><strong>Costo:</strong> Héroe</span>
              <span><strong>HP:</strong> 1,450</span>
              <span><strong>Daño:</strong> 95/s</span>
            </div>
          </div>
        </div>

        <div class="gdd-entity-card troop">
          <div class="gdd-entity-visual">
            <svg viewBox="0 0 100 100" width="80" height="80">
              <defs>
                <linearGradient id="grad-verdin-nodo-moss" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#14532d" />
                  <stop offset="100%" stop-color="#4ade80" />
                </linearGradient>
                <linearGradient id="grad-verdin-nodo-bone" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#f5f5dc" />
                  <stop offset="100%" stop-color="#d6d3b1" />
                </linearGradient>
              </defs>
              <circle cx="50" cy="54" r="32" fill="url(#grad-verdin-nodo-moss)" stroke="#f5f5dc" stroke-width="2"/>
              <path d="M30 48 Q50 22 70 48 L65 34 Q50 28 35 34 Z" fill="url(#grad-verdin-nodo-bone)" stroke="#14532d" stroke-width="2"/>
              <circle cx="40" cy="56" r="5" fill="#052e16"/>
              <circle cx="60" cy="56" r="5" fill="#052e16"/>
              <circle cx="40" cy="56" r="2" fill="#4ade80"/>
              <circle cx="60" cy="56" r="2" fill="#4ade80"/>
              <path d="M22 76 Q38 68 50 78 Q62 68 78 76" fill="none" stroke="#f5f5dc" stroke-width="4" stroke-linecap="round"/>
              <path d="M22 42 Q12 48 14 60 M78 42 Q88 48 86 60" fill="none" stroke="#4ade80" stroke-width="3" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="gdd-entity-info">
            <h4>Criatura-Nodo</h4>
            <p class="gdd-entity-role">Cuerpo a Cuerpo • Tanque</p>
            <p class="gdd-entity-desc">Masa lenta de liquen y raíz con un yelmo incrustado. Libera esporas pasivas que castigan a grupos cercanos.</p>
            <div class="gdd-entity-stats">
              <span><strong>Costo:</strong> 5 Cenizas</span>
              <span><strong>HP:</strong> 1,300</span>
              <span><strong>Daño:</strong> 38/s área</span>
              <span><strong>Prioriza:</strong> Objetivo más cercano</span>
            </div>
          </div>
        </div>

        <div class="gdd-entity-card troop">
          <div class="gdd-entity-visual">
            <svg viewBox="0 0 100 100" width="80" height="80">
              <defs>
                <linearGradient id="grad-verdin-zarcillo-vine" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#4ade80" />
                  <stop offset="100%" stop-color="#14532d" />
                </linearGradient>
              </defs>
              <path d="M12 70 C28 35 48 82 64 45 C72 28 84 34 90 42" fill="none" stroke="url(#grad-verdin-zarcillo-vine)" stroke-width="7" stroke-linecap="round"/>
              <path d="M28 57 L20 47 M42 63 L36 78 M60 51 L70 40 M76 39 L86 32" stroke="#f5f5dc" stroke-width="3" stroke-linecap="round"/>
              <circle cx="86" cy="42" r="6" fill="#14532d" stroke="#4ade80" stroke-width="2"/>
              <path d="M80 42 Q88 35 94 42 Q88 49 80 42 Z" fill="#f5f5dc"/>
              <polyline points="28,70 42,74 58,70 72,76" fill="none" stroke="#052e16" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="gdd-entity-info">
            <h4>Zarcillo Espinado</h4>
            <p class="gdd-entity-role">Cuerpo a Cuerpo • Asedio Ligero</p>
            <p class="gdd-entity-desc">Enredadera veloz que corre pegada al suelo, se enrosca en su objetivo y lo desgarra con daño sostenido.</p>
            <div class="gdd-entity-stats">
              <span><strong>Costo:</strong> 2 Cenizas</span>
              <span><strong>HP:</strong> 260</span>
              <span><strong>Daño:</strong> 40/s</span>
              <span><strong>Prioriza:</strong> Objetivo más cercano</span>
            </div>
          </div>
        </div>

        <div class="gdd-entity-card troop">
          <div class="gdd-entity-visual">
            <svg viewBox="0 0 100 100" width="80" height="80">
              <defs>
                <linearGradient id="grad-verdin-espora-shell" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#14532d" />
                  <stop offset="100%" stop-color="#4ade80" />
                </linearGradient>
                <linearGradient id="grad-verdin-espora-bone" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#f5f5dc" />
                  <stop offset="100%" stop-color="#d6d3b1" />
                </linearGradient>
              </defs>
              <path d="M32 54 Q34 22 54 18 Q76 28 68 58 Q60 82 38 76 Q28 68 32 54 Z" fill="url(#grad-verdin-espora-shell)" stroke="#f5f5dc" stroke-width="2"/>
              <path d="M42 30 Q54 18 66 34 Q58 28 48 38 Q42 44 34 42" fill="url(#grad-verdin-espora-bone)" stroke="#14532d" stroke-width="2"/>
              <circle cx="44" cy="54" r="4" fill="#052e16"/>
              <circle cx="58" cy="50" r="5" fill="#052e16"/>
              <circle cx="48" cy="66" r="3" fill="#4ade80"/>
              <path d="M28 78 Q44 70 58 82 Q70 72 82 78" fill="none" stroke="#f5f5dc" stroke-width="4" stroke-linecap="round"/>
              <path d="M70 42 Q82 36 90 44 M68 54 Q84 54 92 62 M34 48 Q20 44 14 52" fill="none" stroke="#4ade80" stroke-width="3" stroke-linecap="round" opacity="0.8"/>
              <circle cx="90" cy="44" r="3" fill="#f5f5dc" opacity="0.75"/>
              <circle cx="92" cy="62" r="2" fill="#f5f5dc" opacity="0.75"/>
              <circle cx="14" cy="52" r="2" fill="#f5f5dc" opacity="0.75"/>
            </svg>
          </div>
          <div class="gdd-entity-info">
            <h4>Espora Errante</h4>
            <p class="gdd-entity-role">A Distancia • Veneno</p>
            <p class="gdd-entity-desc">Vaina flotante que se arrastra despacio y lanza esporas tóxicas a distancia, dañando en área a quien las respira.</p>
            <div class="gdd-entity-stats">
              <span><strong>Costo:</strong> 3 Cenizas</span>
              <span><strong>HP:</strong> 300</span>
              <span><strong>Daño:</strong> 40/s área</span>
              <span><strong>Prioriza:</strong> Objetivo más cercano</span>
            </div>
          </div>
        </div>

        <div class="gdd-entity-card totem">
          <div class="gdd-entity-visual">
            <svg viewBox="0 0 100 100" width="80" height="80">
              <defs>
                <linearGradient id="grad-verdin-semilla-skull" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#f5f5dc" />
                  <stop offset="100%" stop-color="#4ade80" />
                </linearGradient>
              </defs>
              <circle cx="50" cy="52" r="24" fill="url(#grad-verdin-semilla-skull)" stroke="#14532d" stroke-width="3"/>
              <circle cx="42" cy="50" r="5" fill="#052e16"/>
              <circle cx="58" cy="50" r="5" fill="#052e16"/>
              <polygon points="50,56 46,64 54,64" fill="#14532d"/>
              <path d="M25 75 Q50 56 75 75 M18 64 Q34 58 38 72 M82 64 Q66 58 62 72" fill="none" stroke="#4ade80" stroke-width="4" stroke-linecap="round"/>
              <path d="M50 28 Q42 14 30 12 M50 28 Q58 14 70 12" fill="none" stroke="#14532d" stroke-width="3" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="gdd-entity-info">
            <h4>Semilla de Cráneo</h4>
            <p class="gdd-entity-role">Tótem • Matorral Hostil</p>
            <p class="gdd-entity-desc">Cráneo-semilla de un solo uso que estalla en un matorral temporal, mordiendo y ralentizando a enemigos cercanos.</p>
            <div class="gdd-entity-stats">
              <span><strong>Costo:</strong> 3 Cenizas</span>
              <span><strong>Uso Único:</strong> Estalla al plantar</span>
              <span><strong>Duración:</strong> 8 s</span>
            </div>
          </div>
        </div>

      </div>

      <h3>Relojeros del Eco</h3>
      <div class="gdd-entity-grid">
        <div class="gdd-entity-card troop">
          <div class="gdd-entity-visual">
            <svg viewBox="0 0 100 100" width="80" height="80">
              <defs>
                <linearGradient id="grad-eco-cuerda-brass" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#78350f" />
                  <stop offset="100%" stop-color="#d97706" />
                </linearGradient>
                <linearGradient id="grad-eco-cuerda-amber" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#fbbf24" />
                  <stop offset="100%" stop-color="#92400e" />
                </linearGradient>
              </defs>
              <circle cx="50" cy="44" r="22" fill="url(#grad-eco-cuerda-brass)" stroke="#fbbf24" stroke-width="2"/>
              <circle cx="50" cy="44" r="13" fill="#1f1308" stroke="#d97706" stroke-width="2"/>
              <line x1="50" y1="44" x2="50" y2="20" stroke="#fbbf24" stroke-width="2" stroke-linecap="round"/>
              <line x1="50" y1="44" x2="62" y2="52" stroke="#fbbf24" stroke-width="2" stroke-linecap="round"/>
              <path d="M50 66 L50 88" stroke="#d97706" stroke-width="4" stroke-linecap="round"/>
              <circle cx="50" cy="90" r="7" fill="url(#grad-eco-cuerda-amber)" stroke="#78350f" stroke-width="2"/>
              <path d="M28 78 L72 78" stroke="#78350f" stroke-width="4" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="gdd-entity-info">
            <h4>la Cuerda Mayor</h4>
            <p class="gdd-entity-role">Héroe • Soporte</p>
            <p class="gdd-entity-desc">Relojera con péndulo-báculo de vidrio ámbar. Acelera aliados o ralentiza enemigos al marcar su compás.</p>
            <div class="gdd-entity-stats">
              <span><strong>Costo:</strong> Héroe</span>
              <span><strong>HP:</strong> 760</span>
              <span><strong>Efecto:</strong> Tempo +35%</span>
            </div>
          </div>
        </div>

        <div class="gdd-entity-card troop">
          <div class="gdd-entity-visual">
            <svg viewBox="0 0 100 100" width="80" height="80">
              <defs>
                <linearGradient id="grad-eco-duelista-metal" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#d97706" />
                  <stop offset="100%" stop-color="#78350f" />
                </linearGradient>
              </defs>
              <path d="M48 18 L56 18 L54 74 L46 74 Z" fill="url(#grad-eco-duelista-metal)" stroke="#fbbf24" stroke-width="2"/>
              <circle cx="52" cy="30" r="8" fill="#fbbf24" stroke="#78350f" stroke-width="2"/>
              <line x1="61" y1="44" x2="92" y2="24" stroke="#e0a11a" stroke-width="3" stroke-linecap="round"/>
              <polygon points="91,20 98,20 94,28" fill="#fbbf24"/>
              <line x1="44" y1="45" x2="26" y2="58" stroke="#78350f" stroke-width="3" stroke-linecap="round"/>
              <path d="M38 74 L28 90 M58 74 L70 90" stroke="#d97706" stroke-width="4" stroke-linecap="round"/>
              <circle cx="52" cy="30" r="3" fill="#1f1308"/>
            </svg>
          </div>
          <div class="gdd-entity-info">
            <h4>el Duelista</h4>
            <p class="gdd-entity-role">Cuerpo a Cuerpo • Alto Daño</p>
            <p class="gdd-entity-desc">Autómata esbelto con florete de precisión. Ejecuta un único ataque devastador, pero tiene bajo HP y no bloquea.</p>
            <div class="gdd-entity-stats">
              <span><strong>Costo:</strong> 3 Cenizas</span>
              <span><strong>HP:</strong> 220</span>
              <span><strong>Daño:</strong> 200 cada 4s</span>
              <span><strong>Prioriza:</strong> Objetivo más cercano</span>
            </div>
          </div>
        </div>

        <div class="gdd-entity-card troop">
          <div class="gdd-entity-visual">
            <svg viewBox="0 0 100 100" width="80" height="80">
              <defs>
                <linearGradient id="grad-eco-portera-door" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#78350f" />
                  <stop offset="100%" stop-color="#fbbf24" />
                </linearGradient>
              </defs>
              <rect x="28" y="18" width="44" height="64" rx="5" fill="url(#grad-eco-portera-door)" stroke="#fbbf24" stroke-width="2"/>
              <rect x="38" y="28" width="24" height="44" rx="3" fill="#1f1308" stroke="#d97706" stroke-width="2"/>
              <circle cx="58" cy="50" r="4" fill="#fbbf24"/>
              <path d="M22 36 L28 42 M78 36 L72 42 M22 74 L28 68 M78 74 L72 68" stroke="#d97706" stroke-width="4" stroke-linecap="round"/>
              <path d="M38 82 L30 92 M62 82 L70 92" stroke="#78350f" stroke-width="4" stroke-linecap="round"/>
              <polyline points="42,36 50,44 58,36" fill="none" stroke="#fbbf24" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="gdd-entity-info">
            <h4>la Portera</h4>
            <p class="gdd-entity-role">Cuerpo a Cuerpo • Tanque</p>
            <p class="gdd-entity-desc">Autómata pesado con escudo-puerta. Bloquea el primer golpe de cada objetivo antes de avanzar como cerrojo viviente.</p>
            <div class="gdd-entity-stats">
              <span><strong>Costo:</strong> 4 Cenizas</span>
              <span><strong>HP:</strong> 1,050</span>
              <span><strong>Daño:</strong> 48/s</span>
              <span><strong>Prioriza:</strong> Objetivo más cercano</span>
            </div>
          </div>
        </div>

        <div class="gdd-entity-card troop">
          <div class="gdd-entity-visual">
            <svg viewBox="0 0 100 100" width="80" height="80">
              <defs>
                <linearGradient id="grad-eco-centinela-brass" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#d97706" />
                  <stop offset="100%" stop-color="#78350f" />
                </linearGradient>
                <linearGradient id="grad-eco-centinela-bolt" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#fbbf24" />
                  <stop offset="100%" stop-color="#d97706" />
                </linearGradient>
              </defs>
              <rect x="38" y="28" width="28" height="42" rx="6" fill="url(#grad-eco-centinela-brass)" stroke="#fbbf24" stroke-width="2"/>
              <circle cx="52" cy="38" r="10" fill="#fbbf24" stroke="#78350f" stroke-width="2"/>
              <circle cx="52" cy="38" r="4" fill="#1f1308"/>
              <line x1="64" y1="44" x2="90" y2="44" stroke="url(#grad-eco-centinela-bolt)" stroke-width="7" stroke-linecap="round"/>
              <polygon points="90,38 98,44 90,50" fill="#fbbf24"/>
              <path d="M42 70 L30 88 M62 70 L74 88" stroke="#78350f" stroke-width="4" stroke-linecap="round"/>
              <path d="M34 48 L22 42 M34 58 L20 62" stroke="#d97706" stroke-width="3" stroke-linecap="round"/>
              <polyline points="42,28 52,18 62,28" fill="none" stroke="#fbbf24" stroke-width="3" stroke-linecap="round"/>
              <line x1="52" y1="18" x2="52" y2="10" stroke="#fbbf24" stroke-width="3" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="gdd-entity-info">
            <h4>Centinela de Resorte</h4>
            <p class="gdd-entity-role">A Distancia • Precisión</p>
            <p class="gdd-entity-desc">Autómata de cañón único que dispara pernos de reloj con cadencia perfectamente regular, nunca errando el compás.</p>
            <div class="gdd-entity-stats">
              <span><strong>Costo:</strong> 3 Cenizas</span>
              <span><strong>HP:</strong> 280</span>
              <span><strong>Daño:</strong> 45/s</span>
              <span><strong>Prioriza:</strong> Objetivo más cercano</span>
            </div>
          </div>
        </div>

        <div class="gdd-entity-card totem">
          <div class="gdd-entity-visual">
            <svg viewBox="0 0 100 100" width="80" height="80">
              <defs>
                <linearGradient id="grad-eco-llave" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#fbbf24" />
                  <stop offset="100%" stop-color="#78350f" />
                </linearGradient>
              </defs>
              <circle cx="34" cy="42" r="16" fill="none" stroke="url(#grad-eco-llave)" stroke-width="7"/>
              <line x1="48" y1="52" x2="82" y2="80" stroke="url(#grad-eco-llave)" stroke-width="8" stroke-linecap="round"/>
              <path d="M68 68 L78 58 M76 75 L88 65" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>
              <circle cx="34" cy="42" r="5" fill="#1f1308"/>
              <path d="M20 18 Q50 5 80 18" fill="none" stroke="#d97706" stroke-width="2" stroke-dasharray="5 4"/>
              <text x="50" y="24" fill="#fbbf24" font-size="12" font-family="sans-serif" font-weight="bold" text-anchor="middle">x1</text>
            </svg>
          </div>
          <div class="gdd-entity-info">
            <h4>Llave de un Solo Giro</h4>
            <p class="gdd-entity-role">Tótem • Sobrecarga</p>
            <p class="gdd-entity-desc">Llave consumible que duplica la velocidad de una unidad y luego la deja inmóvil durante un instante.</p>
            <div class="gdd-entity-stats">
              <span><strong>Costo:</strong> 2 Cenizas</span>
              <span><strong>Uso Único:</strong> Velocidad x2</span>
              <span><strong>Duración:</strong> 5 s + 1 s inmóvil</span>
            </div>
          </div>
        </div>

      </div>

      <h3>Procesión del Alba Falsa</h3>
      <div class="gdd-entity-grid">
        <div class="gdd-entity-card troop">
          <div class="gdd-entity-visual">
            <svg viewBox="0 0 100 100" width="80" height="80">
              <defs>
                <linearGradient id="grad-alba-portalamparas-cloth" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#1e1b4b" />
                  <stop offset="100%" stop-color="#312e81" />
                </linearGradient>
                <linearGradient id="grad-alba-portalamparas-flame" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#e0e7ff" />
                  <stop offset="100%" stop-color="#60a5fa" />
                </linearGradient>
              </defs>
              <path d="M34 80 Q50 16 66 80 Q50 90 34 80 Z" fill="url(#grad-alba-portalamparas-cloth)" stroke="#60a5fa" stroke-width="2"/>
              <circle cx="50" cy="34" r="9" fill="#e0e7ff" stroke="#1e1b4b" stroke-width="2"/>
              <line x1="66" y1="44" x2="82" y2="62" stroke="#e0e7ff" stroke-width="3" stroke-linecap="round"/>
              <rect x="74" y="58" width="16" height="20" rx="3" fill="#1e1b4b" stroke="#60a5fa" stroke-width="2"/>
              <path d="M82 60 Q74 70 82 76 Q90 70 82 60 Z" fill="url(#grad-alba-portalamparas-flame)"/>
              <path d="M22 82 Q44 72 78 88" fill="none" stroke="#60a5fa" stroke-width="4" stroke-linecap="round" opacity="0.6"/>
            </svg>
          </div>
          <div class="gdd-entity-info">
            <h4>la Portalámparas</h4>
            <p class="gdd-entity-role">Héroe • Soporte Veloz</p>
            <p class="gdd-entity-desc">Peregrina rápida con farol de fuego azul. Su carrera deja una estela que acelera a las tropas propias.</p>
            <div class="gdd-entity-stats">
              <span><strong>Costo:</strong> Héroe</span>
              <span><strong>HP:</strong> 690</span>
              <span><strong>Efecto:</strong> Estela +30%</span>
            </div>
          </div>
        </div>

        <div class="gdd-entity-card troop">
          <div class="gdd-entity-visual">
            <svg viewBox="0 0 100 100" width="80" height="80">
              <defs>
                <linearGradient id="grad-alba-incursor-cloth" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#312e81" />
                  <stop offset="100%" stop-color="#1e1b4b" />
                </linearGradient>
              </defs>
              <path d="M35 72 Q46 22 60 72 Z" fill="url(#grad-alba-incursor-cloth)" stroke="#60a5fa" stroke-width="2"/>
              <circle cx="48" cy="34" r="7" fill="#e0e7ff"/>
              <path d="M58 42 C82 30 86 58 64 62" fill="none" stroke="#60a5fa" stroke-width="5" stroke-linecap="round"/>
              <polygon points="62,57 74,60 64,68" fill="#e0e7ff"/>
              <path d="M38 72 L24 88 M56 72 L76 86" stroke="#60a5fa" stroke-width="4" stroke-linecap="round"/>
              <path d="M18 84 Q38 78 54 86 Q70 94 88 84" fill="none" stroke="#e0e7ff" stroke-width="2" stroke-dasharray="4 4"/>
            </svg>
          </div>
          <div class="gdd-entity-info">
            <h4>Incursor de Alba</h4>
            <p class="gdd-entity-role">Cuerpo a Cuerpo • Asedio Veloz</p>
            <p class="gdd-entity-desc">Corredor ligero con hoz curva. Cruza carriles a gran velocidad, tiene bajo HP y prioriza edificios.</p>
            <div class="gdd-entity-stats">
              <span><strong>Costo:</strong> 2 Cenizas</span>
              <span><strong>HP:</strong> 240</span>
              <span><strong>Daño:</strong> 56/s edificios</span>
              <span><strong>Prioriza:</strong> Solo edificios</span>
            </div>
          </div>
        </div>

        <div class="gdd-entity-card troop">
          <div class="gdd-entity-visual">
            <svg viewBox="0 0 100 100" width="80" height="80">
              <defs>
                <linearGradient id="grad-alba-hechicera-fire" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#e0e7ff" />
                  <stop offset="100%" stop-color="#60a5fa" />
                </linearGradient>
                <linearGradient id="grad-alba-hechicera-robe" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#1e1b4b" />
                  <stop offset="100%" stop-color="#60a5fa" />
                </linearGradient>
              </defs>
              <path d="M30 82 Q50 18 70 82 Q50 92 30 82 Z" fill="url(#grad-alba-hechicera-robe)" stroke="#e0e7ff" stroke-width="2"/>
              <circle cx="50" cy="38" r="8" fill="#e0e7ff" stroke="#1e1b4b" stroke-width="2"/>
              <circle cx="74" cy="42" r="14" fill="none" stroke="#60a5fa" stroke-width="3" stroke-dasharray="5 3"/>
              <path d="M74 28 Q64 42 74 56 Q84 42 74 28 Z" fill="url(#grad-alba-hechicera-fire)"/>
              <line x1="60" y1="50" x2="74" y2="42" stroke="#e0e7ff" stroke-width="3" stroke-linecap="round"/>
              <path d="M38 68 Q50 58 62 68" fill="none" stroke="#60a5fa" stroke-width="2"/>
            </svg>
          </div>
          <div class="gdd-entity-info">
            <h4>Hechicera del Precio</h4>
            <p class="gdd-entity-role">A Distancia • Frágil</p>
            <p class="gdd-entity-desc">Lanzadora quebradiza que quema un recuerdo propio al atacar, desatando una llamarada azul de daño en área.</p>
            <div class="gdd-entity-stats">
              <span><strong>Costo:</strong> 4 Cenizas</span>
              <span><strong>HP:</strong> 260</span>
              <span><strong>Daño:</strong> 115 área</span>
              <span><strong>Prioriza:</strong> Objetivo más cercano</span>
            </div>
          </div>
        </div>

        <div class="gdd-entity-card troop">
          <div class="gdd-entity-visual">
            <svg viewBox="0 0 100 100" width="80" height="80">
              <defs>
                <linearGradient id="grad-alba-corredora-cloth" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#312e81" />
                  <stop offset="100%" stop-color="#1e1b4b" />
                </linearGradient>
                <linearGradient id="grad-alba-corredora-flame" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#e0e7ff" />
                  <stop offset="100%" stop-color="#60a5fa" />
                </linearGradient>
              </defs>
              <path d="M36 74 Q42 24 58 34 Q66 52 58 76 Q48 84 36 74 Z" fill="url(#grad-alba-corredora-cloth)" stroke="#60a5fa" stroke-width="2"/>
              <circle cx="48" cy="34" r="7" fill="#e0e7ff" stroke="#1e1b4b" stroke-width="2"/>
              <line x1="60" y1="44" x2="78" y2="28" stroke="#60a5fa" stroke-width="4" stroke-linecap="round"/>
              <path d="M78 16 Q66 30 78 44 Q90 30 78 16 Z" fill="url(#grad-alba-corredora-flame)" stroke="#e0e7ff" stroke-width="2"/>
              <path d="M38 74 L22 88 M56 76 L78 84" stroke="#60a5fa" stroke-width="4" stroke-linecap="round"/>
              <path d="M30 50 L16 42 M34 60 L18 64" stroke="#e0e7ff" stroke-width="3" stroke-linecap="round" opacity="0.8"/>
              <path d="M12 82 Q34 72 54 82 Q72 92 92 80" fill="none" stroke="#e0e7ff" stroke-width="2" stroke-dasharray="4 4"/>
              <polyline points="44,48 50,56 58,48" fill="none" stroke="#60a5fa" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="gdd-entity-info">
            <h4>Corredora de Antorcha</h4>
            <p class="gdd-entity-role">Cuerpo a Cuerpo • Veloz</p>
            <p class="gdd-entity-desc">Peregrina barata y velocísima que deja tras de sí una breve estela de luz; las tropas propias que la cruzan aceleran un instante.</p>
            <div class="gdd-entity-stats">
              <span><strong>Costo:</strong> 2 Cenizas</span>
              <span><strong>HP:</strong> 180</span>
              <span><strong>Daño:</strong> 30/s</span>
              <span><strong>Prioriza:</strong> Objetivo más cercano</span>
            </div>
          </div>
        </div>

        <div class="gdd-entity-card totem">
          <div class="gdd-entity-visual">
            <svg viewBox="0 0 100 100" width="80" height="80">
              <defs>
                <linearGradient id="grad-alba-reliquia" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#60a5fa" />
                  <stop offset="100%" stop-color="#e0e7ff" />
                </linearGradient>
              </defs>
              <rect x="34" y="24" width="32" height="46" rx="6" fill="#1e1b4b" stroke="#60a5fa" stroke-width="3"/>
              <circle cx="50" cy="42" r="12" fill="url(#grad-alba-reliquia)" stroke="#e0e7ff" stroke-width="2"/>
              <path d="M50 28 L50 56 M40 42 L60 42" stroke="#1e1b4b" stroke-width="3" stroke-linecap="round"/>
              <path d="M26 78 Q50 66 74 78" fill="none" stroke="#e0e7ff" stroke-width="4" stroke-linecap="round"/>
              <path d="M20 34 L30 40 M80 34 L70 40 M24 58 L34 56 M76 58 L66 56" stroke="#60a5fa" stroke-width="3" stroke-linecap="round"/>
              <text x="50" y="88" fill="#e0e7ff" font-size="10" font-family="sans-serif" font-weight="bold" text-anchor="middle">MILAGRO</text>
            </svg>
          </div>
          <div class="gdd-entity-info">
            <h4>Reliquia Personal</h4>
            <p class="gdd-entity-role">Tótem • Milagro Instantáneo</p>
            <p class="gdd-entity-desc">Objeto íntimo de un peregrino. Al romperse concede una curación o descarga masiva e inmediata, desproporcionada para su coste.</p>
            <div class="gdd-entity-stats">
              <span><strong>Costo:</strong> 5 Cenizas</span>
              <span><strong>Uso Único:</strong> Cura 500 HP en área o inflige 350 de daño en área</span>
              <span><strong>Duración:</strong> Instantánea</span>
            </div>
          </div>
        </div>
      </div>

      <h3>Enemigos del Caos (Campaña PvE)</h3>
      <div class="gdd-entity-grid">
        <!-- Tarjeta 4: Duende Saqueador de Tumbas -->
        <div class="gdd-entity-card enemy">
          <div class="gdd-entity-visual">
            <svg viewBox="0 0 100 100" width="80" height="80">
              <defs>
                <linearGradient id="grad-goblin" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#ec4899" />
                  <stop offset="100%" stop-color="#9d174d" />
                </linearGradient>
              </defs>
              <!-- Orejas puntiagudas alargadas de fondo -->
              <path d="M 10 38 Q 30 40 40 46 L 30 60 Z" fill="url(#grad-goblin)" stroke="#f472b6" stroke-width="1"/>
              <path d="M 90 38 Q 70 40 60 46 L 70 60 Z" fill="url(#grad-goblin)" stroke="#f472b6" stroke-width="1"/>
              <!-- Cara del Duende -->
              <path d="M30 46 Q50 35 70 46 Q72 65 50 78 Q28 65 30 46 Z" fill="url(#grad-goblin)" stroke="#9d174d" stroke-width="2"/>
              <!-- Ojos Amarillos Furtivos -->
              <path d="M 36 50 Q 42 45 46 52" fill="none" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/>
              <path d="M 64 50 Q 58 45 54 52" fill="none" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/>
              <circle cx="42" cy="51" r="1.5" fill="#fff"/>
              <circle cx="58" cy="51" r="1.5" fill="#fff"/>
              <!-- Símbolo de éter robado -->
              <path d="M 40 74 Q 50 68 60 74 Q 70 90 50 92 Q 30 90 40 74 Z" fill="#78350f" stroke="#451a03" stroke-width="1.5"/>
              <circle cx="50" cy="83" r="3" fill="#22d3ee" filter="drop-shadow(0 0 3px #00ffff)"/>
            </svg>
          </div>
          <div class="gdd-entity-info">
            <h4>Duende Saqueador</h4>
            <p class="gdd-entity-role">Veloz • Ladrón de Éter</p>
            <p class="gdd-entity-desc">Se escabulle en las sombras. Ignora a tus guerreros y corre directamente a robar tus Cristales de Éter Oscuro acumulados.</p>
            <div class="gdd-entity-stats">
              <span><strong>Dificultad:</strong> Baja</span>
              <span><strong>Velocidad:</strong> Muy Rápida</span>
              <span><strong>Objetivo:</strong> Recursos</span>
            </div>
          </div>
        </div>

        <!-- Tarjeta 5: Gargola de Piedra -->
        <div class="gdd-entity-card enemy">
          <div class="gdd-entity-visual">
            <svg viewBox="0 0 100 100" width="80" height="80">
              <defs>
                <linearGradient id="grad-wing" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#475569" />
                  <stop offset="100%" stop-color="#1e293b" />
                </linearGradient>
              </defs>
              <!-- Alas de murciélago extendidas -->
              <path d="M 50 45 Q 25 15 10 40 Q 30 45 50 50 Z" fill="url(#grad-wing)" stroke="#64748b" stroke-width="1.5"/>
              <path d="M 50 45 Q 75 15 90 40 Q 70 45 50 50 Z" fill="url(#grad-wing)" stroke="#64748b" stroke-width="1.5"/>
              <!-- Cola puntiaguda -->
              <path d="M 50 50 L 50 82 L 45 78 L 50 82 L 55 78" stroke="#334155" stroke-width="2" stroke-linecap="round"/>
              <!-- Cuerpo central de la Gárgola -->
              <circle cx="50" cy="45" r="14" fill="#334155" stroke="#475569" stroke-width="2"/>
              <!-- Ojos de Fuego Naranja -->
              <polygon points="44,43 48,41 46,45" fill="#f97316" filter="drop-shadow(0 0 2px #f97316)"/>
              <polygon points="56,43 52,41 54,45" fill="#f97316" filter="drop-shadow(0 0 2px #f97316)"/>
              <!-- Cuernos -->
              <path d="M 44 35 L 40 22 L 48 32" fill="#334155" stroke="#475569" stroke-width="1.5"/>
              <path d="M 56 35 L 60 22 L 52 32" fill="#334155" stroke="#475569" stroke-width="1.5"/>
            </svg>
          </div>
          <div class="gdd-entity-info">
            <h4>Gárgola de Piedra</h4>
            <p class="gdd-entity-role">Aéreo • Hostigador</p>
            <p class="gdd-entity-desc">Una gárgola voladora tallada en granito. Escupe fuego fatuo azul y es inmune a las trampas terrestres.</p>
            <div class="gdd-entity-stats">
              <span><strong>Dificultad:</strong> Media</span>
              <span><strong>HP:</strong> 550</span>
              <span><strong>Daño:</strong> 50/s</span>
            </div>
          </div>
        </div>

        <!-- Tarjeta 6: El Rey de las Cenizas (Jefe) -->
        <div class="gdd-entity-card enemy">
          <div class="gdd-entity-visual">
            <svg viewBox="0 0 100 100" width="80" height="80">
              <defs>
                <linearGradient id="grad-fire" x1="0%" y1="100%" x2="0%" y2="0%">
                  <stop offset="0%" stop-color="#b91c1c" />
                  <stop offset="60%" stop-color="#ef4444" />
                  <stop offset="100%" stop-color="#f43f5e" />
                </linearGradient>
              </defs>
              <!-- Aura de fuego gótica -->
              <path d="M 20 65 C 20 20, 80 20, 80 65 C 80 85, 20 85, 20 65 Z" fill="none" stroke="url(#grad-fire)" stroke-width="2" opacity="0.3" filter="blur(2px)"/>
              <!-- Gran Corona de Obsidiana -->
              <polygon points="25,35 32,8 43,24 50,4 57,24 68,8 75,35 50,45" fill="#111827" stroke="#ef4444" stroke-width="1.5"/>
              <circle cx="50" cy="18" r="2" fill="#ef4444" filter="drop-shadow(0 0 3px #ef4444)"/>
              <!-- Cráneo de Fuego del Rey -->
              <path d="M34 50 Q50 36 66 50 Q66 70 50 82 Q34 70 34 50 Z" fill="url(#grad-fire)" stroke="#4c0519" stroke-width="2"/>
              <!-- Cuencas oscuras con fuego de alma roja -->
              <circle cx="44" cy="54" r="5" fill="#000"/>
              <circle cx="56" cy="54" r="5" fill="#000"/>
              <polygon points="44,52 46,56 42,56" fill="#fff" filter="drop-shadow(0 0 3px #f43f5e)"/>
              <polygon points="56,52 54,56 58,56" fill="#fff" filter="drop-shadow(0 0 3px #f43f5e)"/>
            </svg>
          </div>
          <div class="gdd-entity-info">
            <h4>El Rey de las Cenizas</h4>
            <p class="gdd-entity-role">Jefe de Área • Nigromante Supremo</p>
            <p class="gdd-entity-desc">El comandante supremo de la campaña. Dispara proyectiles oscuros y resucita esqueletos cada 15 segundos.</p>
            <div class="gdd-entity-stats">
              <span><strong>Dificultad:</strong> Extrema</span>
              <span><strong>HP:</strong> 8,500</span>
              <span><strong>Daño:</strong> 180/s (Área)</span>
            </div>
          </div>
        </div>
      </div>
    `
  },
  {
    id: "razas_facciones",
    title: "8. Razas y Facciones de la Ruina",
    category: "concept",
    summary: "Cuatro respuestas al Gran Olvido: la Corte Sepulcral archiva, el Verdín digiere, los Relojeros rebobinan y la Procesión quema. Asimetría real para que ningún 1v1 se repita.",
    content: `
      <h2>8.1 La Premisa: el Gran Olvido</h2>
      <p>El mundo no fue destruido. Fue <strong>olvidado</strong>.</p>
      <p>Las runas eran la memoria del mundo: cada río, cada nombre y cada muerto estaban escritos en el Canto Rúnico. Cuando el Canto se quebró —nadie recuerda cómo; esa fue la primera cosa que se olvidó— el mundo empezó a des-escribirse. Las ciudades perdieron sus nombres antes que sus murallas. Los muertos, su destino antes que sus huesos. Los ríos de fuego azul que cruzan las arenas son eso: <em>memoria cruda ardiendo a cielo abierto</em>.</p>
      <div class="note-box" style="border-left-color: var(--color-concept);">
        <strong>Por qué esto importa al gameplay:</strong> sobre la ruina de lo que nadie recuerda, cuatro pueblos dieron cuatro respuestas a la misma pregunta — <em>¿qué haces cuando el mundo olvida?</em> Cada respuesta es una raza jugable, y cada una pelea, defiende y se siente distinto. La variedad del 1v1 no sale de más cartas: sale de identidades enfrentadas.</p>
      </div>

      <h2>8.2 Las Cuatro Respuestas</h2>

      <h3>I. La Corte Sepulcral — "Archivar"</h3>
      <p>Una burocracia de muertos que se negaron al olvido. No son villanos: son <strong>notarios</strong>. Cada esqueleto de la Corte lleva grabado en el fémur el nombre que logró salvar; cada Caballero de la Muerte custodia el expediente de una vida entera. Su necromancia no profana — <em>archiva</em>.</p>
      <ul>
        <li><strong>Ejército:</strong> la marea de hueso — unidades baratas, numerosas e incesantes (el catálogo del capítulo 7 incluye fichas de las 4 razas, cada una en su propia sección).</li>
        <li><strong>Defensa:</strong> desgaste por capas — murallas, trampas de espinas y torres que cobran cada paso al invasor.</li>
        <li><strong>Héroe:</strong> la <strong>Gran Archivista</strong> — cita a los caídos de vuelta al expediente (resurrección en área) y sella zonas del mapa.</li>
        <li><strong>Tótems:</strong> <em>Contratos Lacrados</em> — pactos firmados antes de la batalla; romper el lacre (un uso) ejecuta la cláusula: una oleada extra, una barrera de hueso <em>temporal</em> que se desmorona en segundos, un embargo de cenizas al rival. Ningún contrato construye nada permanente: la cláusula expira.</li>
      </ul>

      <h3>II. El Verdín — "Digerir"</h3>
      <p>El paisaje mismo, reclamando. Liquen, raíz y musgo que crecen sobre la ruina y la <strong>digieren</strong> despacio. Sus unidades son marañas andantes con pedazos de estatuas y armaduras incrustadas — restos a medio compostar. El Verdín no odia a nadie. El Verdín <em>composta</em>.</p>
      <ul>
        <li><strong>Ejército:</strong> propagación — sus <em>Criaturas-Nodo</em> son unidades como cualquier carta (se despliegan en zona autorizada, tienen HP, mueren): mientras viven, sueltan brotes que combaten. No es construcción: es invocación que camina. Controla territorio en vez de carriles.</li>
        <li><strong>Defensa:</strong> la base es un jardín que rebrota — estructuras pre-construidas que se regeneran si el atacante no las remata.</li>
        <li><strong>Héroe:</strong> el <strong>Injerto</strong> — un caballero a medio digerir que el Verdín usa de molde; donde pisa, brota.</li>
        <li><strong>Tótems:</strong> <em>Semillas de Cráneo</em> — estallan en un matorral hostil <em>que se marchita solo</em> (un uso, efecto temporal — nunca una estructura).</li>
      </ul>

      <h3>III. Los Relojeros del Eco — "Rebobinar"</h3>
      <p>Artesanos que capturan el último instante de los caídos y lo encierran en autómatas de cuerda. Cada constructo repite su instante en bucle: un soldado que siempre está a punto de ganar su último duelo, una madre que siempre está cerrando la puerta a tiempo. Los Relojeros no crean vida — <strong>rebobinan</strong> la que hubo.</p>
      <ul>
        <li><strong>Ejército:</strong> élite pesada — pocas unidades, enormes; perder una duele. Su instante define su función: el <em>Duelista</em> repite eternamente su última estocada, la <em>Portera</em> siempre está cerrando una puerta (escudo frontal).</li>
        <li><strong>Debilidad explícita:</strong> lentos, predecibles y caros de dar cuerda — el enjambre los desborda y cada máquina perdida es un desastre de tempo. Ganan si eligen bien sus duelos, no por avanzar sin más.</li>
        <li><strong>Defensa:</strong> modular mecánica — torres sobre rieles y engranajes que se reconfiguran entre asaltos.</li>
        <li><strong>Héroe:</strong> la <strong>Cuerda Mayor</strong> — relojera que adelanta a sus máquinas (aceleración) o atrasa a los invasores (ralentización local).</li>
        <li><strong>Tótems:</strong> <em>Llaves de un Solo Giro</em> — dar cuerda extra a una unidad la sobrecarga unos segundos… y la llave se rompe.</li>
      </ul>

      <h3>IV. La Procesión del Alba Falsa — "Quemar"</h3>
      <p>Los últimos vivos. Peregrinos que siguen los ríos de fuego azul convencidos de que en alguna parte volverá a amanecer. Para obrar milagros queman recuerdos — <strong>los propios</strong>. Cada hechicera de la Procesión sabe exactamente qué olvidó a cambio de qué: el rostro de su hermana por una muralla en llamas. Nadie llega entero al alba.</p>
      <ul>
        <li><strong>Ejército:</strong> incursores veloces — golpear, cruzar, no detenerse jamás. El all-in como doctrina.</li>
        <li><strong>Defensa:</strong> la más ligera del juego, pero no indefensa — menos torres y más astucia: <em>Lámparas Señuelo</em> que proyectan ejércitos falsos al invasor, y <em>Fuego de Vigilia</em> — cada estructura propia que cae deja una llama que castiga la zona. Defiende con engaño y contragolpe, no con muros.</li>
        <li><strong>Héroe:</strong> la <strong>Portalámparas</strong> — corre por delante del ejército; quien cruza su luz, acelera.</li>
        <li><strong>Tótems:</strong> <em>Reliquias Personales</em> — un anillo de boda, una carta sin enviar. Se queman (un uso) por milagros desproporcionados. El precio se nota en el retrato del héroe.</li>
      </ul>

      <h2>8.3 Asimetría y Variedad del 1v1</h2>
      <table class="stats-table">
        <tr><td class="stat-label">Corte Sepulcral</td><td class="stat-value">Archivar — horda de desgaste, defensa por capas. Perfil: atrición.</td></tr>
        <tr><td class="stat-label">El Verdín</td><td class="stat-value">Digerir — propagación por nodos, base que rebrota. Perfil: control de mapa.</td></tr>
        <tr><td class="stat-label">Relojeros del Eco</td><td class="stat-value">Rebobinar — élite pesada, defensa reconfigurable. Perfil: calidad sobre cantidad.</td></tr>
        <tr><td class="stat-label">Procesión del Alba Falsa</td><td class="stat-value">Quemar — incursión veloz, defensa frágil. Perfil: tempo y riesgo.</td></tr>
      </table>
      <p>Cuatro razas producen <strong>6 cruces distintos</strong> (10 contando los espejos); sumado al plano defensivo propio y al mazo elegido, ningún duelo se repite. La <strong>Bandera de Comando</strong> (capítulo 1) es universal — misma regla para todos — pero cada ejército converge a su manera: la marea fluye, el Verdín brota hacia ella, las máquinas marchan, la Procesión corre.</p>
      <div class="note-box" style="border-left-color: var(--color-concept);">
        <strong>Recomendación de lanzamiento:</strong> la historia pide cuatro respuestas; el balance pide paciencia. Lanzar con <strong>Corte, Verdín y Procesión</strong> (atrición / control / tempo: el triángulo más legible) y reservar a los <strong>Relojeros</strong> como la primera raza de temporada — el perfil "pocas unidades enormes contra bases enteras" es el más delicado de balancear.
      </div>

      <h2>8.4 El Coro Olvidado</h2>
      <p>Algunos cronistas marginales sostienen que las cuatro respuestas al Gran Olvido no nacieron de cuatro pueblos, sino de cuatro heridas anteriores. No lo presentan como dogma, sino como un patrón incómodo: inscripciones partidas que comparten métrica, huesos marcados con runas demasiado antiguas, raíces que repiten nombres que ninguna boca viva aprendió. Un hallazgo sugiere que, antes de que el Canto Rúnico se quebrara, existió un orden celeste fracturado; nadie lo confirma, y quizá esa duda sea lo único que queda intacto.</p>

      <div class="note-box" style="border-left-color: var(--color-concept);">
        <strong>Uso narrativo:</strong> el Coro Olvidado no debe explicarse como verdad revelada. Funciona mejor como hilo opcional: rumores, reliquias contradictorias, escenas de campaña y textos de cartas que parecen conectarse solo cuando el jugador ya sospecha demasiado.
      </div>

      <ul>
        <li><strong>Corte Sepulcral — el Trono-Acta:</strong> en cámaras selladas bajo juzgados sin ciudad se han encontrado respaldos de trono cubiertos de uñas de escriba. Algunos dicen que pertenecieron a una presencia que jamás dejó de registrar nombres, incluso cuando ya no quedaba nadie para pronunciarlos. La Corte cree que archiva por deber histórico; un hallazgo sugiere que quizá heredó, degradada, la compulsión de ese escriba inmóvil.</li>
        <li><strong>El Verdín — la Raíz del Veneno Primero:</strong> ciertos hongos de las ruinas viejas crecen formando letras que no pertenecen a ningún alfabeto humano. Los boticarios prohibidos murmuran que algo cayó entre las raíces y enseñó secretos de savia, podredumbre y toxina antes de ser tragado por la tierra. Nadie sabe si el Verdín digiere por hambre natural o porque ese saber, vuelto salvaje, sigue buscando un cuerpo donde florecer.</li>
        <li><strong>Relojeros del Eco — las Ruedas que No Duermen:</strong> los artesanos más ancianos cuentan que algunas noches todas las máquinas marcan una hora que no existe. En ese silencio, dicen oír un mecanismo inmenso girando detrás del cielo, cubierto de miradas abiertas, incapaz de detenerse. Sus autómatas de cuerda serían apenas una imitación torpe y diminuta de aquella rotación, como si cada llave recordara una rueda mayor.</li>
        <li><strong>Procesión del Alba Falsa — el Primer Candil Caído:</strong> entre los peregrinos circula una canción que siempre pierde su último verso. Habla de una luz primera que descendió antes que el amanecer y dejó una estela de fuego azul donde tocó el mundo. Algunos creen que la Procesión camina hacia el alba prometida; otros temen que solo persiga la misma caída, repetida una y otra vez, confundiendo rescate con incendio.</li>
      </ul>

      <p>Si el Coro existió, su fractura podría ser la causa oculta del Gran Olvido. O quizá el Olvido inventó el Coro para llenar el hueco que dejó. En cualquier caso, ninguna raza posee la pieza completa: cada una carga un eco roto, lo defiende como identidad propia y mata por una memoria que tal vez nunca fue suya.</p>

      <h2>8.5 Símbolos de Doble Filo y Tierras de Costumbre</h2>
      <p>Los mismos cronistas que hablan del Coro Olvidado reúnen cuatro símbolos repetidos en sellos, canciones y restos de tótems quemados. Ninguno aparece completo. Cada copia contradice a la anterior, y nadie confirma si son señales de una verdad quebrada o trampas dejadas para quienes necesitan que la ruina tenga sentido.</p>

      <table class="stats-table">
        <tr><td class="stat-label">La Hoja del Vergel Cerrado</td><td class="stat-value">En los archivos de la <strong>Corte Sepulcral</strong> se dibuja como una espada clavada ante un jardín imposible. Algunos dicen que protege el vergel de los indignos, una ley final contra manos impuras. Otros leen lo contrario: no custodia la entrada, sino la salida, y el vergel está cercado para que nada vivo escape de su sentencia.</td></tr>
        <tr><td class="stat-label">La Sierpe de Savia Negra</td><td class="stat-value">En tablillas comidas por musgo, una serpiente susurra al oído de una raíz. Para unos, miente, envenena y corrompe toda memoria que toca. Para otros, abre los ojos de la tierra y enseña un saber verdadero que los señores antiguos prohibieron. El <strong>Verdín</strong> la reclama y la teme: raíz y veneno bajo la misma piel.</td></tr>
        <tr><td class="stat-label">La Brasa Encarnada</td><td class="stat-value">Aparece dentro de huesos, semillas, llaves y reliquias: una chispa atrapada en materia gastable. Una lectura la llama mancha que debe purgarse antes de que contamine al ejército. Otra la llama fragmento verdadero que solo se libera cuando el recipiente se rompe. Por eso algunos tótems de las cuatro razas arden, se quiebran o se consumen en batalla: gastar la pieza quizá apaga la falta, o quizá suelta lo que estaba preso.</td></tr>
        <tr><td class="stat-label">El Pastor sin Rostro</td><td class="stat-value">En los rumores del <strong>Coro Olvidado</strong> aparece una figura sin cara, rodeada de llaves y campanas mudas. Una versión lo nombra pastor: protege el orden para que el mundo no vuelva a caer. Otra lo acusa de carcelero: llama protección a la jaula y enseña a sus rebaños a agradecer los barrotes. No hay veredicto; solo versiones copiadas con pulso tembloroso.</td></tr>
      </table>

      <p>Estos símbolos también se pegan a lugares concretos, aunque conviene escribirlo sin equívoco: <strong>ninguna raza está atada a su territorio</strong>. Cada pueblo puede aparecer, combatir y levantar bases en cualquier tierra o mapa; el lugar es cultura, memoria y superstición, no jaula.</p>

      <ul>
        <li><strong>Corte Sepulcral:</strong> tribunales sepultados sin ciudad alrededor, salas de juicio donde nadie espera público y cámaras de acta bajo tierra. Allí los expedientes se apilan como tumbas verticales, y las sentencias se leen aunque el acusado lleve siglos sin nombre.</li>
        <li><strong>El Verdín:</strong> templos-jardín devorados por raíz y hongo, donde piedra y selva ya no se distinguen. Las columnas respiran humedad, los altares supuran savia oscura y cada paso parece pisar algo que todavía recuerda haber sido arquitectura.</li>
        <li><strong>Relojeros del Eco:</strong> talleres donde los relojes tartamudean la misma hora imposible y forjas de latón silenciosas. Sus barrios culturales no rugen: contienen la respiración, como si una campanada atrasada pudiera romper todos los cuerpos de cuerda.</li>
        <li><strong>Procesión del Alba Falsa:</strong> caminos, puentes y fronteras crepusculares mirando siempre a un horizonte que promete amanecer. Sus campamentos raramente parecen hogar; son pausas con lámparas, ruedas listas y canciones incompletas para seguir andando antes de que la luz admita su mentira.</li>
      </ul>

      <h2>8.6 Reliquias Sagradas y los Humanos que las Acompañan</h2>
      <p>Cada raza conserva reliquias que prueban origen, ley y destino. Los humanos cercanos a ellas ocupan lugares distintos: firma, cambio, oficio o marcha compartida.</p>

      <h3>Corte Sepulcral</h3>
      <ul>
        <li><strong>Reliquia sagrada — las Láminas del Nombre Enterrado:</strong> nacieron en el primer juicio bajo una ciudad hundida. La magistrada sin pulso Avarna copió en metal los nombres de muertos sin tumba, y cada nombre respondió con marca propia. Desde entonces prueban que la Corte puede llamar a declarar a quien perdió familia, voz y sepultura.</li>
        <li><strong>Reliquia sagrada — el Sello del Primer Pacto:</strong> es un anillo de acta negro, forjado para Irena Cal, primera notaria viva de una ciudad asolada por la plaga. Entre plazas llenas de cadáveres y herederos disputando casas vacías, Irena aceptó portar la voz legal de los muertos. El pacto selló que pudieran testificar a través de ella.</li>
        <li><strong>Relación humana — iguales/socios, los Notarios Vivos:</strong> no son sirvientes; son co-firmantes legales del pacto fundacional. Su palabra abre expedientes que ningún juez sepulcral inicia solo.</li>
      </ul>

      <h3>El Verdín</h3>
      <ul>
        <li><strong>Reliquia sagrada — la Piedra-que-Ve bajo Raíz:</strong> apareció en la garganta seca de Numa Brez, rastreadora enterrada viva para guiar a su aldea durante una sequía. Tres días después, las raíces abrieron la tierra y la piedra quedó donde estuvo su lengua. El Verdín la conserva porque tradujo el hambre del suelo en ruta.</li>
        <li><strong>Reliquia sagrada — el Primer Injerto:</strong> es un corazón vegetal conservado en resina húmeda. Perteneció a Tarek Solmo, jardinero humano herido por savia corrosiva al defender un templo-jardín; en vez de morir, su pecho brotó y latió con la espesura. Su transformación fue modelo de todos los injertos posteriores.</li>
        <li><strong>Relación humana — transformación liminal, los Injertados:</strong> no son sirvientes ni iguales completos. Están a medio camino de convertirse en Verdín: memoria humana y obediencia vegetal, ni una cosa ni la otra.</li>
      </ul>

      <h3>Relojeros del Eco</h3>
      <ul>
        <li><strong>Reliquia sagrada — el Orbe de la Falta Primera:</strong> lo ensambló Ardel Voss tras construir un autómata perfecto que no pudo levantarse porque carecía de deseo. Ardel encerró esa ausencia en vidrio y latón, y el orbe giró hacia la necesidad faltante de cada cuerpo cercano. Los Relojeros lo veneran porque enseñó que toda máquina necesita carencia para moverse.</li>
        <li><strong>Reliquia sagrada — la Llave Madre:</strong> fue la primera llave jamás forjada por los Relojeros. Nació del metal de una espada rota y de la última voluntad de Siran Mott, soldado moribundo que pidió cerrar la puerta tras sus compañeros. Al enfriarse, giró sola; toda cuerda técnica imita ese mandato final.</li>
        <li><strong>Relación humana — función/oficio, los Guardacuerda:</strong> son artesanos contratados para una labor técnica precisa. Ajustan tensión, aceite, memoria de resorte y secuencia de marcha; su vínculo es trabajo especializado.</li>
      </ul>

      <h3>Procesión del Alba Falsa</h3>
      <ul>
        <li><strong>Reliquia sagrada — el Filo del Primer Peregrino:</strong> perteneció a Odran Veil, primer caminante que abrió paso al horizonte cuando la noche no terminó. Cortó cadenas, ruedas hundidas y puertas de frontera hasta quedar mellado por los caminos que hizo nacer. La Procesión lo guarda porque cada marca señala una marcha contra la oscuridad quieta.</li>
        <li><strong>Reliquia sagrada — el Cuenco de las Cenizas Guardadas:</strong> contiene las cenizas de Mara Luen, primera Portalámparas. Mara creyó ver el alba tras una colina blanca y corrió con su lámpara levantada; al llegar, la luz la atravesó como incendio y solo quedaron cenizas en el cuenco de brasas. La Procesión lo venera porque un error luminoso también puede encender la marcha.</li>
        <li><strong>Relación humana — iguales/creyentes, los Portalámparas Menores:</strong> marchan como parte del mismo ejército y comparten promesa, hambre, riesgo y canto. No hay distinción de estatus cuando la columna avanza hacia el mismo amanecer imposible.</li>
      </ul>
    `
  }
];

// Claves de almacenamiento
const GDD_STORAGE_KEY = "clash_arena_gdd_db";

// Inicializar la base de datos de GDD
function getGddDatabase() {
  const stored = localStorage.getItem(GDD_STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(GDD_STORAGE_KEY, JSON.stringify(DEFAULT_GDD_DATABASE));
    return DEFAULT_GDD_DATABASE;
  }
  try {
    return JSON.parse(stored);
  } catch (e) {
    console.error("Error al leer la base de datos del GDD de localStorage, restaurando valores por defecto.", e);
    return DEFAULT_GDD_DATABASE;
  }
}

// Guardar base de datos de GDD
function saveGddDatabase(db) {
  localStorage.setItem(GDD_STORAGE_KEY, JSON.stringify(db));
}

// Agregar un nuevo capítulo a la base de datos
function addChapterToDatabase(chapter) {
  const db = getGddDatabase();
  if (!chapter.id) {
    chapter.id = `chapter_${Date.now()}`;
  }
  db.push(chapter);
  saveGddDatabase(db);
  return db;
}

// Actualizar un capítulo existente
function updateChapterInDatabase(updatedChapter) {
  let db = getGddDatabase();
  db = db.map(ch => ch.id === updatedChapter.id ? updatedChapter : ch);
  saveGddDatabase(db);
  return db;
}

// Eliminar un capítulo por ID
function deleteChapterFromDatabase(id) {
  let db = getGddDatabase();
  db = db.filter(ch => ch.id !== id);
  saveGddDatabase(db);
  return db;
}

// Restaurar GDD inicial
function resetGddDatabaseToDefault() {
  localStorage.setItem(GDD_STORAGE_KEY, JSON.stringify(DEFAULT_GDD_DATABASE));
  return DEFAULT_GDD_DATABASE;
}
