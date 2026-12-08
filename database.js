// Base de datos del GDD - The Great Oblivion (Versión de Alta Fidelidad Gráfica y Técnica)
const DEFAULT_GDD_DATABASE = [
  {
    id: "vision_general",
    title: "1. Visión General y Concepto",
    category: "concept",
    summary: "Un RTS 1v1 de 5 a 10 minutos en mapa isométrico abierto con niebla de guerra: escuadras, un héroe que sube de nivel, la economía de la Red del Canto, campamentos del Olvido y reliquias. Móvil primero, con paridad de mouse.",
    content: `
      <h2>1.1 Resumen del Proyecto</h2>
      <p><strong>The Great Oblivion</strong> (el prototipo jugable se llama <em>The Great Oblivion</em>, por el Gran Olvido del capítulo 8) es un juego de estrategia en tiempo real 1v1. Cada jugador elige una esquina de un mapa isométrico abierto, explora bajo niebla de guerra, captura Pozos de Ceniza, extiende su <strong>Red del Canto</strong> para escalar de nivel, comanda escuadras de combate y lleva a un <strong>héroe que sube de nivel</strong> a limpiar campamentos del Olvido y a recoger reliquias. Gana quien destruye la base rival; si nadie lo logra, el Olvido erosiona ambas bases y desempata. Las partidas duran entre <strong>5 y 10 minutos</strong>.</p>

      <div class="note-box" style="border-left-color: var(--color-concept);">
        <strong>Estética Visual:</strong> El juego se enmarca en la <em>Fantasía Oscura y Rúnica</em>. El mapa es una isla orgánica de terrazas y acantilados rodeada por el Olvido —el mundo des-escrito, dibujado como bruma y vacío—, con ruinas góticas, ríos de fuego azul y facciones que interpretan la ruina con sus propios rituales y runas.
      </div>

      <h2>1.2 La Problemática y la Solución</h2>
      <p>Un RTS tradicional exige seleccionar unidades una por una, construir bases y microgestionar sin pausa: inviable en una pantalla táctil. La solución es repartir el control en capas que caben en un pulgar y siguen siendo profundas con un mouse:</p>
      <ul>
        <li><strong>Pides tropas con una carta:</strong> tocar una carta despliega una escuadra junto a tu base (o junto a una Piedra de Canto conectada). No hay que apuntar al mapa ni construir edificios de producción.</li>
        <li><strong>Diriges con pocos grupos:</strong> tu ejército se organiza en <strong>Grupo I, Grupo II y el Héroe</strong>. Con un toque eliges un grupo y con otro le das una orden: avanzar peleando, atacar un objetivo, defender un punto o moverte sin pelear.</li>
        <li><strong>Las escuadras resuelven el combate:</strong> cada escuadra se mueve y pelea como una sola unidad con figuras visibles que caen al perder vida. Pathfinding por campos de flujo y selección de objetivos determinista (ver capítulo 3).</li>
        <li><strong>El mapa te obliga a decidir:</strong> la economía depende de pozos repartidos por el mapa. Para crecer hay que explorar, limpiar campamentos y defender territorio.</li>
      </ul>

      <div class="note-box" style="border-left-color: var(--color-roadmap);">
        <strong>Evolución del diseño:</strong> las primeras versiones de esta Biblia proponían una base pre-construida, una Bandera de Comando única, Tótems consumibles, un carril fijo y duelos de 3 minutos. El prototipo jugable los reemplazó por mapa abierto con niebla, grupos y órdenes, reliquias del héroe y la Red del Canto, porque resultaban más divertidos de controlar y de ver. Los capítulos 4 y 6 ya se actualizaron al juego actual (decisión del 2026-12-08).
      </div>

      <h2>1.3 Pilares de Diseño</h2>
      <ul>
        <li><strong>Diversión Ante Todo:</strong> cada mecánica se valida contra una pregunta: ¿hace la partida más divertida? Si una capa de complejidad no aporta diversión táctica, se corta.</li>
        <li><strong>Pelear por el Mapa:</strong> la economía obliga a salir de la base. Los pozos, las Piedras de Canto y los campamentos neutrales crean frentes distintos en cada partida; el rush temprano no gana solo.</li>
        <li><strong>Mirar una Pelea ya es Divertido:</strong> escuadras con figuras, proyectiles visibles, embestidas, impactos y caídas. El combate se lee y se disfruta aunque no se micromaneje.</li>
        <li><strong>El Héroe al Frente:</strong> el héroe gana experiencia, aprende tres habilidades (niveles 1, 3 y 5), equipa hasta dos reliquias y abre el mapa. Llevarlo al frente es una apuesta real: si cae, tarda en volver.</li>
        <li><strong>Fácil de Controlar, Profundo de Dominar:</strong> un toque para pedir tropas, un toque para ordenar. La profundidad sale de qué grupo va adónde, cuándo reforzar y qué pozo defender.</li>
        <li><strong>Identidad Propia:</strong> la estrategia se inspira en la tradición RTS —héroe y neutrales de <em>Warcraft 3</em>; escuadras, puntos estratégicos y tecnología por territorio de <em>Dawn of War</em>— pero nunca se toman nombres, unidades ni estética. Todo nombre, unidad y efecto sale de esta Biblia.</li>
        <li><strong>Cada Función Sirve a una Motivación:</strong> antes de construir algo se nombra qué motivación del jugador atiende (acción, maestría, logro, inmersión, creatividad o social). El capítulo 9 recoge el mapa de motivaciones, qué perfiles cubre cada modo y qué huecos quedan.</li>
        <li><strong>Comodidad y Coherencia Visual:</strong> el arte busca sentirse cómodo y coherente, no realista ni deslumbrante: un solo estilo propio aplicado a todo lo que se ve en pantalla (ver 5.5).</li>
        <li><strong>Móvil Primero, Mouse al Mismo Nivel:</strong> los controles se diseñan para táctil en horizontal; en PC el mouse ofrece exactamente las mismas acciones (clic derecho o mantener para mover, borde de pantalla para desplazar la cámara).</li>
      </ul>

      <h2>1.4 Público Objetivo</h2>
      <p>Dos audiencias que convergen: veteranos de los RTS clásicos que extrañan la cultura competitiva, el héroe y el control del mapa pero juegan hoy en el móvil, y jugadores de <strong>Clash of Clans / Clash Royale</strong> que dominan el lenguaje táctil y buscan una ambientación más madura, oscura y gótica con mayor profundidad táctica.</p>

      <h2>1.5 Plataforma y Estado</h2>
      <p>El juego se desarrolla como aplicación web (Phaser 4 + TypeScript + Vite) y se empaquetará para Android con Capacitor; ver capítulo 5. Hoy se juega 1v1 contra una IA que obedece las mismas reglas que el jugador (misma economía, misma niebla, mismo despliegue). Facciones jugables: <strong>Corte Sepulcral</strong> y <strong>Procesión del Alba Falsa</strong>; el Verdín y los Relojeros del Eco son las próximas facciones. La campaña tiene hoy dos actos (Corte y Procesión) y el capítulo 9 explica a qué tipo de jugador sirve cada parte del juego.</p>
    `
  },
  {
    id: "bucle_principal",
    title: "2. Bucle de Juego Principal (Core Loop)",
    category: "gameplay",
    summary: "Ciclo de una partida (esquina, niebla, pozos, Red del Canto), economía de Cenizas, control del ejército con Grupo I/II y héroe, refuerzos, tope de población, veteranía, héroe con niveles, campamentos del Olvido y reliquias.",
    content: `
      <h2>2.1 El Ciclo de una Partida</h2>
      <p>Una partida de 5 a 10 minutos recorre tres fases que se solapan: elegir esquina y explorar, expandir la Red del Canto peleando por el mapa, y cerrar la partida destruyendo la base rival antes de que el Olvido lo decida:</p>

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
          <rect x="35" y="35" width="100" height="50" rx="8" fill="url(#g-purple)" stroke="rgba(255,255,255,0.2)" stroke-width="1.5"/>
          <text x="85" y="65" fill="#fff" font-size="9" text-anchor="middle" font-family="'Outfit', sans-serif" font-weight="bold">1. ESQUINA Y NIEBLA</text>

          <path d="M 135 60 L 170 60" fill="none" stroke="#64748b" stroke-width="2"/>

          <rect x="185" y="35" width="130" height="50" rx="8" fill="url(#g-cyan)" stroke="rgba(255,255,255,0.2)" stroke-width="1.5"/>
          <text x="250" y="65" fill="#fff" font-size="9" text-anchor="middle" font-family="'Outfit', sans-serif" font-weight="bold">2. POZOS Y RED DEL CANTO</text>

          <path d="M 315 60 L 350 60" fill="none" stroke="#64748b" stroke-width="2"/>

          <rect x="365" y="35" width="100" height="50" rx="8" fill="url(#g-pink)" stroke="rgba(255,255,255,0.2)" stroke-width="1.5"/>
          <text x="415" y="65" fill="#fff" font-size="9" text-anchor="middle" font-family="'Outfit', sans-serif" font-weight="bold">3. DESTRUIR LA BASE</text>

          <path d="M 415 85 L 415 100 A 10 10 0 0 1 405 110 L 95 110 A 10 10 0 0 1 85 100 L 85 85" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="4 4"/>
        </svg>
      </div>

      <ul>
        <li><strong>Inicio:</strong> eliges una de las cuatro esquinas del mapa; la IA toma otra al azar y no se revela. Empiezas con 5 Cenizas, tu héroe y una escuadra inicial junto a la base. No sabes dónde está el rival: tienes que explorar.</li>
        <li><strong>Medio:</strong> capturas pozos, construyes Piedras de Canto, subes el nivel del Canto, desbloqueas la cuarta carta y amplías el tope de población. El héroe limpia campamentos para abrir pozos y se equipa con reliquias.</li>
        <li><strong>Final:</strong> con la base rival localizada, un ejército suficiente y el rival debilitado, asaltas. Si la partida se estanca, el Olvido erosiona ambas bases desde el minuto 7:00 (ver capítulo 3).</li>
      </ul>

      <h2>2.2 Economía: Cenizas y Pozos de Ceniza</h2>
      <p>El único recurso es la <strong>Ceniza</strong>, que se gasta en cartas de tropa, en Piedras de Canto y en refuerzos. Se genera de forma pasiva y crece al capturar territorio:</p>
      <table class="stats-table">
        <tr><td class="stat-label">Ingreso base</td><td class="stat-value">1 Ceniza por segundo, desde el segundo cero; la partida empieza con 5 Cenizas.</td></tr>
        <tr><td class="stat-label">Pozos de Ceniza</td><td class="stat-value">9 pozos simétricos: el centro (en una cuenca baja y expuesta), cuatro laterales y cuatro diagonales (en mesetas defendibles). Capturar uno exige tener unidades solas en su radio de 2,5 celdas durante 14 segundos, y que ningún campamento neutral siga vivo allí. Cada pozo propio suma 0,35 Cenizas por segundo.</td></tr>
        <tr><td class="stat-label">Piedra de Canto</td><td class="stat-value">Estructura que se construye sobre un pozo propio (4 Cenizas, 1.800 de vida, atacable). Triplica el ingreso de ese pozo y otorga visión de 7 celdas.</td></tr>
        <tr><td class="stat-label">Reclutamiento</td><td class="stat-value">Cada carta tiene un costo en Cenizas y un tiempo mínimo entre despliegues de la facción (1,5 s la Corte, 0,5 s la Procesión). La mano muestra 4 cartas más la siguiente.</td></tr>
      </table>

      <div class="note-box" style="border-left-color: var(--color-concept);">
        <strong>Lore de la economía:</strong> los pozos son memoria cruda del mundo; las Piedras de Canto reescriben una línea del Canto Rúnico quebrado. Reescribir el Canto es la economía.
      </div>

      <h2>2.3 La Red del Canto y sus Niveles</h2>
      <p>Una Piedra de Canto está <strong>conectada</strong> si existe una cadena de piedras propias, separadas como máximo 22 celdas entre sí, que llega hasta la base. Solo las piedras conectadas cuentan para el nivel del Canto, y destruir una piedra intermedia corta la red y puede bajar el nivel.</p>
      <table class="stats-table">
        <tr><td class="stat-label">Canto 1</td><td class="stat-value">Base (0 piedras conectadas). Tres cartas por facción, tope de 8 escuadras.</td></tr>
        <tr><td class="stat-label">Canto 2</td><td class="stat-value">2 piedras conectadas. Desbloquea la <strong>cuarta carta</strong> de cada facción (Gólem de Lápidas, Penitente de la Brasa), las escuadras nuevas nacen con +10% de vida y el tope sube a 12 escuadras.</td></tr>
        <tr><td class="stat-label">Canto 3</td><td class="stat-value">4 piedras conectadas. Todo el daño del equipo +10%, la Nova del héroe de la Corte golpea 1,5 veces más fuerte y el tope sube a 16 escuadras.</td></tr>
      </table>

      <h2>2.4 Control del Ejército</h2>
      <h3>Grupos y selección</h3>
      <p>Cada escuadra pertenece al <strong>Grupo I</strong> o al <strong>Grupo II</strong>; el héroe es su propio grupo. Los botones grandes Héroe, Grupo I, Grupo II y Todos seleccionan con un toque; un doble toque lleva la cámara al centro del grupo. También puedes tocar una escuadra propia para seleccionarla sola. Las escuadras nuevas entran al grupo seleccionado (Grupo I por defecto).</p>
      <h3>Órdenes</h3>
      <table class="stats-table">
        <tr><td class="stat-label">Atacar-mover</td><td class="stat-value">Tocar suelo: avanzar peleando con lo que se encuentre y quedarse defendiendo el destino.</td></tr>
        <tr><td class="stat-label">Foco</td><td class="stat-value">Tocar un enemigo (unidad, base, piedra o criatura): atacarlo hasta destruirlo y luego quedarse.</td></tr>
        <tr><td class="stat-label">Guardia</td><td class="stat-value">Tocar un pozo o una piedra propia: patrullar a su alrededor (radio de 4 celdas) y defenderlo.</td></tr>
        <tr><td class="stat-label">Mover</td><td class="stat-value">Mantener apretado o clic derecho sobre el suelo: desplazamiento forzado, sin pelear por el camino.</td></tr>
      </table>
      <h3>Despliegue, refuerzo y población</h3>
      <ul>
        <li><strong>Despliegue:</strong> tocar una carta coloca la escuadra junto a la base, o junto a la Piedra de Canto conectada más cercana al grupo seleccionado, y la suma a ese grupo.</li>
        <li><strong>Reforzar:</strong> una escuadra con figuras perdidas, a 8 celdas o menos de la base o de una piedra conectada, repone una figura por (costo de la carta ÷ tamaño de la escuadra, redondeado hacia arriba). Con la escuadra seleccionada aparece el botón Reforzar.</li>
        <li><strong>Tope de población:</strong> 8, 12 o 16 escuadras según el nivel del Canto. Los héroes y las escuadras de esqueletos invocadas no cuentan (esqueletos: máximo 4 escuadras libres).</li>
        <li><strong>Veteranía:</strong> una escuadra sube de rango a las 3, 8 y 15 bajas (I, II y III); cada rango da +8% de daño y +5% de vida.</li>
        <li><strong>Cámara:</strong> seguir al grupo seleccionado, viajes suaves al saltar a un grupo o al minimapa, desplazamiento por borde con el mouse, y rotación con Q/E o con dos dedos (se imanta a múltiplos de 45°).</li>
      </ul>

      <h2>2.5 El Héroe</h2>
      <p>Cada facción tiene un héroe único: <strong>La Gran Archivista</strong> (Corte) y <strong>La Penitente del Último Recuerdo</strong> (Procesión). Es una unidad individual, no cuenta para el tope de población y se ordena como su propio grupo.</p>
      <ul>
        <li><strong>Experiencia y nivel:</strong> gana experiencia por bajas enemigas y de neutrales a 9 celdas o menos, por limpiar campamentos y, mucho más, por abatir al héroe rival. Sube hasta el nivel 5 (100, 200, 350 y 550 puntos entre niveles). Cada nivel añade +20% de vida, +12% de daño y +8% de poder de habilidad.</li>
        <li><strong>Habilidades:</strong> una nueva en los niveles 1, 3 y 5. Corte: Nova del Archivo, Sellar Zona, Expediente Mayor. Procesión: Brasa del Recuerdo, Carrera del Alba, Último Recuerdo (detalle en el capítulo 7).</li>
        <li><strong>Caída y regreso:</strong> si muere, reaparece en la base tras 10 segundos más 5 por nivel. Cerca de su base se cura un 5% de su vida por segundo.</li>
        <li><strong>Reliquias:</strong> equipa hasta 2, recogidas al pisarlas.</li>
      </ul>

      <h2>2.6 Campamentos del Olvido y Reliquias</h2>
      <p>Cada pozo nace custodiado por un <strong>campamento de criaturas del Olvido</strong> que ataca a ambos bandos, no persigue más allá de 6 celdas de su puesto y se regenera si no hay enemigos cerca. Hay que limpiarlo para capturar el pozo, así que el héroe y el ejército son quienes abren el mapa. La fuerza depende de la distancia del pozo a la base ocupada más cercana:</p>
      <table class="stats-table">
        <tr><td class="stat-label">Nivel 1 (cerca)</td><td class="stat-value">3 Ecos Sin Nombre. Experiencia de campamento: 25. Suelta una reliquia el 75% de las veces (siempre de nivel 1).</td></tr>
        <tr><td class="stat-label">Nivel 2 (medio)</td><td class="stat-value">2 Ecos Sin Nombre y 2 Voces Sin Cuerpo. Experiencia: 60. Siempre suelta reliquia: la mitad de las veces de nivel 2 y el resto de nivel 1.</td></tr>
        <tr><td class="stat-label">Nivel 3 (lejos)</td><td class="stat-value">2 Guardianes Des-escritos y 2 Voces Sin Cuerpo. Experiencia: 120. Siempre suelta reliquia: 60% de nivel 3 y el resto de nivel 2.</td></tr>
      </table>
      <p>Las <strong>reliquias</strong> tienen efectos numéricos simples (más vida, daño del héroe, aura de daño y curación en área) y se describen en el capítulo 7. Encadenan el ciclo: limpiar el campamento abre el pozo, el pozo permite la Piedra de Canto y la piedra sube el nivel del Canto.</p>

      <h2>2.7 Colección y Progresión (Planificado)</h2>
      <p>La progresión de largo plazo —colección de cartas, mejoras permanentes y rangos— no está implementada en el prototipo. La intención de diseño es que la complejidad se desbloquee de forma gradual (más cartas, facciones y reliquias) sin saturar los primeros duelos, y que cualquier recompensa afecte a la variedad y no a la potencia básica de un duelo 1v1.</p>
    `
  },
  {
    id: "pvp_combate",
    title: "3. Sistema Multijugador (PvP)",
    category: "pvp_pve",
    summary: "Reglas del 1v1: mapa de 64x64 con terrazas, esquinas y niebla, visión y altura, zonas de despliegue, selección de objetivos, pathfinding, el Olvido como desempate, empate y la IA rival que juega con las mismas reglas.",
    content: `
      <h2>3.1 Reglas del Enfrentamiento 1v1</h2>
      <p>El mapa es una isla orgánica dentro de una grilla de 64 x 64 celdas, con simetría rotacional de cuatro: sirve cualquier esquina de inicio. Las cuatro esquinas son los puntos de inicio, y fuera de la isla comienza el Olvido, que se dibuja como bruma y vacío.</p>

      <div class="note-box" style="border-left-color: var(--color-pvp);">
        <strong>Elección de Esquina:</strong> al empezar se muestran las cuatro esquinas y tocas una. La IA elige otra al azar y no se revela: debes encontrar su base explorando.
      </div>

      <div class="note-box" style="border-left-color: var(--color-pvp);">
        <strong>Niebla de Guerra:</strong> cada celda es inexplorada (negra), explorada (atenuada; se recuerdan el terreno y las bases vistas) o visible. La visión por defecto es de 6 celdas; Ballestera Espectral y Corredora de Antorcha ven 8; la base 7; un pozo propio 4 y una Piedra de Canto 7. Solo puedes elegir como objetivo a lo que tu equipo ve, y la IA obedece lo mismo. El minimapa muestra la niebla, los pozos y las unidades visibles.
      </div>

      <div class="note-box" style="border-left-color: var(--color-pvp);">
        <strong>Terreno y Altura:</strong> el terreno tiene 4 niveles en terrazas separados por acantilados que solo se cruzan por rampas. Atacar a un objetivo más bajo hace +25% de daño; disparar a distancia cuesta arriba hace -25%. Cada nivel de altura suma 1 a la visión del que mira, y desde abajo no se ve la meseta (solo a 2 celdas o menos). Las bases están en mesetas de nivel 2 con una rampa principal y otra secundaria: las rampas son pasos que se defienden y se emboscan.
      </div>

      <div class="note-box" style="border-left-color: var(--color-pvp);">
        <strong>Sin Refugio Pasivo:</strong> el enfrentamiento es simultáneo. Quedarte quieto no detiene al rival ni la economía de su Red del Canto; el reloj del Olvido corre para ambos, así que turtlear no garantiza un empate seguro.
      </div>

      <h2>3.2 Zonas de Despliegue</h2>
      <p>Una carta despliega su escuadra junto a tu base o junto a la Piedra de Canto conectada más cercana al grupo seleccionado, sin necesidad de apuntar. Para tests y para la IA existe el despliegue con coordenadas, que solo se acepta en zonas válidas: un círculo de 6 celdas alrededor de la base y uno de 3,5 alrededor de cada pozo propio. Capturar y conectar territorio es la forma de abrir frentes nuevos.</p>

      <h2>3.3 IA de Unidades: Selección de Objetivos (Targeting)</h2>
      <p>El comportamiento de las escuadras sigue reglas deterministas que el jugador puede aprovechar:</p>
      <ul>
        <li><strong>Prioridad por Rol:</strong> la mayoría de las escuadras buscan el objetivo visible más cercano (unidades o estructuras). Los <em>Incursores de Alba</em> solo atacan estructuras e ignoran a las unidades hasta destruirlas.</li>
        <li><strong>Umbral de Detección:</strong> mientras avanzan o guardan, las escuadras enfrentan a los enemigos visibles dentro de su radio de detección (tres veces su alcance, con un mínimo de 4 celdas). Si el objetivo desaparece o muere, reevalúan el siguiente más cercano.</li>
        <li><strong>Órdenes que cambian la prioridad:</strong> <em>Foco</em> fija un objetivo hasta destruirlo; <em>Mover</em> ignora el combate hasta llegar; <em>Guardia</em> y <em>Atacar-mover</em> pelean con lo que aparezca.</li>
        <li><strong>Ventajas de armadura:</strong> cada unidad tiene un multiplicador de daño contra armadura ligera, pesada y estructuras (por ejemplo, la Ballestera hace 1,2 contra ligeras y 0,7 contra pesadas).</li>
        <li><strong>Defensa de Base:</strong> la base dispara a los enemigos que se acerquen a 6,5 celdas (55 de daño por segundo) y tiene 14.000 de vida. Los pozos y las piedras propias no disparan, pero sí otorgan visión.</li>
        <li><strong>Neutrales:</strong> las criaturas del Olvido atacan a quien se acerque a 5 celdas de su puesto y vuelven a casa si se alejan más de 6.</li>
      </ul>

      <h2>3.4 Navegación y Evitación de Obstáculos (Pathfinding)</h2>
      <ul>
        <li><strong>Campos de Flujo:</strong> las rutas se calculan con campos de flujo por destino, con caché, que respetan acantilados, rampas, obstáculos y el borde de la isla. Las unidades leen el vector bajo sus pies y avanzan sin ejecutar A* en cada tick.</li>
        <li><strong>Fuerzas de Separación:</strong> una separación local evita que las escuadras se solapen y deja que los ejércitos fluyan alrededor de ruinas y por las rampas.</li>
        <li><strong>Sin Unidades Aéreas por Ahora:</strong> todas las escuadras actuales son terrestres.</li>
      </ul>

      <h2>3.5 Condiciones de Victoria, el Olvido y el Empate</h2>
      <ul>
        <li><strong>Victoria:</strong> destruir la base enemiga (14.000 de vida).</li>
        <li><strong>El Olvido como desempate:</strong> a los 7 minutos (420 s) el Olvido empieza a erosionar <em>ambas</em> bases por igual, un 1,2% de su vida máxima por segundo. La base con menos vida cae primero, de modo que lo que cuenta es haber dañado más al rival y haber protegido la propia. Con las bases enteras, el Olvido las derriba en unos 83 segundos, de modo que la partida no puede estancarse más allá de unos 8 minutos y medio; el objetivo de duración sigue siendo de 5 a 10 minutos y el banco de pruebas mide una media de 6:00 a 8:30.</li>
        <li><strong>Empate:</strong> si ambas bases caen en el mismo instante, la partida es un empate; ningún bando se lleva la victoria.</li>
      </ul>

      <h2>3.6 La IA Rival</h2>
      <p>La IA usa la misma economía, la misma niebla y las mismas zonas de despliegue que el jugador, sin ingresos extra. Sus estados son explorar (con unidades rápidas), capturar pozos, limpiar campamentos con su héroe, construir Piedras de Canto, defender (si ve amenazas cerca de su base, pozos o piedras) y atacar en oleadas cuando su ejército supera un umbral y no antes de los 4 minutos y 30 segundos. Su héroe se retira por debajo del 30% de vida y vuelve por encima del 80%. El objetivo de balance es que gane entre el 35% y el 65% de las partidas contra el jugador del banco de pruebas.</p>
    `
  },
  {
    id: "pve_campana",
    title: "4. Modo Campaña (PvE)",
    category: "pvp_pve",
    summary: "Campaña PvE en cuatro actos: Acto I Corte Sepulcral y Acto II Procesión del Alba Falsa (construidos, seis misiones cada uno, con jefes y actas); Acto III Verdín y Acto IV Relojeros del Eco (planificados).",
    content: `
      <h2>4.1 Campaña: "Las Tierras Baldías del Caos"</h2>
      <p>La campaña PvE conserva las <strong>Tierras Baldías del Caos</strong> como marco general: una franja de ruinas donde los cuatro pueblos del capítulo 8 dejaron fortalezas, reliquias y errores que todavía combaten. Cada acto enseña al jugador a leer una facción distinta, con mapas propios, jefes de arena completa y actas (fragmentos de historia) escondidas en la niebla. Hoy están construidos los <strong>Actos I y II</strong>, seis misiones cada uno; los Actos III y IV están planificados.</p>

      <table class="stats-table">
        <tr><td class="stat-label">Acto I — Corte Sepulcral</td><td class="stat-value">Construido. Juegas con la Corte contra la Procesión (y, en la misión final, contra el Rey de las Cenizas). Seis misiones, una mecánica nueva cada una.</td></tr>
        <tr><td class="stat-label">Acto II — Procesión del Alba Falsa</td><td class="stat-value">Construido. Juegas con la Procesión contra la Corte. Seis misiones que ponen el tempo, el riesgo y el fuego azul en el centro; cierra con La Sombra del Alba.</td></tr>
        <tr><td class="stat-label">Acto III — El Verdín</td><td class="stat-value">Planificado. Depende de que exista la facción jugable.</td></tr>
        <tr><td class="stat-label">Acto IV — Relojeros del Eco</td><td class="stat-value">Planificado. Depende de que exista la facción jugable.</td></tr>
      </table>

      <div class="note-box" style="border-left-color: var(--color-pvp);">
        <strong>Orden de los actos (decisión del 2026-12-08):</strong> las versiones anteriores de esta Biblia ponían al Verdín en el Acto II y a la Procesión en el Acto IV. El juego construyó la Procesión como Acto II, y ese orden queda como canon. El Verdín pasa al Acto III y los Relojeros al Acto IV.
      </div>

      <h3>Acto I — Corte Sepulcral</h3>
      <p>El jugador entra en tribunales hundidos y cámaras de acta donde la muerte no interrumpe ningún proceso. El jefe es <strong>El Rey de las Cenizas</strong> (9.000 de vida), antiguo juez que se condenó a sí mismo a archivar para siempre. No gobierna como monarca, sino como sentencia ambulante: un eco corrompido de la obsesión de la Corte por registrar, sellar y preservar. Sus salas dejan rastros de un escriba inmóvil que quizá precede a la propia Corte, un guiño al rumor del Coro sin confirmarlo.</p>
      <table class="stats-table">
        <tr><td class="stat-label">1. El Primer Expediente</td><td class="stat-value">Héroe solo, niebla de guerra y niveles de héroe.</td></tr>
        <tr><td class="stat-label">2. Pozos del Silencio</td><td class="stat-value">Captura y sostén de pozos, Red del Canto y dos grupos de ejército.</td></tr>
        <tr><td class="stat-label">3. Muro de Nombres</td><td class="stat-value">Defensa de reliquia por capas con estructuras y oleadas.</td></tr>
        <tr><td class="stat-label">4. Procesión de Sombras</td><td class="stat-value">Exploración en niebla densa con mazo fijo y contrajuego a señuelos.</td></tr>
        <tr><td class="stat-label">5. El Reloj del Olvido</td><td class="stat-value">Escolta bajo presión: ventanas de tiempo y erosión del Olvido.</td></tr>
        <tr><td class="stat-label">6. El Rey de las Cenizas</td><td class="stat-value">Jefe multifase: cortar la red de piedras que lo protege, resistir la marea de expedientes y rematar al Rey desatado.</td></tr>
      </table>

      <h3>Acto II — Procesión del Alba Falsa</h3>
      <p>Caminos crepusculares, campamentos con lámparas y horizontes que prometen amanecer sin cumplirlo. Juegas con la Penitente del Último Recuerdo. El jefe es <strong>la Sombra del Alba</strong> (40.000 de vida), un eco que nunca dejó de arder: no persigue al jugador, lo empuja hacia una luz que consume. Su arena conserva brasas rituales ligadas al <em>Cuenco de las Cenizas Guardadas</em> de Mara Luen, como si aquella primera carrera hubiera quedado repitiéndose en la frontera del mundo.</p>
      <table class="stats-table">
        <tr><td class="stat-label">1. La Primera Brasa</td><td class="stat-value">Incursión veloz: Incursores contra estructuras y el Último Recuerdo de la heroína.</td></tr>
        <tr><td class="stat-label">2. Lámparas del Camino</td><td class="stat-value">Encender lámparas manteniendo una escuadra en cada punto, con patrullas enemigas.</td></tr>
        <tr><td class="stat-label">3. El Último Instante</td><td class="stat-value">Defensa con Lámparas Señuelo y Piras de Vigilia contra oleadas a campanada.</td></tr>
        <tr><td class="stat-label">4. Ríos de Fuego Azul</td><td class="stat-value">Marcha con fuegos azules intermitentes: cruzar a tiempo y no quedarse atrás.</td></tr>
        <tr><td class="stat-label">5. La Cadena de Pozos</td><td class="stat-value">Cadena ordenada de pozos: capturar en secuencia, sostener y repartir el ejército.</td></tr>
        <tr><td class="stat-label">6. La Sombra del Alba</td><td class="stat-value">Jefe multifase: apagar los braseros rodeados de fuego azul, derribar el Faro antes de que llegue la falsa aurora y avanzar contra la Sombra desatada, que quema a toda escuadra rezagada.</td></tr>
      </table>

      <h3>Objetivos y actas</h3>
      <p>Cada misión tiene objetivos principales y opcionales (por ejemplo, que el héroe no muera, levantar tres estructuras, despejar campamentos, alcanzar un nivel del Canto o leer un acta). Las <strong>actas</strong> son fragmentos de historia escondidos en la niebla: recogerlas es opcional y es la principal vía de lore. Las misiones pueden perderse por muerte del héroe, pérdida del convoy o por agotar el reloj de una fase del jefe. Las estrellas por misión, los modificadores de desafío y las medallas persistentes están planificados (ver capítulo 9).</p>

      <h3>Acto III — El Verdín (planificado)</h3>
      <p>Los templos-jardín aparecen cubiertos de liquen, raíces y piedra blanda. El jefe previsto es <strong>la Espora Madre</strong>, primer nodo del que brotaron todas las Criaturas-Nodo, ahora descomunal, feral y hambrienta de mapa. Su cuerpo recuerda una versión salvaje del milagro que hizo posible el Primer Injerto: la vida no sana una herida, la convierte en patrón reproducible.</p>
      <ul>
        <li><strong>Jefe:</strong> la Espora Madre planta nodos que regeneran defensas y expulsan nubes tóxicas si el jugador no los poda rápido.</li>
        <li><strong>Defensa de reliquia:</strong> defender un corazón vegetal sellado en resina mientras oleadas de esporas intentan germinar encima de la reliquia.</li>
        <li><strong>Puzzle:</strong> cenizas limitadas para cortar rutas de propagación, quemar raíces clave y aislar una torre antes de que rebrote.</li>
      </ul>

      <h3>Acto IV — Relojeros del Eco (planificado)</h3>
      <p>El acto transcurre en talleres donde los relojes tartamudean y cada puerta parece cerrarse un segundo tarde. El jefe previsto es <strong>el Regente de Cuerda Rota</strong>, autómata colosal cuyo resorte principal nunca terminó de darse cuerda. Avanza con un movimiento eterno, casi completo, siempre a punto de obedecer una orden final. Las ranuras de su pecho tienen la forma de una llave ausente, evocando la Llave Madre de Siran Mott sin convertirla en explicación directa.</p>
      <ul>
        <li><strong>Jefe:</strong> el Regente rebobina daño reciente, adelanta oleadas y congela tropas dentro de campanadas incompletas.</li>
        <li><strong>Defensa de reliquia:</strong> proteger un mecanismo central ante oleadas cronometradas que llegan por turnos exactos, con ventanas breves para reparar.</li>
        <li><strong>Puzzle:</strong> resolver secuencias de despliegue por ritmo: una carta antes de tiempo activa trampas, una tarde deja girar la muralla.</li>
      </ul>
    `
  },
  {
    id: "pila_tecnologica",
    title: "5. Pila Tecnológica y Arquitectura",
    category: "tech",
    summary: "Pila web (Phaser 4, TypeScript, Vite, Vitest; Capacitor para móvil), separación sim/view, pruebas, por qué reemplazó a Unity, dirección de arte 2.5D procedural y boceto del multijugador futuro.",
    content: `
      <h2>5.1 Pila Tecnológica Actual</h2>
      <p>El juego se desarrolla como aplicación web en el directorio <em>web/</em> del repositorio del juego. Todo es texto: se itera al instante y se verifica jugando en el navegador.</p>

      <table class="stats-table">
        <tr>
          <td class="stat-label">Motor y Render</td>
          <td class="stat-value"><strong>Phaser 4</strong> (WebGL) con <strong>TypeScript</strong>. Proyección isométrica 2.5D con cámara orbital, sin assets externos: terreno, unidades y efectos se generan de forma procedural.</td>
        </tr>
        <tr>
          <td class="stat-label">Herramientas</td>
          <td class="stat-value"><strong>Vite</strong> para desarrollo y empaquetado; <strong>Vitest</strong> para las pruebas; comprobación de tipos con tsc.</td>
        </tr>
        <tr>
          <td class="stat-label">Móvil</td>
          <td class="stat-value"><strong>Capacitor</strong> empaquetará el juego como aplicación Android más adelante; el juego web debe funcionar igual con táctil y con mouse.</td>
        </tr>
        <tr>
          <td class="stat-label">Servicios en Línea</td>
          <td class="stat-value">Aún no existen: hoy se juega contra una IA local. Matchmaking, cuentas y guardado en la nube se decidirán cuando el multijugador entre en alcance (candidatos previos: Firebase con Google Play Games Services, Redis, Agones).</td>
        </tr>
      </table>

      <div class="note-box" style="border-left-color: var(--color-tech);">
        <strong>Requisitos Android (objetivo):</strong> API mínima 29 (Android 10), WebView con WebGL y publicación como Android App Bundle (.aab). El rendimiento objetivo es 60 fps con unas 80 figuras en pantalla y sin trabas de más de 50 ms.
      </div>

      <h2>5.2 Por qué la Web Reemplazó a Unity</h2>
      <p>El proyecto empezó en Unity (el prototipo queda como referencia y ya no se desarrolla). El 2 de diciembre de 2026 se decidió migrar a Phaser 4, TypeScript y Vite por las siguientes razones, registradas en el archivo de decisiones del juego:</p>
      <ul>
        <li><strong>Velocidad y diversión de desarrollo:</strong> en la web todo es texto y se itera en segundos; en Unity cada cambio costaba minutos.</li>
        <li><strong>Compatibilidad con agentes de IA:</strong> escenas y prefabs de Unity no se editan con seguridad por texto, y el modo batch es imposible con el Editor abierto. En web un agente puede editar, correr pruebas y verificar visualmente en el navegador integrado.</li>
        <li><strong>Costo aceptado:</strong> sin 3D pesado. Con sprites 2.5D no hace falta.</li>
        <li><strong>Cambio de diseño asociado:</strong> el carril fijo cedió su lugar al mapa abierto isométrico y la plataforma principal sigue siendo el móvil en horizontal.</li>
      </ul>

      <h2>5.3 Arquitectura: Simulación y Vista Separadas</h2>
      <table class="stats-table">
        <tr>
          <td class="stat-label">src/sim</td>
          <td class="stat-value">Lógica pura y determinista, sin Phaser ni DOM: reglas de unidades, economía, Red del Canto, héroes, campamentos, niebla, terreno, órdenes, IA y balance. Es lo único que decide el resultado de una partida.</td>
        </tr>
        <tr>
          <td class="stat-label">src/view</td>
          <td class="stat-value">Render Phaser 2.5D y la interfaz táctil: terreno por terrazas, escuadras en formación, proyectiles, niebla, minimapa, botones de grupos, héroe y cartas. Solo lee el estado de la simulación y recibe sus eventos (golpes, caídas, capturas, niveles); filtra al enemigo según la niebla.</td>
        </tr>
        <tr>
          <td class="stat-label">Contrato de Datos</td>
          <td class="stat-value">Las estadísticas de unidades, héroes, habilidades, reliquias y campamentos viven como datos en <em>src/sim/config.ts</em>. Ese archivo es la fuente de verdad del balance; esta Biblia lo documenta pero no lo reemplaza.</td>
        </tr>
        <tr>
          <td class="stat-label">Pruebas</td>
          <td class="stat-value">Suites de Vitest sobre la simulación: terreno y accesibilidad, niebla, escuadras, Red del Canto, héroes, campamentos y reliquias, control del ejército, IA y un banco de balance que juega partidas completas (5 a 10 minutos, media de 6:00 a 8:30, y una IA que gane entre el 35% y el 65%).</td>
        </tr>
      </table>

      <h2>5.4 Determinismo y Multijugador Futuro</h2>
      <div class="note-box" style="border-left-color: var(--color-tech);">
        <strong>Determinismo:</strong> la simulación usa un generador de números aleatorios con semilla y genera el terreno desde esa semilla, de modo que la misma entrada produce la misma partida. Esto permite pruebas reproducibles, repeticiones y, más adelante, sincronización entre jugadores.
      </div>
      <p>El multijugador 1v1 aún no está implementado. Como la simulación es TypeScript puro, la opción natural es ejecutar la misma simulación en un servidor Node autoritativo (o en lockstep) y enviar solo eventos como "carta desplegada", "orden de grupo" o "habilidad lanzada". Antes de fijarlo hay que evaluar un riesgo: el motor usa números de coma flotante y funciones trigonométricas cuyo resultado puede variar entre motores de JavaScript, por lo que, si se elige lockstep entre clientes distintos, habrá que pasar a aritmética de punto fijo o a un servidor autoritativo. El siguiente boceto describe el flujo de sincronización objetivo, no una implementación existente:</p>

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
          <text x="350" y="60" fill="#fff" font-size="12" font-family="'Outfit', sans-serif" font-weight="bold" text-anchor="middle">SERVIDOR (sim TS)</text>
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

      <h2>5.5 Dirección de Arte: 2.5D Procedural</h2>
      <p>La dirección visual es un 2.5D estilizado, legible a distancia en pantalla pequeña y barato de renderizar en móvil, en el espíritu de Kingdom Rush, Bad North o Clash Royale. No hay modelos 3D ni texturas pintadas: todo se dibuja por código. El objetivo es la <strong>comodidad y la coherencia</strong> (que todo se sienta de una misma mano), no el realismo ni el detalle.</p>
      <ul>
        <li><strong>Terreno por terrazas:</strong> cuatro niveles de altura con estratos de acantilado en bandas, un filo claro en el borde superior y una sombra de contacto al pie. Cada nivel sube un 6-8% la luminosidad para que la altura se lea sin ruido. Las rampas son cuñas inclinadas, algo más claras que el suelo plano.</li>
        <li><strong>El Olvido como borde:</strong> el contorno de la isla es orgánico y se disuelve en bruma translúcida y vacío, no en agua.</li>
        <li><strong>Unidades:</strong> siluetas gruesas de 32 a 64 px con sombreado plano de 2 a 3 tonos, contorno oscuro teñido y brillo en el borde superior izquierdo. El color de equipo ocupa entre el 20% y el 30% de la parte superior de la figura más un anillo suave en el suelo.</li>
        <li><strong>Animación de recortes (cutout):</strong> cada tipo de unidad tiene un rig de piezas que se hornea una sola vez en un atlas de cuadros; los estados son reposo, caminar, atacar y morir, con balanceo suave y un estiramiento breve en cada golpe.</li>
        <li><strong>Paleta gótica oscura:</strong> terreno entre el 18% y el 38% de luminancia y baja saturación; cabezas y armas más claras. Corte Sepulcral en hueso frío (#D6DCE2) y cian helado (#5CE1E6); Procesión del Alba Falsa en hierro oscuro con brasa y oro (#FF8C32, #FFD166). La saturación alta se reserva para detalles de facción, brasas y efectos activos.</li>
        <li><strong>Vistas y dirección (decisión del 2026-12-08):</strong> cada unidad tendrá <strong>tres vistas reales</strong> (frente en tres cuartos, perfil y espalda en tres cuartos) más sus espejos, elegidas según el giro de la cámara; hoy solo hay dos direcciones por espejo. No habrá 3D en tiempo real. Un prerrenderizado desde Blender se probará solo como experimento aparte con el Caballero de la Muerte; si no convence, el rig procedural sigue como pipeline único.</li>
        <li><strong>Cohesión transversal:</strong> mismo contorno, misma rampa de sombreado, misma luz (arriba a la izquierda) y familias de paleta compartidas en unidades, estructuras, terreno, decorado, interfaz y efectos. Se reduce el ruido y se prefieren siluetas simples y amables.</li>
        <li><strong>Rendimiento:</strong> el terreno (unas 3.000 celdas) se hornea en texturas por bloques de 16 x 16 y solo se vuelve a hornear al rotar o inclinar la cámara; el desplazamiento y el zoom son transformaciones de GPU. Las partes de unidad se agrupan en atlas para minimizar llamadas de dibujo.</li>
      </ul>
    `
  },
  {
    id: "roadmap_desarrollo",
    title: "6. Roadmap y Plan de Desarrollo",
    category: "roadmap",
    summary: "Estado del prototipo web y siguientes tandas: motivación y cohesión visual, vistas por dirección, prueba en Android y facciones futuras.",
    content: `
      <h2>6.1 Dónde Estamos</h2>
      <p>El juego es un prototipo web jugable (Phaser 4, TypeScript, Vite) contra una IA local. Esta hoja de ruta se ordena por estado y no por fechas: cada tanda se cierra cuando pasan las pruebas y el banco de balance, no cuando termina un mes.</p>

      <div class="note-box" style="border-left-color: var(--color-gameplay);">
        <strong>Hecho:</strong> mapa abierto de 64 x 64 con terrazas y niebla; escuadras con figuras; Red del Canto y economía por pozos; héroes con niveles, campamentos del Olvido y reliquias; Grupo I/II con órdenes, refuerzo y veteranía; estructuras por raza; controles de un toque; remates sincronizados y muertes por asesino y víctima; campaña con los Actos I (Corte) y II (Procesión); arte v2 de la Corte Sepulcral; audio procedural.
      </div>

      <div class="note-box" style="border-left-color: var(--color-pvp);">
        <strong>En curso — Motivación y cohesión visual:</strong> aplicar el capítulo 9 (estrellas y medallas, pantalla de estadísticas, dificultades de IA, códice, contador del Expediente), reglas de melé más legibles (trabarse en combate, tiradores trabados que no disparan, empuje de golpes pesados) y una pasada visual para que todo lo que se ve en pantalla tenga un solo estilo cómodo y coherente. La Procesión pasa a arte v2.
      </div>

      <div class="note-box" style="border-left-color: var(--color-concept);">
        <strong>Siguiente — Volumen y dirección:</strong> figuras con tres vistas reales (frente en tres cuartos, perfil, espalda en tres cuartos) más espejo, elegidas según el giro de la cámara; presupuesto de memoria de texturas por tipo de unidad; extender las vistas a toda la Corte y luego a la Procesión.
      </div>

      <div class="note-box" style="border-left-color: var(--color-tech);">
        <strong>Después — Dispositivo real:</strong> empaquetar con Capacitor, probar en un Android de gama media (60 fps con unas 80 figuras, sin trabas de más de 50 ms) y verificar el audio en iOS y Android.
      </div>

      <div class="note-box" style="border-left-color: var(--color-roadmap);">
        <strong>Futuro:</strong> el <strong>Verdín</strong> y los <strong>Relojeros del Eco</strong> como facciones jugables y como Actos III y IV de la campaña; progresión de largo plazo (colección y rangos, ver 2.7); moral por escuadra; multijugador 1v1 (ver 5.4). La monetización no está decidida y solo se evaluará después de validar el núcleo de juego.
      </div>

      <h2>6.2 Qué Ya No Forma Parte del Plan</h2>
      <p>Las versiones anteriores del plan proponían un servidor de combate en Go, una Bandera de Comando única, Tótems consumibles, tres razas de lanzamiento con el Verdín desde el primer día y un calendario de diez meses. El diseño actual los reemplazó (ver 1.2 y 5.2); no se retoman salvo que una prueba de juego los pida.</p>
    `
  },
  {
    id: "catalogo_unidades",
    title: "7. Catálogo de Tropas y Enemigos",
    category: "gameplay",
    summary: "Catálogo con las cifras reales del juego: cartas, escuadras, héroes y habilidades de la Corte Sepulcral y la Procesión del Alba Falsa, criaturas del Olvido, reliquias y las próximas facciones. El código manda en el balance.",
    content: `
      <h2>7.1 Ejércitos Espectrales (Temática Rúnica y Gótica)</h2>
      <p>Este catálogo documenta las dos facciones jugables hoy —<strong>Corte Sepulcral</strong> y <strong>Procesión del Alba Falsa</strong>—, los héroes, las criaturas del Olvido que custodian los pozos y las reliquias. El Verdín y los Relojeros del Eco figuran como próximas facciones, y los enemigos del Caos pertenecen a la campaña PvE.</p>

      <div class="note-box" style="border-left-color: var(--color-gameplay);">
        <strong>Fuente de verdad:</strong> las cifras de este capítulo provienen del código del juego (<em>src/sim/config.ts</em>). Si hay una diferencia, el código manda en el balance y esta Biblia se actualiza para reflejarlo. La vida se indica por figura y total de la escuadra; el daño es por golpe de la escuadra completa y baja a medida que caen figuras.
      </div>

      <h3>Cómo Leer una Ficha</h3>
      <table class="stats-table">
        <tr><td class="stat-label">Escuadra y vida</td><td class="stat-value">Cada carta despliega una escuadra de 3 a 5 figuras con vida compartida; al perder vida mueren figuras y la escuadra pega menos. Vida total = vida por figura x figuras.</td></tr>
        <tr><td class="stat-label">Daño</td><td class="stat-value">Daño por golpe de la escuadra completa y segundos entre golpes, antes de multiplicadores de armadura, altura, veteranía, nivel del Canto y reliquias.</td></tr>
        <tr><td class="stat-label">Armadura</td><td class="stat-value">Ligera o pesada; cada unidad tiene multiplicadores de daño contra ligeras, pesadas y estructuras (por omisión x1).</td></tr>
        <tr><td class="stat-label">Canto</td><td class="stat-value">Nivel de la Red del Canto necesario para sacar la carta de la mano (ver capítulo 2).</td></tr>
        <tr><td class="stat-label">Ritmo de facción</td><td class="stat-value">La Procesión: +20% de velocidad, -10% de vida en escuadras nuevas y 0,5 s entre despliegues. La Corte: ritmo medio, sin modificadores, 1,5 s entre despliegues.</td></tr>
      </table>

      <h3>Corte Sepulcral (Marea de Hueso)</h3>
      <p><strong>Regla de facción — Expediente:</strong> cada tercera muerte de una escuadra propia que no sea de esqueletos levanta gratis una escuadra de Esqueletos donde cayó. Cartas: Caballero de la Muerte, Ballestera Espectral, Nigromante de la Plaga y, en Canto 2, Gólem de Lápidas.</p>
      <div class="gdd-entity-grid">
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
            <p class="gdd-entity-desc">Escuadra de armaduras rúnicas pesadas que avanza al frente. Ataca despacio con mandobles de fuego azul y se alza como muro contra los proyectiles.</p>
            <div class="gdd-entity-stats">
              <span><strong>Costo:</strong> 4 Cenizas</span>
              <span><strong>Escuadra:</strong> 3 figuras</span>
              <span><strong>Vida:</strong> 400 por figura (1.200 total)</span>
              <span><strong>Daño:</strong> 95 por golpe cada 1,5 s</span>
              <span><strong>Alcance:</strong> 1,2</span>
              <span><strong>Velocidad:</strong> 1,8</span>
              <span><strong>Armadura:</strong> Pesada</span>
              <span><strong>Habilidad:</strong> Muro de escudos: recibe solo el 50% del daño de atacantes con alcance mayor que 2</span>
              <span><strong>Canto:</strong> Nivel 1</span>
              <span><strong>Prioriza:</strong> Objetivo más cercano</span>
            </div>
          </div>
        </div>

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
            <p class="gdd-entity-role">A Distancia • Daño Continuo</p>
            <p class="gdd-entity-desc">Arqueras incorpóreas que disparan saetas cargadas de energía fría. Frágiles y baratas, ven más lejos que el resto y sirven de exploradoras.</p>
            <div class="gdd-entity-stats">
              <span><strong>Costo:</strong> 3 Cenizas</span>
              <span><strong>Escuadra:</strong> 4 figuras</span>
              <span><strong>Vida:</strong> 130 por figura (520 total)</span>
              <span><strong>Daño:</strong> 42 por disparo cada 1 s</span>
              <span><strong>Alcance:</strong> 6</span>
              <span><strong>Velocidad:</strong> 2,6</span>
              <span><strong>Armadura:</strong> Ligera</span>
              <span><strong>Visión:</strong> 8 celdas</span>
              <span><strong>Multiplicadores:</strong> x1,2 vs ligeras, x0,7 vs pesadas, x0,8 vs estructuras</span>
              <span><strong>Canto:</strong> Nivel 1</span>
              <span><strong>Prioriza:</strong> Objetivo más cercano</span>
            </div>
          </div>
        </div>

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
            <p class="gdd-entity-role">A Distancia • Invocador</p>
            <p class="gdd-entity-desc">Pareja de nigromantes que levanta esqueletos del suelo mientras maldice al enemigo con descargas de plaga. Sostiene el flujo de huesos de la Corte.</p>
            <div class="gdd-entity-stats">
              <span><strong>Costo:</strong> 5 Cenizas</span>
              <span><strong>Escuadra:</strong> 2 figuras</span>
              <span><strong>Vida:</strong> 260 por figura (520 total)</span>
              <span><strong>Daño:</strong> 55 por golpe cada 1 s</span>
              <span><strong>Alcance:</strong> 4,5</span>
              <span><strong>Velocidad:</strong> 2</span>
              <span><strong>Armadura:</strong> Ligera</span>
              <span><strong>Habilidad:</strong> Invocar: cada 8 s levanta 1 escuadra de Esqueletos junto a sí</span>
              <span><strong>Canto:</strong> Nivel 1</span>
              <span><strong>Prioriza:</strong> Objetivo más cercano</span>
            </div>
          </div>
        </div>

        <div class="gdd-entity-card troop">
          <div class="gdd-entity-visual">
            <svg viewBox="0 0 100 100" width="80" height="80">
              <rect x="28" y="22" width="44" height="58" rx="6" fill="#1e293b" stroke="#22d3ee" stroke-width="2.5"/>
              <rect x="36" y="30" width="28" height="16" rx="3" fill="#334155" stroke="#67e8f9" stroke-width="1.5"/>
              <circle cx="43" cy="38" r="3" fill="#22d3ee"/>
              <circle cx="57" cy="38" r="3" fill="#22d3ee"/>
              <path d="M38 56 L62 56 M38 64 L62 64 M38 72 L56 72" stroke="#67e8f9" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
              <rect x="14" y="40" width="14" height="30" rx="4" fill="#334155" stroke="#22d3ee" stroke-width="2"/>
              <rect x="72" y="40" width="14" height="30" rx="4" fill="#334155" stroke="#22d3ee" stroke-width="2"/>
            </svg>
          </div>
          <div class="gdd-entity-info">
            <h4>Gólem de Lápidas</h4>
            <p class="gdd-entity-role">Cuerpo a Cuerpo • Tanque de Asedio Lento</p>
            <p class="gdd-entity-desc">Constructo de lápidas y actas de piedra que arrastra el peso de una sentencia. Muy lento, devastador contra estructuras y casi imparable en un asedio.</p>
            <div class="gdd-entity-stats">
              <span><strong>Costo:</strong> 6 Cenizas</span>
              <span><strong>Escuadra:</strong> 3 figuras</span>
              <span><strong>Vida:</strong> 450 por figura (1.350 total)</span>
              <span><strong>Daño:</strong> 150 por golpe cada 2 s</span>
              <span><strong>Alcance:</strong> 1,4</span>
              <span><strong>Velocidad:</strong> 1,2</span>
              <span><strong>Armadura:</strong> Pesada</span>
              <span><strong>Multiplicadores:</strong> x0,9 vs ligeras, x1 vs pesadas, x2,2 vs estructuras</span>
              <span><strong>Canto:</strong> Nivel 2 (cuarta carta)</span>
              <span><strong>Prioriza:</strong> Objetivo más cercano</span>
            </div>
          </div>
        </div>

        <div class="gdd-entity-card troop">
          <div class="gdd-entity-visual">
            <svg viewBox="0 0 100 100" width="80" height="80">
              <circle cx="50" cy="38" r="16" fill="#e2e8f0" stroke="#22d3ee" stroke-width="2"/>
              <circle cx="44" cy="36" r="3.5" fill="#0b1329"/>
              <circle cx="56" cy="36" r="3.5" fill="#0b1329"/>
              <path d="M44 50 L44 56 M50 50 L50 56 M56 50 L56 56" stroke="#0b1329" stroke-width="2" stroke-linecap="round"/>
              <path d="M50 54 L50 82 M36 62 L64 62 M40 72 L60 72" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="gdd-entity-info">
            <h4>Esqueleto</h4>
            <p class="gdd-entity-role">Cuerpo a Cuerpo • Relleno (no es carta)</p>
            <p class="gdd-entity-desc">Huesos rotulados con un nombre salvado. No se compran: surgen de las invocaciones de la Corte y de su regla de facción. Cuestan 0 Cenizas y no ocupan población.</p>
            <div class="gdd-entity-stats">
              <span><strong>Escuadra:</strong> 5 figuras</span>
              <span><strong>Vida:</strong> 60 por figura (300 total)</span>
              <span><strong>Daño:</strong> 20 por golpe cada 1 s</span>
              <span><strong>Alcance:</strong> 1</span>
              <span><strong>Velocidad:</strong> 2,8</span>
              <span><strong>Armadura:</strong> Ligera</span>
              <span><strong>Origen:</strong> Nigromante (cada 8 s), Expediente y Expediente Mayor; máximo 4 escuadras libres</span>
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
            <h4>La Gran Archivista</h4>
            <p class="gdd-entity-role">Héroe • Soporte</p>
            <p class="gdd-entity-desc">Cita a los caídos de vuelta al expediente y sella zonas del mapa con runas de acta. Su Nova del Archivo abre cada pelea; a nivel 5 resucita escuadras recién caídas.</p>
            <div class="gdd-entity-stats">
              <span><strong>Base:</strong> 620 de vida, 48 de daño por golpe cada 1 s, alcance 4, velocidad 2,6, armadura ligera</span>
              <span><strong>Progresión:</strong> Niveles 1 a 5: +20% vida, +12% daño y +8% habilidad por nivel</span>
              <span><strong>Habilidad 1 (nivel 1):</strong> Nova del Archivo: 120 de daño en radio 5, enfriamiento 12 s</span>
              <span><strong>Habilidad 2 (nivel 3):</strong> Sellar Zona: zona de radio 4 a 9 celdas de alcance; los enemigos se mueven al 20% de velocidad durante 6 s; enfriamiento 18 s</span>
              <span><strong>Habilidad 3 (nivel 5):</strong> Expediente Mayor: levanta hasta 3 escuadras caídas en los últimos 60 s, con el 50% de su vida, en radio 7; enfriamiento 40 s</span>
              <span><strong>Reaparición:</strong> 10 s + 5 s por nivel en la base</span>
              <span><strong>Prioriza:</strong> Objetivo más cercano</span>
            </div>
          </div>
        </div>
      </div>

      <h3>Procesión del Alba Falsa (Incursión Veloz)</h3>
      <p><strong>Regla de facción — Quemar recuerdos:</strong> ritmo rápido (+20% de velocidad, -10% de vida inicial, despliegue cada 0,5 s). Cartas: Incursor de Alba, Hechicera del Precio, Corredora de Antorcha y, en Canto 2, Penitente de la Brasa.</p>
      <div class="gdd-entity-grid">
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
            <p class="gdd-entity-desc">Corredores ligeros con hoz curva. Cruzan el mapa a gran velocidad, ignoran a los defensores y solo golpean estructuras: bases, piedras y pozos.</p>
            <div class="gdd-entity-stats">
              <span><strong>Costo:</strong> 2 Cenizas</span>
              <span><strong>Escuadra:</strong> 4 figuras</span>
              <span><strong>Vida:</strong> 90 por figura (360 total)</span>
              <span><strong>Daño:</strong> 56 por golpe cada 1 s</span>
              <span><strong>Alcance:</strong> 1</span>
              <span><strong>Velocidad:</strong> 4</span>
              <span><strong>Armadura:</strong> Ligera</span>
              <span><strong>Multiplicadores:</strong> x0 vs unidades, x1,5 vs estructuras</span>
              <span><strong>Canto:</strong> Nivel 1</span>
              <span><strong>Prioriza:</strong> Solo estructuras</span>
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
            <p class="gdd-entity-role">A Distancia • Área • Frágil</p>
            <p class="gdd-entity-desc">Lanzadoras quebradizas que queman un recuerdo propio al atacar y desatan una llamarada azul de daño en área. Castigan a los ejércitos agrupados.</p>
            <div class="gdd-entity-stats">
              <span><strong>Costo:</strong> 4 Cenizas</span>
              <span><strong>Escuadra:</strong> 3 figuras</span>
              <span><strong>Vida:</strong> 240 por figura (720 total)</span>
              <span><strong>Daño:</strong> 115 por golpe cada 2 s</span>
              <span><strong>Alcance:</strong> 5</span>
              <span><strong>Velocidad:</strong> 2,4</span>
              <span><strong>Armadura:</strong> Ligera</span>
              <span><strong>Habilidad:</strong> Área: el golpe daña a todos los enemigos a 1,5 celdas del objetivo</span>
              <span><strong>Multiplicadores:</strong> x1,3 vs ligeras, x0,8 vs pesadas, x0,6 vs estructuras</span>
              <span><strong>Canto:</strong> Nivel 1</span>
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
            <p class="gdd-entity-role">Cuerpo a Cuerpo • Veloz • Apoyo</p>
            <p class="gdd-entity-desc">Peregrinas baratas y velocísimas que dejan una breve estela de luz; las tropas propias que las rodean aceleran. Ven lejos y son las mejores exploradoras.</p>
            <div class="gdd-entity-stats">
              <span><strong>Costo:</strong> 2 Cenizas</span>
              <span><strong>Escuadra:</strong> 5 figuras</span>
              <span><strong>Vida:</strong> 80 por figura (400 total)</span>
              <span><strong>Daño:</strong> 36 por golpe cada 1 s</span>
              <span><strong>Alcance:</strong> 1</span>
              <span><strong>Velocidad:</strong> 4,2</span>
              <span><strong>Armadura:</strong> Ligera</span>
              <span><strong>Habilidad:</strong> Aura de prisa: aliados a 2,5 celdas, +35% de velocidad</span>
              <span><strong>Visión:</strong> 8 celdas</span>
              <span><strong>Canto:</strong> Nivel 1</span>
              <span><strong>Prioriza:</strong> Objetivo más cercano</span>
            </div>
          </div>
        </div>

        <div class="gdd-entity-card troop">
          <div class="gdd-entity-visual">
            <svg viewBox="0 0 100 100" width="80" height="80">
              <path d="M30 82 Q50 14 70 82 Q50 92 30 82 Z" fill="#312e81" stroke="#FF8C32" stroke-width="2"/>
              <circle cx="50" cy="36" r="8" fill="#e0e7ff" stroke="#1e1b4b" stroke-width="2"/>
              <path d="M50 8 Q40 22 50 30 Q60 22 50 8 Z" fill="#FFD166" stroke="#FF8C32" stroke-width="1.5"/>
              <path d="M62 52 L84 36 M84 36 L88 44" stroke="#FF8C32" stroke-width="4" stroke-linecap="round"/>
              <path d="M38 62 Q50 70 62 62" fill="none" stroke="#FFD166" stroke-width="2"/>
            </svg>
          </div>
          <div class="gdd-entity-info">
            <h4>Penitente de la Brasa</h4>
            <p class="gdd-entity-role">Cuerpo a Cuerpo • Furioso</p>
            <p class="gdd-entity-desc">Penitentes que pagan cada herida con furia. Cuanto más malherida está la escuadra, más pegan: hasta el doble de daño cuando están al borde de caer.</p>
            <div class="gdd-entity-stats">
              <span><strong>Costo:</strong> 4 Cenizas</span>
              <span><strong>Escuadra:</strong> 3 figuras</span>
              <span><strong>Vida:</strong> 290 por figura (870 total)</span>
              <span><strong>Daño:</strong> 105 por golpe cada 1 s</span>
              <span><strong>Alcance:</strong> 1,1</span>
              <span><strong>Velocidad:</strong> 3,2</span>
              <span><strong>Armadura:</strong> Ligera</span>
              <span><strong>Habilidad:</strong> Furia: el daño crece hasta +100% a medida que la escuadra pierde vida</span>
              <span><strong>Multiplicadores:</strong> x1 vs ligeras, x0,9 vs pesadas, x0,8 vs estructuras</span>
              <span><strong>Canto:</strong> Nivel 2 (cuarta carta)</span>
              <span><strong>Prioriza:</strong> Objetivo más cercano</span>
            </div>
          </div>
        </div>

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
            <h4>La Penitente del Último Recuerdo (la Portalámparas)</h4>
            <p class="gdd-entity-role">Héroe • Furiosa</p>
            <p class="gdd-entity-desc">La heroína de la Procesión: corre por delante del ejército y quema sus propios recuerdos para obrar milagros. En el lore ocupa el oficio de la Portalámparas; en el juego se la nombra por su mayor sacrificio.</p>
            <div class="gdd-entity-stats">
              <span><strong>Base:</strong> 540 de vida, 78 de daño por golpe cada 1 s, alcance 1,2, velocidad 2,8, armadura ligera</span>
              <span><strong>Progresión:</strong> Niveles 1 a 5: +20% vida, +12% daño y +8% habilidad por nivel</span>
              <span><strong>Habilidad 1 (nivel 1):</strong> Brasa del Recuerdo: 105 de daño en radio 4,5, enfriamiento 11 s</span>
              <span><strong>Habilidad 2 (nivel 3):</strong> Carrera del Alba: todo el equipo +50% de velocidad durante 6 s; enfriamiento 25 s</span>
              <span><strong>Habilidad 3 (nivel 5):</strong> Último Recuerdo: 380 de daño en radio 6 a cambio del 35% de su vida actual (nunca la mata); enfriamiento 45 s</span>
              <span><strong>Reaparición:</strong> 10 s + 5 s por nivel en la base</span>
              <span><strong>Prioriza:</strong> Objetivo más cercano</span>
            </div>
          </div>
        </div>
      </div>

      <h3>Criaturas del Olvido (Neutrales)</h3>
      <p>Custodian los 9 pozos y atacan a ambos bandos. Su composición depende de la distancia del pozo a la base más cercana (ver 2.6); no persiguen más allá de 6 celdas de su puesto y se regeneran un 4% de su vida por segundo mientras no haya enemigos cerca.</p>
      <div class="gdd-entity-grid">
        <div class="gdd-entity-card enemy">
          <div class="gdd-entity-visual">
            <svg viewBox="0 0 100 100" width="80" height="80">
              <circle cx="50" cy="50" r="30" fill="none" stroke="#a78bfa" stroke-width="2" stroke-dasharray="5 5" opacity="0.6"/>
              <path d="M34 78 Q36 30 50 24 Q64 30 66 78 L58 70 L50 80 L42 70 Z" fill="#4c1d95" stroke="#c4b5fd" stroke-width="2" opacity="0.85"/>
              <circle cx="44" cy="46" r="3" fill="#ede9fe"/>
              <circle cx="56" cy="46" r="3" fill="#ede9fe"/>
            </svg>
          </div>
          <div class="gdd-entity-info">
            <h4>Eco Sin Nombre</h4>
            <p class="gdd-entity-role">Guardián Débil • Cuerpo a Cuerpo</p>
            <p class="gdd-entity-desc">Resto de un nombre que el Olvido arrancó de su dueño. Merodea el pozo que custodia y ataca a cualquiera que se acerque.</p>
            <div class="gdd-entity-stats">
              <span><strong>Escuadra:</strong> 3 figuras</span>
              <span><strong>Vida:</strong> 100 por figura (300 total)</span>
              <span><strong>Daño:</strong> 30 por golpe cada 1,2 s</span>
              <span><strong>Alcance:</strong> 1</span>
              <span><strong>Velocidad:</strong> 2,2</span>
              <span><strong>Armadura:</strong> Ligera</span>
              <span><strong>Experiencia:</strong> 12</span>
            </div>
          </div>
        </div>

        <div class="gdd-entity-card enemy">
          <div class="gdd-entity-visual">
            <svg viewBox="0 0 100 100" width="80" height="80">
              <path d="M28 36 Q16 50 28 64" fill="none" stroke="#c4b5fd" stroke-width="3" stroke-linecap="round"/>
              <path d="M38 30 Q20 50 38 70" fill="none" stroke="#a78bfa" stroke-width="3" stroke-linecap="round" opacity="0.8"/>
              <path d="M48 24 Q24 50 48 76" fill="none" stroke="#8b5cf6" stroke-width="3" stroke-linecap="round" opacity="0.6"/>
              <circle cx="62" cy="50" r="10" fill="#4c1d95" stroke="#ede9fe" stroke-width="2"/>
              <circle cx="62" cy="50" r="3" fill="#ede9fe"/>
            </svg>
          </div>
          <div class="gdd-entity-info">
            <h4>Voz Sin Cuerpo</h4>
            <p class="gdd-entity-role">Guardián a Distancia</p>
            <p class="gdd-entity-desc">Un grito sin garganta que hiere desde lejos. Frágil, pero hace daño sostenido a quien intenta limpiar el campamento sin cobertura.</p>
            <div class="gdd-entity-stats">
              <span><strong>Escuadra:</strong> 2 figuras</span>
              <span><strong>Vida:</strong> 80 por figura (160 total)</span>
              <span><strong>Daño:</strong> 50 por golpe cada 1,6 s</span>
              <span><strong>Alcance:</strong> 4,5</span>
              <span><strong>Velocidad:</strong> 2</span>
              <span><strong>Armadura:</strong> Ligera</span>
              <span><strong>Experiencia:</strong> 16</span>
            </div>
          </div>
        </div>

        <div class="gdd-entity-card enemy">
          <div class="gdd-entity-visual">
            <svg viewBox="0 0 100 100" width="80" height="80">
              <polygon points="50,12 80,34 74,78 50,88 26,78 20,34" fill="#1e1b2e" stroke="#a78bfa" stroke-width="2.5"/>
              <path d="M50 12 L46 40 L56 52 L48 88" fill="none" stroke="#ede9fe" stroke-width="2" stroke-dasharray="4 3"/>
              <circle cx="40" cy="44" r="4" fill="#c4b5fd"/>
              <circle cx="62" cy="44" r="4" fill="#c4b5fd"/>
              <path d="M34 66 L66 66" stroke="#8b5cf6" stroke-width="3" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="gdd-entity-info">
            <h4>Guardián Des-escrito</h4>
            <p class="gdd-entity-role">Guardián Pesado</p>
            <p class="gdd-entity-desc">Una figura a medio borrar, tan pesada que el Olvido no logró terminarla. Custodia los pozos más lejanos de las bases.</p>
            <div class="gdd-entity-stats">
              <span><strong>Escuadra:</strong> 2 figuras</span>
              <span><strong>Vida:</strong> 450 por figura (900 total)</span>
              <span><strong>Daño:</strong> 110 por golpe cada 1,8 s</span>
              <span><strong>Alcance:</strong> 1,3</span>
              <span><strong>Velocidad:</strong> 1,6</span>
              <span><strong>Armadura:</strong> Pesada</span>
              <span><strong>Experiencia:</strong> 40</span>
            </div>
          </div>
        </div>
      </div>

      <h3>Reliquias (Botín de Campamento)</h3>
      <p>Los campamentos las sueltan al caer; el héroe las recoge al pisarlas (radio 1,2) y equipa hasta 2. Tienen efectos numéricos simples y son de nivel 1, 2 o 3 según el campamento. Rinden homenaje a las reliquias sagradas de las razas (ver 8.6 y 8.7) sin usar objetos sagrados reales.</p>
      <div class="gdd-entity-grid">
        <div class="gdd-entity-card totem">
          <div class="gdd-entity-visual">
            <svg viewBox="0 0 100 100" width="80" height="80">
              <circle cx="50" cy="50" r="34" fill="#0b1329" stroke="#94a3b8" stroke-width="3"/>
              <circle cx="50" cy="50" r="26" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 4" opacity="0.6"/>
              <path d="M30 46 Q50 78 70 46 Z" fill="#94a3b8" opacity="0.85"/><path d="M40 38 Q44 30 40 24 M52 38 Q56 28 52 20" stroke="#94a3b8" stroke-width="2" fill="none" stroke-linecap="round"/>
              <text x="50" y="96" fill="#94a3b8" font-size="10" font-family="sans-serif" font-weight="bold" text-anchor="middle">NIVEL 1</text>
            </svg>
          </div>
          <div class="gdd-entity-info">
            <h4>Cuenco de Ceniza Tibia</h4>
            <p class="gdd-entity-role">Reliquia • Nivel 1</p>
            <p class="gdd-entity-desc">Un cuenco que aún guarda el calor de una ceniza vieja.</p>
            <div class="gdd-entity-stats">
              <span><strong>Efecto:</strong> +12% de vida máxima del héroe</span>
            </div>
          </div>
        </div>

        <div class="gdd-entity-card totem">
          <div class="gdd-entity-visual">
            <svg viewBox="0 0 100 100" width="80" height="80">
              <circle cx="50" cy="50" r="34" fill="#0b1329" stroke="#94a3b8" stroke-width="3"/>
              <circle cx="50" cy="50" r="26" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 4" opacity="0.6"/>
              <path d="M64 24 Q38 34 32 70 Q56 62 64 24 Z" fill="#94a3b8"/><line x1="64" y1="24" x2="30" y2="76" stroke="#0b1329" stroke-width="2"/>
              <text x="50" y="96" fill="#94a3b8" font-size="10" font-family="sans-serif" font-weight="bold" text-anchor="middle">NIVEL 1</text>
            </svg>
          </div>
          <div class="gdd-entity-info">
            <h4>Pluma del Último Índice</h4>
            <p class="gdd-entity-role">Reliquia • Nivel 1</p>
            <p class="gdd-entity-desc">Anotó el último nombre de un registro antes de apagarse.</p>
            <div class="gdd-entity-stats">
              <span><strong>Efecto:</strong> +12% de daño de ataque y de habilidades del héroe</span>
            </div>
          </div>
        </div>

        <div class="gdd-entity-card totem">
          <div class="gdd-entity-visual">
            <svg viewBox="0 0 100 100" width="80" height="80">
              <circle cx="50" cy="50" r="34" fill="#0b1329" stroke="#94a3b8" stroke-width="3"/>
              <circle cx="50" cy="50" r="26" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 4" opacity="0.6"/>
              <path d="M26 60 Q40 30 50 50 Q60 70 74 40" stroke="#94a3b8" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="26" cy="60" r="4" fill="#94a3b8"/><circle cx="74" cy="40" r="4" fill="#94a3b8"/>
              <text x="50" y="96" fill="#94a3b8" font-size="10" font-family="sans-serif" font-weight="bold" text-anchor="middle">NIVEL 1</text>
            </svg>
          </div>
          <div class="gdd-entity-info">
            <h4>Hilo del Recuerdo Corto</h4>
            <p class="gdd-entity-role">Reliquia • Nivel 1</p>
            <p class="gdd-entity-desc">Un hilo que une, por un instante, lo que el Olvido ya soltó.</p>
            <div class="gdd-entity-stats">
              <span><strong>Efecto:</strong> Restaura 2,5 de vida por segundo al héroe y a las escuadras aliadas a 4 celdas</span>
            </div>
          </div>
        </div>

        <div class="gdd-entity-card totem">
          <div class="gdd-entity-visual">
            <svg viewBox="0 0 100 100" width="80" height="80">
              <circle cx="50" cy="50" r="34" fill="#0b1329" stroke="#fbbf24" stroke-width="3"/>
              <circle cx="50" cy="50" r="26" fill="none" stroke="#fbbf24" stroke-width="1.5" stroke-dasharray="4 4" opacity="0.6"/>
              <path d="M34 64 Q34 32 50 28 Q66 32 66 64 Z" fill="#fbbf24"/><path d="M50 30 L46 46 L54 52 L48 64" stroke="#0b1329" stroke-width="2" fill="none"/><circle cx="50" cy="70" r="4" fill="#fbbf24"/>
              <text x="50" y="96" fill="#fbbf24" font-size="10" font-family="sans-serif" font-weight="bold" text-anchor="middle">NIVEL 2</text>
            </svg>
          </div>
          <div class="gdd-entity-info">
            <h4>Campana Rota del Valle</h4>
            <p class="gdd-entity-role">Reliquia • Nivel 2</p>
            <p class="gdd-entity-desc">Su badajo no suena, pero los ejércitos cercanos recuerdan marchar.</p>
            <div class="gdd-entity-stats">
              <span><strong>Efecto:</strong> +10% de daño de las escuadras aliadas a 5 celdas del héroe</span>
            </div>
          </div>
        </div>

        <div class="gdd-entity-card totem">
          <div class="gdd-entity-visual">
            <svg viewBox="0 0 100 100" width="80" height="80">
              <circle cx="50" cy="50" r="34" fill="#0b1329" stroke="#fbbf24" stroke-width="3"/>
              <circle cx="50" cy="50" r="26" fill="none" stroke="#fbbf24" stroke-width="1.5" stroke-dasharray="4 4" opacity="0.6"/>
              <circle cx="50" cy="50" r="14" fill="none" stroke="#fbbf24" stroke-width="5"/><path d="M50 36 L50 64 M40 50 L60 50" stroke="#fbbf24" stroke-width="3" stroke-linecap="round"/>
              <text x="50" y="96" fill="#fbbf24" font-size="10" font-family="sans-serif" font-weight="bold" text-anchor="middle">NIVEL 2</text>
            </svg>
          </div>
          <div class="gdd-entity-info">
            <h4>Sello del Primer Pacto</h4>
            <p class="gdd-entity-role">Reliquia • Nivel 2</p>
            <p class="gdd-entity-desc">Anillo de acta negro de la primera notaria viva (ver 8.6). Aquí aparece como botín del Olvido, sin dueño.</p>
            <div class="gdd-entity-stats">
              <span><strong>Efecto:</strong> +20% de vida máxima del héroe; restaura 1,5 de vida por segundo a héroe y aliados a 4 celdas</span>
            </div>
          </div>
        </div>

        <div class="gdd-entity-card totem">
          <div class="gdd-entity-visual">
            <svg viewBox="0 0 100 100" width="80" height="80">
              <circle cx="50" cy="50" r="34" fill="#0b1329" stroke="#f472b6" stroke-width="3"/>
              <circle cx="50" cy="50" r="26" fill="none" stroke="#f472b6" stroke-width="1.5" stroke-dasharray="4 4" opacity="0.6"/>
              <rect x="32" y="26" width="12" height="40" rx="2" fill="#f472b6"/><rect x="48" y="30" width="12" height="40" rx="2" fill="#f472b6" opacity="0.8"/><rect x="64" y="26" width="8" height="40" rx="2" fill="#f472b6" opacity="0.6"/>
              <text x="50" y="96" fill="#f472b6" font-size="10" font-family="sans-serif" font-weight="bold" text-anchor="middle">NIVEL 3</text>
            </svg>
          </div>
          <div class="gdd-entity-info">
            <h4>Láminas del Nombre Enterrado</h4>
            <p class="gdd-entity-role">Reliquia • Nivel 3</p>
            <p class="gdd-entity-desc">Láminas de metal con nombres de muertos sin tumba (ver 8.6), dispersas por el Olvido.</p>
            <div class="gdd-entity-stats">
              <span><strong>Efecto:</strong> +25% de daño del héroe; +8% de daño de escuadras aliadas a 5 celdas</span>
            </div>
          </div>
        </div>

        <div class="gdd-entity-card totem">
          <div class="gdd-entity-visual">
            <svg viewBox="0 0 100 100" width="80" height="80">
              <circle cx="50" cy="50" r="34" fill="#0b1329" stroke="#f472b6" stroke-width="3"/>
              <circle cx="50" cy="50" r="26" fill="none" stroke="#f472b6" stroke-width="1.5" stroke-dasharray="4 4" opacity="0.6"/>
              <polygon points="30,62 34,34 44,48 50,30 56,48 66,34 70,62" fill="#f472b6"/><path d="M30 68 L70 68" stroke="#f472b6" stroke-width="4" stroke-linecap="round"/>
              <text x="50" y="96" fill="#f472b6" font-size="10" font-family="sans-serif" font-weight="bold" text-anchor="middle">NIVEL 3</text>
            </svg>
          </div>
          <div class="gdd-entity-info">
            <h4>Corona de Ceniza Viva</h4>
            <p class="gdd-entity-role">Reliquia • Nivel 3</p>
            <p class="gdd-entity-desc">Una corona que arde sin consumirse, nacida de una ceniza que se negó a apagarse.</p>
            <div class="gdd-entity-stats">
              <span><strong>Efecto:</strong> +30% de vida máxima del héroe; +12% de daño de escuadras aliadas a 6 celdas</span>
            </div>
          </div>
        </div>
      </div>

<h3>El Verdín (próxima facción)</h3>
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

      <h3>Relojeros del Eco (próxima facción)</h3>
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
    summary: "Cuatro respuestas al Gran Olvido: la Corte Sepulcral archiva, el Verdín digiere, los Relojeros rebobinan y la Procesión quema. Incluye la capa oculta del Coro Olvidado (Hermón, los Sellos, Kólob como rumor) y los nombres propios de héroes, criaturas y reliquias del juego.",
    content: `
      <h2>8.1 La Premisa: el Gran Olvido</h2>
      <p>El mundo no fue destruido. Fue <strong>olvidado</strong>.</p>
      <p>Las runas eran la memoria del mundo: cada río, cada nombre y cada muerto estaban escritos en el Canto Rúnico. Cuando el Canto se quebró —nadie recuerda cómo; esa fue la primera cosa que se olvidó— el mundo empezó a des-escribirse. Las ciudades perdieron sus nombres antes que sus murallas. Los muertos, su destino antes que sus huesos. Los ríos de fuego azul que cruzan las arenas son eso: <em>memoria cruda ardiendo a cielo abierto</em>.</p>
      <div class="note-box" style="border-left-color: var(--color-concept);">
        <strong>Por qué esto importa al gameplay:</strong> sobre la ruina de lo que nadie recuerda, cuatro pueblos dieron cuatro respuestas a la misma pregunta — <em>¿qué haces cuando el mundo olvida?</em> Cada respuesta es una raza jugable, y cada una pelea, defiende y se siente distinto. La variedad del 1v1 no sale de más cartas: sale de identidades enfrentadas.</p>
      </div>

      <h2>8.2 Las Cuatro Respuestas</h2>

      <div class="note-box" style="border-left-color: var(--color-concept);">
        <strong>De la identidad a las mecánicas del RTS:</strong> hoy son jugables la Corte Sepulcral y la Procesión del Alba Falsa; el Verdín y los Relojeros del Eco son las próximas facciones. La "defensa" de cada raza se vive ahora como su manera de ocupar el mapa (Piedras de Canto, héroe, campamentos), y los Tótems se traducen en reliquias del héroe y habilidades. Las cifras de cada unidad están en el capítulo 7.
      </div>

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
        <li><strong>Héroe:</strong> la <strong>Portalámparas</strong> — corre por delante del ejército; quien cruza su luz, acelera. En el juego se la conoce como <strong>La Penitente del Último Recuerdo</strong>: la Portalámparas que ya pagó casi todo lo que podía olvidar.</li>
        <li><strong>Tótems:</strong> <em>Reliquias Personales</em> — un anillo de boda, una carta sin enviar. Se queman (un uso) por milagros desproporcionados. El precio se nota en el retrato del héroe.</li>
      </ul>

      <h2>8.3 Asimetría y Variedad del 1v1</h2>
      <table class="stats-table">
        <tr><td class="stat-label">Corte Sepulcral</td><td class="stat-value">Archivar — horda de desgaste, defensa por capas. Perfil: atrición.</td></tr>
        <tr><td class="stat-label">El Verdín</td><td class="stat-value">Digerir — propagación por nodos, base que rebrota. Perfil: control de mapa.</td></tr>
        <tr><td class="stat-label">Relojeros del Eco</td><td class="stat-value">Rebobinar — élite pesada, defensa reconfigurable. Perfil: calidad sobre cantidad.</td></tr>
        <tr><td class="stat-label">Procesión del Alba Falsa</td><td class="stat-value">Quemar — incursión veloz, defensa frágil. Perfil: tempo y riesgo.</td></tr>
      </table>
      <p>Cuatro razas producen <strong>6 cruces distintos</strong> (10 contando los espejos); sumado al plano defensivo propio y al mazo elegido, ningún duelo se repite. El perfil de motivación de cada raza (qué tipo de jugador atrae) está en el capítulo 9. Las <strong>órdenes de grupo</strong> (capítulo 2) son universales — misma regla para todos — pero cada ejército las cumple a su manera: la marea fluye, el Verdín brota hacia el destino, las máquinas marchan, la Procesión corre.</p>
      <div class="note-box" style="border-left-color: var(--color-concept);">
        <strong>Recomendación de lanzamiento:</strong> la historia pide cuatro respuestas; el balance pide paciencia. El juego arranca con el cruce <strong>Corte contra Procesión</strong> (atrición contra tempo), después se suma el <strong>Verdín</strong> (control) para formar el triángulo más legible, y los <strong>Relojeros</strong> quedan como la primera raza de temporada — el perfil "pocas unidades enormes contra bases enteras" es el más delicado de balancear.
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

      <h3>La Capa Oculta: el Orden Celeste Fracturado</h3>
      <p>Bajo los rumores del Coro hay una capa que el autor fijó como canon oculto. No explica el Gran Olvido: lo sugiere. Se compone de tres fragmentos que jamás aparecen completos ni juntos, y que nunca se confirman.</p>
      <table class="stats-table">
        <tr><td class="stat-label">La Fractura de Hermón</td><td class="stat-value">Un rumor habla de un monte, Hermón, donde un círculo de vigilantes celestes —los que custodiaban el orden del Canto— rompió su propio juramento y bajó. De esa caída habría nacido la primera grieta: el orden que sostenía los nombres se fracturó, y los primeros nombres en borrarse fueron los de los propios vigilantes. Algunos leen en ello una traición; otros, un exilio.</td></tr>
        <tr><td class="stat-label">Los Sellos</td><td class="stat-value">Cuentan que el Canto se mantenía cerrado por una serie de sellos. Al llegar al quinto se habría producido una <em>pausa</em>: una espera inmensa en la que los muertos aguardaron una respuesta que no llegó. La Corte archiva desde esa espera. Del sexto sello se murmura aún menos: algunos lo asocian con el Olvido que hoy erosiona las bases al final de toda gran contienda.</td></tr>
        <tr><td class="stat-label">Kólob</td><td class="stat-value">Una estrella-reloj sería la medida del tiempo de aquel orden: un solo giro suyo equivaldría a eras enteras de la Ruina. Los Relojeros creen oír su mecanismo detrás del cielo, y por eso rebobinan; la Procesión canta una luz primera que habría salido de ella.</td></tr>
      </table>
      <div class="note-box" style="border-left-color: var(--color-concept);">
        <strong>Regla de uso:</strong> la capa oculta es un <em>rumor</em>, nunca una verdad revelada. Se cuenta solo con voces falibles ("se dice", "algunos creen"), con versiones que se contradicen y sin una escena ni un texto que la confirme. No cambia ninguna regla del juego. La premisa visible sigue siendo el Gran Olvido; el orden celeste fracturado es solo la sospecha de que hubo algo antes del quiebre.
      </div>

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

      <h2>8.7 Los Nombres del Olvido: Héroes, Criaturas y Reliquias de Campo</h2>
      <p>El juego añade a la Biblia tres capas de nombres propios que viven sobre el mapa: los héroes que lideran a los ejércitos, las criaturas que el Olvido dejó como guardianes de los pozos, y las reliquias de campo que el héroe recoge de ellas.</p>

      <h3>Héroes</h3>
      <ul>
        <li><strong>La Gran Archivista (Corte Sepulcral):</strong> cita a los caídos de vuelta al expediente y sella zonas con runas de acta. Algunos cronistas del Coro sospechan que hereda, degradada, la compulsión del escriba inmóvil del Trono-Acta.</li>
        <li><strong>La Penitente del Último Recuerdo (Procesión del Alba Falsa):</strong> la Portalámparas que ya olvidó casi todo y entrega lo último que le queda. Su habilidad más alta le cuesta una parte de su propia vida, pero nunca la mata: quien se quema del todo ya no llega al alba.</li>
      </ul>

      <h3>Criaturas del Olvido</h3>
      <table class="stats-table">
        <tr><td class="stat-label">Ecos Sin Nombre</td><td class="stat-value">Restos de nombres que el Olvido arrancó a sus dueños. No recuerdan a quién pertenecieron; merodean los pozos y atacan a quien se acerque, de cualquier bando.</td></tr>
        <tr><td class="stat-label">Voces Sin Cuerpo</td><td class="stat-value">Gritos que sobrevivieron a la garganta que los emitía. Hieren desde lejos, como si repitieran una orden o una súplica que ya nadie puede cumplir.</td></tr>
        <tr><td class="stat-label">Guardianes Des-escritos</td><td class="stat-value">Figuras a medio borrar cuyo peso el Olvido no logró deshacer. Custodian los pozos más lejanos y son las criaturas más duras del mapa. Una lectura cuenta que son centinelas del orden celeste fracturado que quedaron en pie después de la caída; nadie lo confirma.</td></tr>
      </table>

      <h3>Reliquias de Campo</h3>
      <p>Las reliquias que sueltan los campamentos se nombran con nombre propio, como homenaje simbólico y siguiendo la regla de tono del capítulo 8: <strong>no se usan objetos sagrados reales ni figuras de tradiciones vivas como mejoras de combate</strong>.</p>
      <ul>
        <li><strong>Cuenco de Ceniza Tibia, Pluma del Último Índice, Hilo del Recuerdo Corto</strong> (nivel 1): objetos humildes de oficios domésticos y de archivo, con calor de un pasado reciente.</li>
        <li><strong>Campana Rota del Valle y Sello del Primer Pacto</strong> (nivel 2): una campana muda que aún marca la marcha, y el anillo de acta de la primera notaria viva (8.6), aquí sin dueño y dispersado por el Olvido.</li>
        <li><strong>Láminas del Nombre Enterrado y Corona de Ceniza Viva</strong> (nivel 3): las láminas de nombres de la Corte (8.6) y una corona que arde sin consumirse, de la ceniza que se negó a apagarse. Son las reliquias más codiciadas y las que sueltan los campamentos más lejanos.</li>
      </ul>
    `
  },
  {
    id: "motivacion_jugador",
    title: "9. Motivación del Jugador",
    category: "gameplay",
    summary: "Qué tipo de jugador atiende cada facción, modo y misión: capas MDA por facción, las 12 motivaciones de Quantic Foundry con su intensidad objetivo, etiquetas motivation_tags, combinaciones para móvil, matriz de cobertura y huecos.",
    content: `
      <h2>9.1 Para Qué Sirve Este Capítulo</h2>
      <p>Los capítulos anteriores dicen <em>qué</em> hace el juego. Este dice <em>a quién le gusta</em> y <em>por qué</em>, para decidir qué función construir primero y qué hueco queda sin cubrir. Usa tres modelos con funciones distintas:</p>
      <table class="stats-table">
        <tr><td class="stat-label">MDA (estructura)</td><td class="stat-value">Hunicke, LeBlanc y Zubek (2004) separan <strong>Mecánicas</strong> (reglas y datos), <strong>Dinámicas</strong> (el comportamiento que surge al jugar) y <strong>Estéticas</strong> (la respuesta emocional del jugador). El diseñador va de mecánicas a estéticas; el jugador lo vive al revés. El artículo propone ocho tipos de diversión, no exhaustivos: sensación, fantasía, narrativa, desafío, compañerismo, descubrimiento, expresión y sumisión (pasatiempo). Se usa para ordenar cada facción en tres capas.</td></tr>
        <tr><td class="stat-label">Quantic Foundry (modelo principal)</td><td class="stat-value">El Gamer Motivation Model de Quantic Foundry (Nick Yee y colegas) mide <strong>12 motivaciones agrupadas en 6 pares</strong>: Acción (Destrucción, Excitación), Social (Competición, Comunidad), Maestría (Desafío, Estrategia), Logro (Compleción, Poder), Inmersión (Fantasía, Historia) y Creatividad (Diseño, Descubrimiento). Se basa en encuestas a grandes muestras de jugadores y describe preferencias, no reglas. Se usa para fijar la intensidad objetivo de cada facción y modo y para detectar huecos.</td></tr>
        <tr><td class="stat-label">Bartle (control grueso)</td><td class="stat-value">Richard Bartle (1996, <em>Hearts, Clubs, Diamonds, Spades</em>) clasifica por dos ejes: <strong>actuar o interactuar</strong> y <strong>jugadores o mundo</strong>. Actuar sobre jugadores es el Asesino; actuar sobre el mundo, el Triunfador; interactuar con jugadores, el Socializador; interactuar con el mundo, el Explorador. Nació para MUDs; aquí solo sirve como comprobación rápida de que los cuatro cuadrantes no están vacíos.</td></tr>
      </table>

      <div class="note-box" style="border-left-color: var(--color-concept);">
        <strong>Límite honesto:</strong> las intensidades de este capítulo son <em>objetivos de diseño</em>, no datos medidos. Nadie ha jugado todavía con una muestra suficiente para decir que la Procesión produce Excitación; lo afirma el diseño y lo deberán confirmar las pruebas (ver 9.9). Las facciones futuras (Verdín, Relojeros) son hipótesis sin código.
      </div>

      <h2>9.2 MDA por Facción: Mecánicas, Dinámicas y Estéticas</h2>
      <table class="stats-table">
        <tr><td class="stat-label">Corte Sepulcral</td><td class="stat-value"><strong>Mecánicas:</strong> Expediente (cada tercera baja propia que no sea de esqueletos levanta una escuadra de Esqueletos gratis); el Nigromante invoca cada 8 s; el Caballero reduce a la mitad el daño a distancia; ritmo medio (1,5 s entre despliegues); la Archivista levanta hasta 3 escuadras caídas con la mitad de su vida (Expediente Mayor).<br><strong>Dinámicas:</strong> la marea crece cuanto más dura la pelea; las bajas se compensan; conviene pelear junto a las propias bajas y proteger a los invocadores; ganas por desgaste y posición.<br><strong>Estéticas:</strong> desafío (leer la pelea y sostenerla), fantasía de burocracia de muertos que nunca se acaba, sensación de acumular poder.</td></tr>
        <tr><td class="stat-label">Procesión del Alba Falsa</td><td class="stat-value"><strong>Mecánicas:</strong> +20% de velocidad y -10% de vida en escuadras nuevas; 0,5 s entre despliegues; el Incursor solo ataca estructuras; el Penitente gana hasta +100% de daño al perder vida; la Corredora acelera aliados un 35%; el Último Recuerdo de la heroína cuesta el 35% de su vida actual.<br><strong>Dinámicas:</strong> golpear, cruzar y no detenerse; ventanas cortas de riesgo y recompensa; la vida del héroe es un recurso que se gasta; presión de tempo sobre el rival.<br><strong>Estéticas:</strong> sensación (velocidad, brasas, remates), excitación, fantasía de peregrinos que pagan con su memoria; tensión narrativa del precio.</td></tr>
        <tr><td class="stat-label">El Verdín (hipótesis)</td><td class="stat-value"><strong>Mecánicas previstas:</strong> nodos de esporas, veneno de área, base que rebrota.<br><strong>Dinámicas esperadas:</strong> control de territorio, lectura del mapa, planificar dónde crecer.<br><strong>Estéticas buscadas:</strong> descubrimiento, expresión (cada partida deja un patrón propio) y estrategia.</td></tr>
        <tr><td class="stat-label">Relojeros del Eco (hipótesis)</td><td class="stat-value"><strong>Mecánicas previstas:</strong> golpes pesados únicos, bloqueos, control de tempo (±35%).<br><strong>Dinámicas esperadas:</strong> elegir bien los duelos; perder una máquina duele.<br><strong>Estéticas buscadas:</strong> desafío, maestría y sensación de poder preciso.</td></tr>
      </table>

      <h2>9.3 Intensidad Objetivo por Motivación (Quantic Foundry)</h2>
      <p>Escala: <strong>A</strong> alta, <strong>M</strong> media, <strong>B</strong> baja. La columna de modo mide lo que el modo ofrece al jugador, sin importar la facción.</p>
      <table class="stats-table">
        <tr><td class="stat-label">Par / motivación</td><td class="stat-value">Corte</td><td class="stat-value">Procesión</td><td class="stat-value">Verdín</td><td class="stat-value">Relojeros</td><td class="stat-value">Escaramuza</td><td class="stat-value">Campaña</td></tr>
        <tr><td class="stat-label">Acción — Destrucción</td><td class="stat-value">M</td><td class="stat-value">A</td><td class="stat-value">B</td><td class="stat-value">M</td><td class="stat-value">M</td><td class="stat-value">M</td></tr>
        <tr><td class="stat-label">Acción — Excitación</td><td class="stat-value">B</td><td class="stat-value">A</td><td class="stat-value">B</td><td class="stat-value">M</td><td class="stat-value">A</td><td class="stat-value">M</td></tr>
        <tr><td class="stat-label">Social — Competición</td><td class="stat-value">M</td><td class="stat-value">A</td><td class="stat-value">M</td><td class="stat-value">M</td><td class="stat-value">A</td><td class="stat-value">B</td></tr>
        <tr><td class="stat-label">Social — Comunidad</td><td class="stat-value">B</td><td class="stat-value">B</td><td class="stat-value">B</td><td class="stat-value">B</td><td class="stat-value">B</td><td class="stat-value">B</td></tr>
        <tr><td class="stat-label">Maestría — Desafío</td><td class="stat-value">A</td><td class="stat-value">M</td><td class="stat-value">M</td><td class="stat-value">A</td><td class="stat-value">M</td><td class="stat-value">A</td></tr>
        <tr><td class="stat-label">Maestría — Estrategia</td><td class="stat-value">A</td><td class="stat-value">M</td><td class="stat-value">A</td><td class="stat-value">A</td><td class="stat-value">A</td><td class="stat-value">A</td></tr>
        <tr><td class="stat-label">Logro — Compleción</td><td class="stat-value">A</td><td class="stat-value">M</td><td class="stat-value">M</td><td class="stat-value">M</td><td class="stat-value">B</td><td class="stat-value">A</td></tr>
        <tr><td class="stat-label">Logro — Poder</td><td class="stat-value">A</td><td class="stat-value">M</td><td class="stat-value">M</td><td class="stat-value">A</td><td class="stat-value">M</td><td class="stat-value">M</td></tr>
        <tr><td class="stat-label">Inmersión — Fantasía</td><td class="stat-value">A</td><td class="stat-value">A</td><td class="stat-value">A</td><td class="stat-value">A</td><td class="stat-value">M</td><td class="stat-value">A</td></tr>
        <tr><td class="stat-label">Inmersión — Historia</td><td class="stat-value">M</td><td class="stat-value">M</td><td class="stat-value">M</td><td class="stat-value">M</td><td class="stat-value">B</td><td class="stat-value">A</td></tr>
        <tr><td class="stat-label">Creatividad — Diseño</td><td class="stat-value">B</td><td class="stat-value">B</td><td class="stat-value">A</td><td class="stat-value">B</td><td class="stat-value">M</td><td class="stat-value">B</td></tr>
        <tr><td class="stat-label">Creatividad — Descubrimiento</td><td class="stat-value">M</td><td class="stat-value">M</td><td class="stat-value">A</td><td class="stat-value">B</td><td class="stat-value">A</td><td class="stat-value">M</td></tr>
      </table>
      <p>Lectura rápida: la <strong>Corte</strong> sirve sobre todo a Poder, Estrategia y Desafío (más Compleción); la <strong>Procesión</strong> a Excitación, Destrucción y Competición; el <strong>Verdín</strong> a Estrategia, Descubrimiento y Diseño; los <strong>Relojeros</strong> a Desafío, Estrategia y Poder. La Comunidad es baja en todo porque hoy no existe juego con otras personas.</p>

      <h2>9.4 Etiquetas <em>motivation_tags</em></h2>
      <p>Cada unidad, facción, modo y misión lleva hasta tres etiquetas, la principal primero. Los ids son los de las 12 motivaciones: <em>destruction, excitement, competition, community, challenge, strategy, completion, power, fantasy, story, design, discovery</em>. Hoy viven solo en esta Biblia; si el juego las necesita (por ejemplo, para elegir consejos o estadísticas), se pasarán a <em>src/sim/config.ts</em>, que sigue siendo la fuente de verdad de las cifras.</p>

      <h3>Facciones y modos</h3>
      <table class="stats-table">
        <tr><td class="stat-label">Corte Sepulcral</td><td class="stat-value">power, strategy, challenge</td></tr>
        <tr><td class="stat-label">Procesión del Alba Falsa</td><td class="stat-value">excitement, destruction, competition</td></tr>
        <tr><td class="stat-label">El Verdín (futuro)</td><td class="stat-value">strategy, discovery, design</td></tr>
        <tr><td class="stat-label">Relojeros del Eco (futuro)</td><td class="stat-value">challenge, strategy, power</td></tr>
        <tr><td class="stat-label">Modo escaramuza contra la IA</td><td class="stat-value">competition, strategy, discovery</td></tr>
        <tr><td class="stat-label">Modo campaña</td><td class="stat-value">story, challenge, completion</td></tr>
      </table>

      <h3>Unidades y héroes</h3>
      <table class="stats-table">
        <tr><td class="stat-label">Caballero de la Muerte</td><td class="stat-value">power, strategy (muro que obliga a decidir quién tanquea)</td></tr>
        <tr><td class="stat-label">Ballestera Espectral</td><td class="stat-value">strategy, challenge (proteger y posicionar a distancia)</td></tr>
        <tr><td class="stat-label">Nigromante de la Plaga</td><td class="stat-value">power, fantasy, strategy (la marea que invoca)</td></tr>
        <tr><td class="stat-label">Gólem de Lápidas</td><td class="stat-value">destruction, power (asedio de 2,2 contra estructuras)</td></tr>
        <tr><td class="stat-label">Esqueleto (Expediente)</td><td class="stat-value">power, completion (el contador de tres bajas)</td></tr>
        <tr><td class="stat-label">Incursor de Alba</td><td class="stat-value">excitement, destruction, competition (rush a estructuras)</td></tr>
        <tr><td class="stat-label">Hechicera del Precio</td><td class="stat-value">destruction, excitement (golpe en área)</td></tr>
        <tr><td class="stat-label">Corredora de Antorcha</td><td class="stat-value">excitement, discovery, competition (explora y acelera)</td></tr>
        <tr><td class="stat-label">Penitente de la Brasa</td><td class="stat-value">excitement, destruction, fantasy (furia al límite)</td></tr>
        <tr><td class="stat-label">La Gran Archivista</td><td class="stat-value">power, strategy, story</td></tr>
        <tr><td class="stat-label">La Penitente del Último Recuerdo</td><td class="stat-value">excitement, destruction, story (gasta vida por poder)</td></tr>
        <tr><td class="stat-label">Campamentos del Olvido y reliquias</td><td class="stat-value">discovery, challenge, power</td></tr>
        <tr><td class="stat-label">Piedras de Canto y pozos</td><td class="stat-value">design, strategy (dónde y cuándo extender la red)</td></tr>
      </table>

      <h3>Misiones</h3>
      <table class="stats-table">
        <tr><td class="stat-label">I-1 El Primer Expediente</td><td class="stat-value">discovery, power, story</td></tr>
        <tr><td class="stat-label">I-2 Pozos del Silencio</td><td class="stat-value">strategy, design, completion</td></tr>
        <tr><td class="stat-label">I-3 Muro de Nombres</td><td class="stat-value">strategy, design, challenge</td></tr>
        <tr><td class="stat-label">I-4 Procesión de Sombras</td><td class="stat-value">discovery, challenge, strategy</td></tr>
        <tr><td class="stat-label">I-5 El Reloj del Olvido</td><td class="stat-value">challenge, strategy, excitement</td></tr>
        <tr><td class="stat-label">I-6 El Rey de las Cenizas</td><td class="stat-value">challenge, destruction, story</td></tr>
        <tr><td class="stat-label">II-1 La Primera Brasa</td><td class="stat-value">excitement, destruction, power</td></tr>
        <tr><td class="stat-label">II-2 Lámparas del Camino</td><td class="stat-value">strategy, challenge, completion</td></tr>
        <tr><td class="stat-label">II-3 El Último Instante</td><td class="stat-value">strategy, challenge, design</td></tr>
        <tr><td class="stat-label">II-4 Ríos de Fuego Azul</td><td class="stat-value">excitement, challenge, discovery</td></tr>
        <tr><td class="stat-label">II-5 La Cadena de Pozos</td><td class="stat-value">strategy, completion, challenge</td></tr>
        <tr><td class="stat-label">II-6 La Sombra del Alba</td><td class="stat-value">challenge, excitement, story</td></tr>
      </table>
      <p>Todas las misiones suman <em>completion</em> y <em>story</em> a través de sus objetivos opcionales y sus actas, aunque no siempre sea su etiqueta principal.</p>

      <h2>9.5 Combinaciones para Móvil</h2>
      <p>En el móvil las sesiones son cortas y el control cabe en un pulgar, así que lo que importa es qué <em>combinación</em> de motivaciones cabe en cinco a ocho minutos.</p>
      <table class="stats-table">
        <tr><td class="stat-label">Estrategia en sesiones cortas</td><td class="stat-value"><em>strategy + challenge.</em> Hoy: grupos y órdenes de un toque, partida cerrada por el Olvido en unos 7 a 8 minutos. Estado: <strong>hoy</strong>.</td></tr>
        <tr><td class="stat-label">Poder y compleción por misión</td><td class="stat-value"><em>power + completion.</em> Hoy: héroe que sube de nivel, veteranía, actas y objetivos opcionales. Estrellas por misión, modificadores tras el primer cierre y medallas persistentes: <strong>planificado</strong>.</td></tr>
        <tr><td class="stat-label">Acción con un pulgar</td><td class="stat-value"><em>excitement + destruction.</em> Hoy: Procesión veloz y remates sincronizados. Pantalla de estadísticas al final (bajas, estructuras arrasadas, remates) y avisos de racha: <strong>planificado</strong>.</td></tr>
        <tr><td class="stat-label">Descubrir y leer en pausas</td><td class="stat-value"><em>discovery + story.</em> Hoy: actas dentro de la misión. Códice para releer actas, lore y biografías de unidades: <strong>planificado</strong>.</td></tr>
        <tr><td class="stat-label">Competir a solas</td><td class="stat-value"><em>competition + challenge.</em> Hoy: una sola dificultad de IA. Niveles Fácil, Normal y Difícil con resultados guardados: <strong>planificado</strong>.</td></tr>
      </table>

      <h2>9.6 Matriz de Cobertura</h2>
      <p><strong>Sirve</strong>: el modo cubre bien la motivación. <strong>Parcial</strong>: la cubre a medias. <strong>Hueco</strong>: no la cubre.</p>
      <table class="stats-table">
        <tr><td class="stat-label">Par de motivaciones</td><td class="stat-value">Escaramuza contra la IA</td><td class="stat-value">Campaña (Actos I y II)</td><td class="stat-value">Multijugador 1v1</td></tr>
        <tr><td class="stat-label">Acción (Destrucción, Excitación)</td><td class="stat-value">Sirve</td><td class="stat-value">Sirve (más con la Procesión)</td><td class="stat-value">No existe</td></tr>
        <tr><td class="stat-label">Social (Competición, Comunidad)</td><td class="stat-value">Parcial: competición contra IA, sin comunidad</td><td class="stat-value">Hueco</td><td class="stat-value">Futuro</td></tr>
        <tr><td class="stat-label">Maestría (Desafío, Estrategia)</td><td class="stat-value">Sirve</td><td class="stat-value">Sirve</td><td class="stat-value">Futuro</td></tr>
        <tr><td class="stat-label">Logro (Compleción, Poder)</td><td class="stat-value">Parcial: héroe y veteranía, sin progresión persistente</td><td class="stat-value">Sirve (actas, opcionales); medallas planificadas</td><td class="stat-value">Futuro</td></tr>
        <tr><td class="stat-label">Inmersión (Fantasía, Historia)</td><td class="stat-value">Parcial: fantasía fuerte, historia casi nula</td><td class="stat-value">Sirve</td><td class="stat-value">Futuro</td></tr>
        <tr><td class="stat-label">Creatividad (Diseño, Descubrimiento)</td><td class="stat-value">Parcial: descubrimiento sí; diseño limitado a esquina, red y mezcla de cartas</td><td class="stat-value">Parcial: actas, sin diseño</td><td class="stat-value">Futuro</td></tr>
      </table>
      <div class="note-box" style="border-left-color: var(--color-pvp);">
        <strong>Huecos principales:</strong> (1) <strong>Comunidad</strong> y competición real: no hay multijugador, clasificación ni cooperativo; (2) <strong>Diseño</strong>: no hay personalización cosmética, editor de mazos ni de mapas, y la facción que lo serviría (Verdín) aún no existe; (3) <strong>Compleción a largo plazo</strong>: la progresión del 2.7 sigue sin construirse; (4) <strong>Historia fuera de la campaña</strong>: la escaramuza no cuenta nada.
      </div>

      <h2>9.7 Comprobación con Bartle</h2>
      <table class="stats-table">
        <tr><td class="stat-label">Triunfador (actuar sobre el mundo)</td><td class="stat-value">Corte Sepulcral y Relojeros del Eco; objetivos opcionales, veteranía y medallas futuras.</td></tr>
        <tr><td class="stat-label">Asesino (actuar sobre jugadores)</td><td class="stat-value">Procesión del Alba Falsa; rush, remates y estadísticas de bajas.</td></tr>
        <tr><td class="stat-label">Explorador (interactuar con el mundo)</td><td class="stat-value">Verdín (futuro) y, hoy, la niebla, los campamentos, las reliquias y las actas.</td></tr>
        <tr><td class="stat-label">Socializador (interactuar con jugadores)</td><td class="stat-value">Sin cobertura hoy. Es el mismo hueco de Comunidad en Quantic Foundry.</td></tr>
      </table>
      <p>Los dos modelos coinciden en el diagnóstico: tres de los cuatro cuadrantes están servidos y el social no. No se resuelve con una función suelta; depende de decidir si habrá multijugador (ver 5.4).</p>

      <h2>9.8 Qué Hacer con Esto</h2>
      <ul>
        <li><strong>Prioridad de construcción:</strong> primero lo que sirve a muchos perfiles con poco costo (estadísticas finales, estrellas por misión, dificultad de IA, códice, contador del Expediente visible); después lo que exige sistemas nuevos (progresión persistente, facciones nuevas, multijugador).</li>
        <li><strong>Regla de coherencia:</strong> cada función nueva debe nombrar la motivación que sirve. Si no sirve a ninguna, no entra (refuerza el pilar "diversión ante todo" del 1.3).</li>
        <li><strong>Identidad por facción:</strong> el jugador debe <em>ver</em> la motivación en pantalla: el contador del Expediente de la Corte, la velocidad y el sacrificio de vida de la Procesión.</li>
      </ul>

      <h2>9.9 Cómo Confirmarlo</h2>
      <p>Las intensidades de 9.3 son una hipótesis. Para contrastarlas: pedir a los probadores que completen el perfil de motivaciones de Quantic Foundry antes de jugar, anotar qué facción y modo eligen y cuánto duran sus sesiones, y comparar con las etiquetas de 9.4. Si una facción atrae a perfiles distintos de los previstos, se corrigen las etiquetas o la facción, no al revés.</p>

      <h2>9.10 Fuentes</h2>
      <ul>
        <li>Quantic Foundry, Gamer Motivation Model: <a href="https://quanticfoundry.com/">quanticfoundry.com</a>, y <a href="https://quanticfoundry.com/2015/07/20/how-we-developed-the-gamer-motivation-profile-v2/">cómo se desarrolló el perfil v2</a>.</li>
        <li>Hunicke, R., LeBlanc, M. y Zubek, R. (2004). <em>MDA: A Formal Approach to Game Design and Game Research</em>. <a href="https://users.cs.northwestern.edu/~hunicke/MDA.pdf">PDF</a>.</li>
        <li>Bartle, R. (1996). <em>Hearts, Clubs, Diamonds, Spades: Players Who Suit MUDs</em>. <a href="https://mud.co.uk/richard/hcds.htm">texto</a>.</li>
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
