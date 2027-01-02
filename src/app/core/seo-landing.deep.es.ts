import type { DeepGuides } from './seo-landing.deep';

const CTA = 'Descargar en App Store';

export const DEEP: DeepGuides = {
  'what-is-a-vpn': {
    h1: '¿Qué es una VPN y para qué sirve en el iPhone?',
    lead:
      'Una VPN cifra la conexión entre tu teléfono y un servidor. El dueño del Wi‑Fi y tu operador no ven qué sitios abres, y el sitio ve otra dirección IP.',
    sections: [
      {
        title: 'Qué hace una VPN, explicado fácil',
        body:
          'Sin VPN, tu teléfono habla directamente con los sitios a través de la red en la que estés: el Wi‑Fi de casa, el de una cafetería, los datos del operador. HTTPS oculta el contenido de la mayoría de las páginas, pero la red ve igualmente a qué sitios te conectas. Con una VPN, todo viaja primero cifrado hasta un servidor y desde ahí sigue hasta el sitio. La red ve una sola conexión cifrada. El sitio ve la dirección IP del servidor en lugar de la tuya.',
        image: 'connect',
        imageCaption: 'Un toque en Conectar activa la VPN.',
      },
      {
        title: 'Qué significa VPN en los ajustes del iPhone',
        body:
          'El iPhone y Android tienen un apartado VPN en los ajustes, pero ninguna VPN lista para usar detrás. Aparece algo ahí cuando instalas una app de VPN o cuando tu empresa o tu escuela añade un perfil. El icono VPN en el iPhone, o una llave pequeña en Android, indica que ahora mismo hay una VPN conectada. ¿No la reconoces? Mira qué app o perfil la creó: en el iPhone, en Ajustes → General → VPN y gestión de dispositivos; en Android, casi siempre en Ajustes → Red e internet → VPN. Si no la puso nadie de confianza, elimínala.',
      },
      {
        title: '¿VPN activada o desactivada?',
        body:
          'Actívala en las redes que no controlas: cafeterías, hoteles, aeropuertos, Wi‑Fi de invitados. En casa es cuestión de gustos: tu proveedor de internet deja de ver qué sitios abres, pero no es imprescindible. Desactívala si una app o un sitio no funciona con ella o si necesitas toda la velocidad. Dejarla siempre encendida no hace daño: solo gasta algo de batería y de velocidad.',
        image: 'autoconnect',
        imageCaption: 'La conexión automática decide cuándo se activa la VPN.',
      },
      {
        title: 'Lo que una VPN no hace',
        body:
          'No te hace anónimo. Google, Instagram o tu banco siguen sabiendo quién eres cuando inicias sesión, y las cookies funcionan igual. No frena el phishing, las estafas ni los virus. Además, la confianza cambia de manos: en lugar de tu proveedor de internet, es el de la VPN quien puede ver a qué sitios te conectas. Por eso conviene elegir uno que diga quién es y tenga una política de privacidad que puedas leer.',
      },
      {
        title: 'App, VPN del trabajo y extensión: en qué se diferencian',
        body:
          'Una app de VPN cubre todo el dispositivo y sirve para tener privacidad en redes ajenas. La VPN del trabajo o de la universidad te conecta a su red interna, y las reglas las pone el administrador. Una extensión cubre solo el navegador: la de FollowNet para Chrome, por ejemplo, protege Chrome y nada más en el ordenador. Para todas las apps del Mac está la app para Mac.',
      },
      {
        title: 'Cuánto cuesta una VPN y qué significa «gratis»',
        body:
          'Los servidores cuestan dinero, así que toda VPN gratis tiene una contrapartida. Las buenas limitan el tráfico o los servidores; las malas ganan dinero con tus datos. FollowNet Free te da servidores básicos y un límite semanal de tráfico que se reinicia cada lunes. Alcanza para mensajes, correo y navegar en un Wi‑Fi público, no para horas de video. Premium abre todos los servidores, quita el límite semanal y funciona en hasta 5 dispositivos.',
      },
    ],
    steps: {
      title: 'Cómo probar una VPN en el teléfono',
      items: [
        'Descarga FollowNet en el App Store o en Google Play.',
        'Ábrela y sigue como invitado, o inicia sesión con Apple, Google o un código por correo.',
        'Toca Conectar. Ubicación óptima ya ha elegido el servidor con menor ping.',
        'Permite la VPN cuando el teléfono lo pida. Solo lo pide la primera vez.',
        'Busca el icono VPN en el iPhone o la llave en Android y abre algunos sitios.',
        'Para apagarla, toca Desconectar. Internet vuelve a funcionar como antes.',
      ],
    },
    table: {
      title: 'Quién ve qué, sin VPN y con VPN',
      head: ['Quién', 'Sin VPN', 'Con VPN'],
      rows: [
        ['El dueño del Wi‑Fi', 'A qué sitios te conectas', 'Una conexión cifrada con un servidor'],
        ['Tu proveedor u operador', 'A qué sitios te conectas', 'Que usas una VPN y cuántos datos gastas'],
        ['El sitio web', 'Tu dirección IP', 'La dirección IP del servidor VPN'],
        ['Los servicios donde iniciaste sesión', 'Quién eres', 'Siguen sabiendo quién eres'],
        ['El proveedor de la VPN', 'Nada', 'A qué sitios te conectas'],
      ],
    },
    bullets: [
      'Cifra el camino entre tu dispositivo y el servidor VPN',
      'Los sitios ven la IP del servidor, no la tuya',
      'Es más útil en redes Wi‑Fi que no controlas',
      'No es un antivirus ni te hace anónimo',
      'Plan gratis con límite semanal que se reinicia el lunes',
    ],
    cta: CTA,
    faq: [
      { q: '¿Qué significan las siglas VPN?', a: 'Virtual Private Network, es decir, red privada virtual. «Virtual» porque la conexión privada la crea un programa sobre el internet de siempre, sin un cable aparte.' },
      { q: '¿El iPhone ya trae una VPN?', a: 'Trae los ajustes de VPN, pero no el servicio. Necesitas una app o los datos de acceso de tu empresa o escuela. El Relay privado de iCloud+ cubre sobre todo Safari y no es una VPN.' },
      { q: '¿Una VPN es lo mismo que el modo incógnito?', a: 'No. El modo incógnito solo evita guardar historial y cookies en el dispositivo. La red sigue viendo a qué sitios te conectas. La VPN se lo oculta a la red, pero no borra el historial.' },
      { q: '¿Una VPN hace más lento internet?', a: 'Un poco, porque los datos pasan antes por el servidor. Con uno cercano, la diferencia suele ser pequeña. Speed Test en FollowNet muestra tus cifras reales.' },
      { q: '¿La VPN gasta datos móviles o da internet gratis?', a: 'No da internet gratis. Todo lo que haces sigue contando en tu plan, con un pequeño extra por el cifrado.' },
      { q: '¿Es legal usar una VPN?', a: 'En la mayoría de los países sí, también en España y México. Algunos la restringen, así que compruébalo antes de viajar. Lo que es ilegal sin VPN lo sigue siendo con ella.' },
      { q: '¿Cómo quito la VPN del teléfono?', a: 'Borra la app de VPN. Si la creaste a mano en el iPhone, abre Ajustes → General → VPN y gestión de dispositivos → VPN, toca el botón de información que hay al lado y elimina la configuración.' },
    ],
  },

  'how-vpn-works': {
    h1: 'Cómo funciona una VPN en el iPhone: túnel, protocolos, servidores y DNS',
    lead:
      'Una VPN parece un simple interruptor, pero detrás trabajan cuatro piezas: un túnel cifrado, el protocolo que lo construye, el servidor por el que sale tu tráfico y el resolvedor DNS que traduce nombres en direcciones. Las repasamos una a una con FollowNet en el iPhone como ejemplo.',
    sections: [
      {
        title: '1. El túnel',
        body:
          'Cuando tocas Conectar, FollowNet pide a iOS que inicie una Network Extension. Esta abre una conexión cifrada con un servidor VPN e iOS envía por ella el tráfico del dispositivo. Cada paquete se cifra en el iPhone, viaja al servidor, allí se descifra y sigue hasta su destino. Las respuestas vuelven por el mismo camino. Para la red de la cafetería o del hotel, todo parece un único flujo cifrado hacia una dirección.',
      },
      {
        title: '2. El protocolo',
        body:
          'El protocolo decide cómo se negocia el túnel y cómo se empaquetan los datos. WireGuard es ligero y rápido en redes tranquilas. IKEv2 retoma bien el túnel al pasar de Wi‑Fi a LTE. AmneziaWG mantiene el núcleo de WireGuard pero cambia cómo se ve el tráfico; Hysteria2 funciona sobre QUIC y aguanta pérdidas de paquetes; VLESS Reality disfraza la conexión de HTTPS normal. Smart Connect elige por ti.',
        image: 'protocol',
        imageCaption: 'Protocolos de FollowNet. Smart elige uno y cambia automáticamente si hace falta.',
      },
      {
        title: '3. El servidor (punto de salida)',
        body:
          'En el servidor tu tráfico sale del túnel hacia internet. Las webs ven la IP de ese servidor y su ubicación aproximada. Un servidor más cercano suele implicar menos latencia; otro país cambia qué versión regional de algunos servicios ves. En FollowNet la lista de servidores muestra el ping de cada ubicación y «Ubicación óptima» elige una rápida automáticamente.',
        image: 'servers',
        imageCaption: 'La lista de servidores con ping, ubicaciones Free y Premium y favoritos.',
      },
      {
        title: '4. DNS',
        body:
          'Antes de abrir una web, el iPhone tiene que traducir el nombre (example.com) a una dirección IP. Eso es DNS. Mientras FollowNet está conectado, eliges quién responde: el resolvedor predeterminado o ajustes como Cloudflare, Google, Quad9 o AdGuard (que además bloquea dominios de anuncios y rastreadores). El DNS es independiente del cifrado: decide quién traduce los nombres, no si el túnel está cifrado.',
        image: 'dns',
        imageCaption: 'Ajustes → DNS: elige un resolvedor para privacidad, velocidad o filtrado.',
      },
      {
        title: 'Cómo encaja todo: Smart Connect y perfiles',
        body:
          'Smart Connect se ocupa del protocolo: empieza por la opción con más probabilidades de funcionar en tu red y sube por una escalera de alternativas si la conexión falla o el tráfico no pasa. Los perfiles de red reúnen protocolo, DNS, conexión automática y modo de servidor en un toque: por ejemplo Public Wi‑Fi (WireGuard, Quad9, solo Wi‑Fi, servidor más rápido) o Travel (IKEv2, Cloudflare, siempre).',
      },
      {
        title: 'Dónde termina la protección',
        body:
          'El cifrado termina en el servidor VPN. A partir de ahí tu tráfico viaja como cualquier otro, así que el HTTPS de las propias webs sigue importando. La VPN tampoco funciona antes de completar la página de acceso de la Wi‑Fi de un hotel o aeropuerto: esos portales cautivos necesitan primero una conexión directa. Y en un ordenador, la extensión de FollowNet para Chrome es un proxy del navegador: protege las pestañas de Chrome, no todas las apps.',
      },
    ],
    steps: {
      title: 'Comprueba cada capa tú mismo',
      items: [
        'Conéctate con el protocolo en Smart y fíjate en qué protocolo indica FollowNet.',
        'Abre Speed Test y mide latencia, descarga y subida en el servidor actual.',
        'Cambia a un servidor de otro país y repite: la latencia depende de la distancia.',
        'Cambia el DNS a Quad9 o AdGuard en Ajustes y recarga algunas webs.',
        'Prueba el perfil Public Wi‑Fi o Travel para fijar todas las capas a la vez.',
      ],
    },
    table: {
      title: 'Las cuatro capas de un vistazo',
      head: ['Capa', 'Qué decide', 'Dónde cambiarla en FollowNet'],
      rows: [
        ['Túnel', 'El tráfico va cifrado entre iPhone y servidor', 'Botón Conectar'],
        ['Protocolo', 'Cómo se construye el túnel y cómo se ve en la red', 'Ajustes → Protocolo VPN'],
        ['Servidor', 'Por dónde sale el tráfico y qué IP ven las webs', 'Lista de servidores / Ubicación óptima'],
        ['DNS', 'Quién traduce los nombres de las webs', 'Ajustes → DNS'],
      ],
    },
    bullets: [
      'Túnel, protocolo, servidor y DNS son capas distintas',
      'Smart Connect elige el protocolo y cambia automáticamente',
      'El servidor determina la latencia y la IP que ven las webs',
      'Los ajustes de DNS cambian el resolvedor, no el cifrado',
      'Los perfiles de red fijan todas las capas en un toque',
    ],
    cta: CTA,
    faq: [
      { q: '¿Mi proveedor ve que uso una VPN?', a: 'Normalmente ve que estás conectado a un servidor VPN, pero no lo que va dentro del túnel. Protocolos como VLESS Reality hacen que la conexión se parezca más a HTTPS normal.' },
      { q: '¿La VPN cifra el tráfico que ya es HTTPS?', a: 'Sí, añade una segunda capa. HTTPS protege el contenido; la VPN además oculta a la red local a qué webs te conectas.' },
      { q: '¿Por qué algunas apps se comportan distinto con VPN?', a: 'Algunos servicios ajustan contenidos o controles de seguridad según la IP y el país del servidor. Suele ayudar un servidor más cercano.' },
      { q: '¿Todo el tráfico del iPhone pasa por el túnel?', a: 'Mientras la VPN está conectada, iOS envía por ella el tráfico del dispositivo. Algunos servicios del sistema y el tráfico de red local siguen reglas propias de Apple.' },
    ],
  },

  'do-i-need-a-vpn': {
    h1: '¿Necesito una VPN en el iPhone? Una lista de comprobación honesta',
    lead:
      'No necesitas una VPN para todo, pero en varias situaciones habituales es la protección más sencilla que puedes añadir. Esta lista te ayuda a decidir según cómo usas de verdad el teléfono, sin alarmismo.',
    sections: [
      {
        title: 'Cuándo una VPN ayuda claramente',
        body:
          'El caso clásico es la Wi‑Fi pública y de invitados: cafeterías, aeropuertos, hoteles, coworkings y redes de congresos se comparten con desconocidos y las gestiona gente que no conoces. Una VPN cifra todo entre tu iPhone y el servidor VPN, así que el hotspot no ve qué servicios usas. También ayuda con SIM de viaje y en redes que ralentizan o filtran ciertos servicios.',
      },
      {
        title: 'Cuándo ayuda un poco',
        body:
          'En casa, con tu propio router, una VPN aporta sobre todo privacidad frente a tu proveedor, que de otro modo ve los dominios que visitas. Si compartes la red con invitados o compañeros de piso, es otra razón. Quien trabaja en remoto y cambia de red varias veces al día gana con un canal cifrado constante.',
      },
      {
        title: 'Cuándo una VPN no resuelve el problema',
        body:
          'Una VPN no frena correos de phishing, webs fraudulentas, contraseñas débiles ni malware. No te hace anónimo ante servicios en los que has iniciado sesión. No garantiza el acceso a cualquier catálogo de streaming y no sustituye a la VPN corporativa si tu empresa la exige. Si eso es lo que te preocupa, empieza por actualizaciones, un gestor de contraseñas y la verificación en dos pasos.',
      },
      {
        title: 'Una forma sencilla de decidir',
        body:
          'Piensa en la última semana. Si te conectaste al menos una vez a una red que no controlas, conviene tener una VPN preparada. Configúrala para no tener que acordarte: la conexión automática de FollowNet puede activar la VPN cada vez que te unes a una Wi‑Fi sin tocar los datos móviles, o siempre, en cualquier red.',
        image: 'autoconnect',
        imageCaption: 'Conexión automática: desactivada, solo Wi‑Fi, solo LTE o siempre.',
      },
      {
        title: '¿Gratis o de pago?',
        body:
          'Prueba antes de pagar. FollowNet Free es una VPN real con tráfico semanal, los mismos protocolos y Smart Connect, sin tarjeta. Premium elimina el límite semanal, abre ubicaciones Premium y cubre hasta cinco dispositivos. Si Free te basta para cafeterías y viajes, quizá nunca necesites más.',
      },
    ],
    steps: {
      title: 'Configura una VPN en la que no tengas que pensar',
      items: [
        'Instala FollowNet e inicia sesión con un código por correo.',
        'Conéctate una vez y permite la configuración VPN de iOS.',
        'Abre Ajustes → Conexión automática y elige «Solo Wi‑Fi» (o «Siempre»).',
        'Deja el protocolo en Smart para que las redes difíciles se gestionen solas.',
        'Al cabo de una semana mira Estadísticas para ver cuánto tráfico usas de verdad.',
      ],
    },
    table: {
      title: 'Tu situación y si una VPN ayuda',
      head: ['Situación', '¿Ayuda una VPN?', 'Por qué'],
      rows: [
        ['Wi‑Fi de cafetería, aeropuerto u hotel', 'Sí, claramente', 'Red compartida gestionada por desconocidos'],
        ['SIM de viaje o roaming', 'Sí', 'Red desconocida, a veces filtrada'],
        ['Tu Wi‑Fi de casa', 'Algo', 'Privacidad frente al proveedor'],
        ['Enlaces de phishing o fraude', 'No', 'Hace falta precaución y herramientas de seguridad, no un túnel'],
        ['Tu empresa exige su VPN', 'Usa la suya', 'La política de la empresa manda'],
      ],
    },
    bullets: [
      'Más valiosa en Wi‑Fi ajena y en viajes',
      'En casa añade privacidad frente al proveedor',
      'No sustituye actualizaciones, contraseñas ni la prudencia con los enlaces',
      'La conexión automática hace la protección automática en Wi‑Fi',
      'El tráfico semanal de Free te deja decidir antes de pagar',
    ],
    cta: CTA,
    faq: [
      { q: '¿Necesito VPN con datos móviles?', a: 'Las redes móviles suelen ser más seguras que la Wi‑Fi abierta. Con LTE, la VPN aporta sobre todo privacidad frente al operador y ayuda en roaming o redes filtradas.' },
      { q: '¿Debo dejar la VPN siempre activa?', a: 'Puedes. «Siempre» la mantiene en todas partes; «Solo Wi‑Fi» es un buen equilibrio si te preocupan sobre todo los hotspots.' },
      { q: '¿iCloud Private Relay sustituye a una VPN?', a: 'Private Relay cubre Safari y parte del tráfico. Una VPN cubre todas las apps del dispositivo y te deja elegir el país del servidor.' },
      { q: '¿Protegerá la VPN la app de mi banco?', a: 'Cifra el tramo en redes poco fiables, lo cual es útil. La seguridad de la banca sigue dependiendo de la app del banco, HTTPS y la seguridad de tu dispositivo.' },
    ],
  },

  'vpn-for-beginners': {
    h1: 'VPN para principiantes: configura FollowNet en el iPhone en cinco minutos',
    lead:
      '¿Nunca has usado una VPN? No necesitas entender de protocolos para estar protegido. Esta guía para principiantes cubre la instalación, el único aviso de iOS que verás, qué significa la pantalla principal y los tres ajustes que conviene conocer.',
    sections: [
      {
        title: 'Lo que necesitas',
        body:
          'Un iPhone o iPad con una versión reciente de iOS, una dirección de correo y unos cinco minutos. FollowNet Free no pide tarjeta. Inicias sesión con un código de un solo uso que llega a tu correo, así que no hay contraseña que inventar ni olvidar.',
      },
      {
        title: 'El aviso de permiso de iOS',
        body:
          'La primera vez que tocas Conectar, iOS muestra un mensaje de que FollowNet quiere añadir una configuración VPN. Es normal en cualquier VPN de App Store: así permite Apple que una app cree un túnel de todo el sistema. Toca «Permitir» y confirma con Face ID o el código. Solo se hace una vez; después conectas con un toque.',
      },
      {
        title: 'Cómo leer la pantalla principal',
        body:
          'Cuando el botón grande se pone verde y arranca el temporizador, estás conectado. Bajo el temporizador FollowNet muestra el protocolo en uso y abajo la ubicación actual con su ping. El icono VPN en la barra de estado confirma que el túnel está activo. Para desconectar, vuelve a tocar el botón.',
        image: 'connect',
        imageCaption: 'Conectado: temporizador, protocolo y ubicación actual de un vistazo.',
      },
      {
        title: 'Tres ajustes que conviene conocer',
        body:
          'Protocolo: déjalo en Smart; FollowNet elige lo que funciona en cada red. Conexión automática: elige «Solo Wi‑Fi» para que la VPN se active en cada hotspot. Ubicación: «Ubicación óptima» para velocidad o un país de la lista. Todo lo demás —DNS, perfiles de red, Atajos— puede esperar hasta que te pique la curiosidad.',
        image: 'settings',
        imageCaption: 'Ajustes: protocolo, DNS, conexión automática, perfiles de red y otros dispositivos.',
      },
      {
        title: 'Si algo no funciona',
        body:
          'La mayoría de problemas tienen causas simples. En la Wi‑Fi de un hotel o aeropuerto, completa primero la página de acceso en Safari y luego conecta. Si la conexión se queda colgada, deja Smart o prueba otra ubicación. En el plan Free, comprueba en Estadísticas que te queda tráfico semanal. Reiniciar la Wi‑Fi soluciona muchos fallos puntuales.',
      },
      {
        title: 'En otros dispositivos',
        body:
          'La misma cuenta funciona en el iPad y en la extensión de FollowNet para Chrome en el ordenador. En un dispositivo nuevo, inicia sesión con el mismo correo o escanea un código QR desde Ajustes → Otros dispositivos en tu teléfono. La extensión de Chrome solo protege las pestañas del navegador; las apps de iPhone y iPad protegen todo el dispositivo.',
      },
    ],
    steps: {
      title: 'Tu primera conexión paso a paso',
      items: [
        'Descarga FollowNet desde App Store y ábrela.',
        'Escribe tu correo y el código que recibas.',
        'Toca el botón grande Conectar.',
        'Toca «Permitir» en el aviso de iOS y confirma con Face ID o el código.',
        'Espera a que arranque el temporizador y aparezca el icono VPN en la barra de estado.',
        'Opcional: Ajustes → Conexión automática → Solo Wi‑Fi.',
      ],
    },
    bullets: [
      'Sin tarjeta ni contraseña: inicio de sesión con código por correo',
      'Permite el aviso de iOS una vez y conecta con un toque',
      'Deja el protocolo en Smart: no hace falta decidir nada técnico',
      '«Solo Wi‑Fi» te protege automáticamente en los hotspots',
      'La misma cuenta funciona en iPad y en Chrome',
    ],
    cta: CTA,
    faq: [
      { q: '¿Es seguro permitir la configuración VPN?', a: 'Sí, en una VPN de App Store es el mecanismo estándar de Apple. Puedes eliminarla cuando quieras en Ajustes de iOS → VPN o borrando la app.' },
      { q: '¿Tengo que cambiar ajustes técnicos?', a: 'No. Los valores predeterminados —protocolo Smart y Ubicación óptima— sirven a la mayoría. La conexión automática es lo único que suele compensar cambiar.' },
      { q: '¿Cómo sé que la VPN está activa?', a: 'El botón de FollowNet está verde con el temporizador en marcha y aparece el icono VPN en la barra de estado del iPhone.' },
      { q: '¿Qué pasa cuando se acaba el tráfico Free?', a: 'Las nuevas conexiones se pausan hasta que se renueva el límite semanal, o puedes pasarte a Premium con tráfico ilimitado.' },
    ],
  },

  'free-vpn-vs-paid': {
    h1: 'VPN gratis o de pago: lo que obtienes (y lo que das) de verdad',
    lead:
      'Las VPN «gratis» van desde planes honestos con límite hasta apps que venden tus datos. Las de pago tampoco son automáticamente mejores. Aquí ves en qué se diferencian de verdad, qué comprobar antes de confiar en una u otra y cómo se comparan Free y Premium en FollowNet.',
    sections: [
      {
        title: 'Cómo se financian las VPN gratis',
        body:
          'Los servidores cuestan dinero, así que toda VPN gratis se financia de algún modo. Los modelos honestos son un plan gratuito limitado que invita a mejorar o la publicidad dentro de la app. Los problemáticos venden datos de navegación, inyectan anuncios en el tráfico o incluyen SDK de rastreo. La política de privacidad y la etiqueta de privacidad de App Store suelen indicarte con cuál estás tratando.',
      },
      {
        title: 'Límites típicos de los planes gratuitos',
        body:
          'Espera un límite de datos (diario, semanal o mensual), menos ubicaciones, servidores más lentos o saturados, anuncios o un tiempo máximo por sesión. Nada de eso es un problema en sí; lo es cuando está oculto. Un buen plan gratuito muestra su límite claramente para que veas cuándo te acercas.',
      },
      {
        title: 'FollowNet Free en la práctica',
        body:
          'FollowNet Free es la misma app con los mismos protocolos, Smart Connect, ajustes de DNS y conexión automática. La diferencia es un límite de tráfico semanal y el conjunto de ubicaciones Free. La pantalla Estadísticas muestra cuánto has usado y cuánto te queda esta semana; el límite se renueva cada semana, no cada día.',
        image: 'stats',
        imageCaption: 'Estadísticas: sesiones, tiempo, datos usados y límite semanal.',
      },
      {
        title: 'Lo que añade Premium',
        body:
          'Premium elimina el límite semanal, desbloquea ubicaciones Premium, permite usar una suscripción en hasta cinco dispositivos y quita los anuncios. Se compra en App Store como suscripción mensual o anual; la anual incluye una breve prueba gratuita que aparece en la ventana de pago de Apple. El cifrado es el mismo en ambos planes: pagas capacidad y opciones, no «más seguridad».',
        image: 'premium',
        imageCaption: 'Premium: tráfico ilimitado, todos los servidores Premium, Smart Connect y hasta cinco dispositivos.',
      },
      {
        title: 'Señales de alarma en cualquier VPN',
        body:
          'Ten cuidado con apps sin empresa ni política de privacidad claras, que prometen «100 % de anonimato», muestran cuentas atrás falsas o dicen tener miles de servidores en todos los países. Revisa también cómo se cancela: las suscripciones compradas en App Store se gestionan y cancelan en cualquier momento desde los ajustes de tu Apple ID.',
      },
    ],
    table: {
      title: 'FollowNet Free y Premium',
      head: ['', 'Free', 'Premium'],
      rows: [
        ['Tráfico', 'Límite semanal visible en la app', 'Ilimitado'],
        ['Ubicaciones', 'Ubicaciones Free', 'Free + Premium'],
        ['Protocolos y Smart Connect', 'Incluidos', 'Incluidos'],
        ['DNS, conexión automática, Speed Test', 'Incluidos', 'Incluidos'],
        ['Dispositivos', 'Tus dispositivos dentro del límite Free', 'Hasta 5 dispositivos'],
        ['Anuncios', 'Pueden aparecer en algunas regiones', 'Sin anuncios'],
      ],
    },
    steps: {
      title: 'Cómo decidir en una semana',
      items: [
        'Usa FollowNet Free en las redes que usas de verdad: cafetería, oficina, viajes.',
        'Al final de la semana revisa Estadísticas.',
        'Si no superaste el límite y las ubicaciones Free te sirvieron, quédate en Free.',
        'Si llegaste al límite o necesitas una ubicación Premium concreta, plantéate Premium.',
        'Si dudas, empieza con el plan mensual y pásate al anual más adelante.',
      ],
    },
    bullets: [
      'Toda VPN gratis se financia de algún modo: comprueba cómo',
      'Un buen plan gratuito muestra sus límites abiertamente',
      'FollowNet Free: mismos protocolos, límite de tráfico semanal',
      'Premium: ilimitado, más ubicaciones, hasta cinco dispositivos',
      'El cifrado no depende del plan',
    ],
    cta: CTA,
    faq: [
      { q: '¿FollowNet Free es realmente gratis?', a: 'Sí. No hace falta tarjeta. Tienes un límite de tráfico semanal; Premium es opcional.' },
      { q: '¿Una VPN de pago es más segura que una gratis?', a: 'No automáticamente. La seguridad depende de los protocolos y de las prácticas del proveedor. En FollowNet ambos planes usan el mismo cifrado.' },
      { q: '¿Puedo cancelar Premium cuando quiera?', a: 'Sí. Las suscripciones se gestionan desde tu Apple ID; cancela antes de la renovación y conservas el acceso hasta el final del periodo pagado.' },
      { q: '¿Una suscripción Premium cubre mi iPad?', a: 'Sí, Premium cubre hasta cinco dispositivos con la misma cuenta, incluida la extensión de Chrome.' },
    ],
  },

  'vpn-vs-proxy': {
    h1: 'VPN o proxy: ¿en qué se diferencian y cuál necesitas?',
    lead:
      'Tanto una VPN como un proxy envían tu tráfico a través de otro servidor, por eso se confunden a menudo. La diferencia real es el alcance: una VPN cubre todo el dispositivo; un proxy, normalmente una sola app, casi siempre el navegador. Aquí ves cuándo conviene cada uno, con la app de FollowNet para iPhone y su extensión para Chrome como ejemplos.',
    sections: [
      {
        title: 'Qué hace un proxy',
        body:
          'Un proxy es un servidor que reenvía las peticiones de una aplicación. Lo configuras en esa app —casi siempre el navegador— y solo su tráfico pasa por él. Muchos proxies no cifran nada por sí mismos; los seguros usan conexiones cifradas, pero el alcance sigue limitado a la app configurada.',
      },
      {
        title: 'Qué hace una VPN',
        body:
          'Una VPN crea un túnel cifrado a nivel de sistema. En el iPhone, FollowNet usa Network Extension de Apple, así que Safari, mensajería, correo, juegos y servicios del sistema pasan por el túnel mientras está activo. No configuras cada app por separado, y también quedan cubiertas las apps que ignoran los ajustes de proxy.',
      },
      {
        title: 'FollowNet usa ambos, en dispositivos distintos',
        body:
          'En iPhone e iPad, FollowNet es una VPN completa para todo el dispositivo. En el ordenador, la extensión de FollowNet para Chrome funciona como proxy del navegador: protege las pestañas de Chrome con la misma cuenta y añade un Kill Switch del navegador opcional, listas de anuncios y rastreadores y enrutamiento por web. No cubre Slack, Zoom ni otras apps de escritorio.',
      },
      {
        title: 'Cuándo basta un proxy',
        body:
          'Si solo necesitas proteger la navegación en un portátil —por ejemplo en una cafetería o una oficina compartida—, un proxy del navegador es ligero, se activa rápido y no toca el resto del sistema. Con el enrutamiento por web puedes enviar por él solo algunas webs y dejar las demás en directo.',
      },
      {
        title: 'Cuándo quieres una VPN',
        body:
          'En cuanto importan apps fuera del navegador —mensajería, correo, banca, juegos, llamadas—, necesitas una VPN de sistema. En el teléfono casi siempre es así, por eso FollowNet en iOS es una VPN y no un proxy.',
      },
    ],
    table: {
      title: 'VPN y proxy, lado a lado',
      head: ['', 'VPN (FollowNet iOS)', 'Proxy (FollowNet Chrome)'],
      rows: [
        ['Alcance', 'Todas las apps del dispositivo', 'Solo pestañas del navegador'],
        ['Configuración', 'Un permiso de iOS y luego un toque', 'Instalar la extensión e iniciar sesión'],
        ['Cifrado', 'Todo el túnel hasta el servidor VPN', 'Tráfico del navegador hasta el proxy'],
        ['Kill Switch', 'Reglas de conexión automática de iOS', 'Kill Switch del navegador'],
        ['Ideal para', 'Teléfonos, protección de todas las apps', 'Navegar con portátil en lugares públicos'],
      ],
    },
    steps: {
      title: 'Cómo elegir en la práctica',
      items: [
        'En iPhone o iPad: instala la app FollowNet; cubre todas las apps.',
        'En un portátil donde solo navegas: añade la extensión de FollowNet para Chrome.',
        'Inicia sesión en ambos con el mismo correo: cuenta y plan son compartidos.',
        'Usa el enrutamiento por web en Chrome si solo algunas webs deben ir por el proxy.',
      ],
    },
    bullets: [
      'Proxy: una app (normalmente el navegador); VPN: todo el dispositivo',
      'FollowNet en iPhone es una VPN de sistema con Network Extension',
      'FollowNet para Chrome es un proxy del navegador con Kill Switch y enrutamiento',
      'Una cuenta y un plan para ambos',
      'Mensajería, llamadas y banca necesitan VPN, no un proxy de navegador',
    ],
    cta: CTA,
    faq: [
      { q: '¿Un proxy es menos seguro que una VPN?', a: 'No necesariamente para el tráfico que cubre, pero cubre menos. Todo lo que queda fuera de la app configurada va sin protección.' },
      { q: '¿Hay app VPN de FollowNet para Mac o Windows?', a: 'Hoy FollowNet se centra en iPhone/iPad y en la extensión de Chrome para navegar en el ordenador.' },
      { q: '¿Puedo usar la app del iPhone y la extensión de Chrome a la vez?', a: 'Sí, con la misma cuenta. Premium cubre hasta cinco dispositivos.' },
      { q: '¿La extensión de Chrome oculta mi IP a las webs?', a: 'Para las webs abiertas en Chrome a través del proxy, las webs ven la dirección del servidor proxy.' },
    ],
  },

  'what-is-dns-leak': {
    h1: 'Prueba de fuga de DNS: qué es una fuga y cómo corregirla',
    lead:
      'Hay fuga de DNS cuando tu teléfono consulta los sitios fuera de la VPN y tu proveedor sigue viendo cada sitio que abres. Así la detectas y la corriges.',
    sections: [
      {
        title: 'Qué es una fuga de DNS',
        body:
          'Antes de abrir un sitio, tu teléfono le pregunta a un servidor DNS cuál es su dirección. Con la VPN activa, esas consultas deberían viajar por el túnel hasta el resolvedor de la VPN. Hay fuga cuando van a tu proveedor de internet, a tu operador móvil o a la red Wi‑Fi. Las páginas siguen cifradas, pero la lista de dominios que visitas, no.',
      },
      {
        title: 'Qué revela una fuga y qué no',
        body:
          'Quien recibe las consultas filtradas ve cada dominio y tu IP real, así que puede asociar tu navegación contigo. No ve el contenido de las páginas, los mensajes ni las contraseñas: HTTPS los sigue protegiendo. Una fuga es un problema de privacidad, no una señal de que alguien entró en tu dispositivo.',
      },
      {
        title: 'Por qué se filtra el DNS',
        body:
          'Casi siempre un ajuste se impone a la VPN: un servidor DNS escrito a mano en el Wi‑Fi o el router, el DNS privado de Android, el DNS seguro del navegador o un perfil de configuración VPN antiguo. Otras fugas ocurren cuando la VPN se cae y las consultas vuelven a la red local unos segundos, o cuando la red usa IPv6 y la VPN solo cubre IPv4. Los sitios que dejas fuera de la VPN con el túnel dividido aparecen fuera de ella, y es lo esperado.',
      },
      {
        title: 'Cómo corregir una fuga de DNS en iPhone, Android y Mac',
        body:
          'iPhone y iPad: en Ajustes → Wi‑Fi → ⓘ → Configurar DNS elige Automático y borra los perfiles que no reconozcas en Ajustes → General → VPN y gestión de dispositivos. Android: deja el DNS privado en Desactivado o Automático con la VPN activa y enciende VPN siempre activada y Bloquear conexiones sin VPN en los ajustes de VPN. Mac: borra los servidores manuales en Ajustes del Sistema → Wi‑Fi → Detalles → DNS. En Chrome o Firefox, desactiva el DNS seguro o usa el mismo resolvedor que en la VPN. Después, reconecta y repite la prueba.',
      },
      {
        title: 'Cómo gestiona FollowNet el DNS',
        body:
          'Con FollowNet conectado, eliges quién responde a las consultas en Ajustes → DNS: Default, Cloudflare, Google, Quad9, AdGuard o AdGuard Family. Ajustes → Kill switch bloquea internet si la VPN se cae de forma inesperada, para que ninguna consulta se escape a la red local mientras se reconecta. FollowNet funciona en iPhone, iPad, Mac y Android con una sola cuenta. El plan Free tiene un límite semanal de tráfico que se reinicia cada lunes.',
        image: 'dns',
        imageCaption: 'Opciones de DNS en FollowNet: Default, Cloudflare, Google, AdGuard, AdGuard Family y Quad9.',
      },
      {
        title: 'Lo que una prueba no demuestra',
        body:
          'Un resultado limpio vale para esta red y este momento. Repite la prueba al cambiar de red, de DNS o de ajustes del navegador. Ninguna VPN puede prometer cero fugas en todos los casos límite del sistema, así que mantén iOS, Android y macOS al día. Para fugas de WebRTC e IPv6, usa la página de comprobación de IP de este sitio: funciona en el navegador y no guarda nada.',
      },
    ],
    steps: {
      title: 'Cómo hacer una prueba de fuga de DNS en dos minutos',
      items: [
        'Apaga la VPN y anota el nombre de tu proveedor en una página de comprobación de IP.',
        'Conecta FollowNet o la VPN que quieras probar.',
        'Abre un sitio de test de fugas DNS como dnsleaktest.com y ejecuta la prueba extendida.',
        'Revisa la lista: deben aparecer servidores de la VPN o del DNS elegido, nunca de tu proveedor.',
        'Repite con datos móviles y en otra red Wi‑Fi.',
      ],
    },
    table: {
      title: 'Qué significa el resultado de la prueba',
      head: ['Resultado', 'Qué significa', 'Qué hacer'],
      rows: [
        ['Solo servidores de la VPN o del DNS elegido', 'No hay fuga de DNS', 'Nada'],
        ['Tu proveedor de internet u operador móvil', 'Fuga de DNS', 'Quita el DNS manual, reconecta y repite la prueba'],
        ['El proveedor de DNS de tu navegador', 'El DNS seguro del navegador se impone a la VPN', 'Desactívalo o usa el resolvedor de la VPN'],
        ['Servidores del hotel, la oficina o la escuela', 'Las consultas salen por la red local', 'Completa el acceso a la red, reconecta y repite'],
        ['Empresa desconocida en el país del servidor VPN', 'Suele ser un socio de hosting o DNS de la VPN', 'Todo bien si no es tu proveedor'],
        ['Fuga solo tras cambiar de red', 'Se escaparon consultas al reconectar', 'Activa el kill switch'],
      ],
    },
    bullets: [
      'Con una fuga de DNS, tu proveedor ve los sitios que visitas aunque uses VPN',
      'Ejecuta la prueba extendida, no solo la estándar',
      'Si tu proveedor aparece en el resultado, hay fuga',
      'El DNS manual, el DNS privado y el DNS seguro del navegador causan la mayoría de las fugas',
      'El kill switch evita fugas cuando la VPN se cae',
    ],
    cta: CTA,
    faq: [
      { q: '¿Es peligrosa una fuga de DNS?', a: 'Expone los dominios que visitas y tu IP real a quien opera el resolvedor, normalmente tu proveedor o el dueño del Wi‑Fi. El contenido de las páginas y las contraseñas siguen protegidos por HTTPS.' },
      { q: '¿Una fuga de DNS revela mi IP?', a: 'Al resolvedor, sí: ve desde qué dirección llega cada consulta. Los sitios que abres siguen viendo la dirección del servidor VPN.' },
      { q: '¿Es segura una prueba de fuga de DNS?', a: 'Sí. El sitio hace que tu dispositivo consulte algunos nombres aleatorios y muestra qué servidores preguntaron. No instalas nada ni revelas más que a cualquier otro sitio.' },
      { q: '¿Puede mi iPhone tener fugas de DNS con la VPN activa?', a: 'Sí, casi siempre por un perfil de configuración antiguo, un DNS escrito a mano para una red Wi‑Fi o una caída de la conexión. Repite la prueba después de cada cambio.' },
      { q: '¿Qué es la protección contra fugas de DNS?', a: 'Es cuando la app de VPN gestiona tus consultas DNS y bloquea el tráfico si el túnel se cae. En FollowNet eliges el resolvedor en Ajustes → DNS y activas Ajustes → Kill switch.' },
      { q: '¿El modo incógnito evita las fugas de DNS?', a: 'No. El modo incógnito solo evita guardar el historial en el dispositivo. Las consultas salen igual que en una ventana normal.' },
    ],
  },

  'vpn-hotel-wifi': {
    h1: 'Usar una VPN en la Wi‑Fi del hotel con tu iPhone',
    lead:
      'La Wi‑Fi del hotel es compartida, a menudo antigua y casi siempre está detrás de una página de acceso. Eso la convierte en uno de los mejores sitios para usar una VPN, y en uno de los más frustrantes si conectas en el orden equivocado. Esta es la rutina que funciona.',
    sections: [
      {
        title: 'Por qué las redes de hotel merecen una VPN',
        body:
          'Todos los huéspedes comparten la misma red, el equipo rara vez se actualiza y no sabes quién la gestiona. Algunos hoteles también registran el tráfico o insertan páginas propias. Una VPN cifra todo entre tu iPhone y el servidor VPN, así que ni otros huéspedes ni el operador ven qué servicios usas.',
      },
      {
        title: 'Primero la página de acceso, después la VPN',
        body:
          'La mayoría de hoteles usan un portal cautivo: la página donde introduces el número de habitación o aceptas condiciones. Necesita una conexión directa. Si la VPN ya está activa, la página puede no cargar y el túnel no llegar a internet. Únete a la Wi‑Fi, completa el portal en Safari, comprueba que abre una web normal y luego conecta FollowNet.',
      },
      {
        title: 'Elige los ajustes adecuados',
        body:
          'En redes de hotel tranquilas, el perfil Public Wi‑Fi es ideal: WireGuard para velocidad, DNS Quad9 y conexión automática en Wi‑Fi. Algunos hoteles ralentizan o bloquean el tráfico VPN; en ese caso cambia al perfil Restricted, que mantiene Smart Connect activo y le permite pasar a AmneziaWG, Hysteria2 o VLESS Reality.',
        image: 'autoconnect',
        imageCaption: '«Solo Wi‑Fi» activa la VPN automáticamente en cada hotspot.',
      },
      {
        title: 'Comprueba la velocidad con honestidad',
        body:
          'Por la noche, cuando todo el mundo ve vídeos, la conexión del hotel suele ir lenta. Ejecuta Speed Test sin y con VPN en la misma red. Si la diferencia es grande, elige un servidor más cercano o deja que decida «Ubicación óptima». La VPN no puede añadir ancho de banda que el hotel no tiene.',
        image: 'speedtest',
        imageCaption: 'Speed Test muestra descarga, subida, latencia, jitter y pérdida de paquetes.',
      },
      {
        title: 'Guarda lo que funciona',
        body:
          'Las cadenas hoteleras suelen usar la misma instalación de red en todos sus hoteles. Cuando encuentres una combinación que funcione —protocolo, DNS y servidor—, guárdala como perfil de red propio con el nombre de la cadena. La próxima vez bastará un toque.',
      },
      {
        title: 'Si la conexión se corta una y otra vez',
        body:
          'Algunos portales cierran la sesión cada pocas horas o cada día. Si la VPN deja de pasar tráfico de repente, desconéctala, abre Safari para ver si ha vuelto la página de acceso, inicia sesión de nuevo y reconecta. Es la política del hotel, no un fallo de la VPN.',
      },
    ],
    steps: {
      title: 'Rutina en la Wi‑Fi del hotel',
      items: [
        'Únete a la Wi‑Fi del hotel y completa la página de acceso en Safari.',
        'Abre cualquier web normal para confirmar que hay internet.',
        'Conecta FollowNet con el perfil Public Wi‑Fi o Smart.',
        'Si no conecta o las páginas se cuelgan, cambia al perfil Restricted.',
        'Ejecuta Speed Test y elige un servidor más cercano si hace falta.',
        'Guarda la configuración que funcione como perfil propio para esa cadena.',
      ],
    },
    bullets: [
      'Las redes compartidas de hotel son el caso típico para una VPN',
      'Completa siempre la página de acceso antes de conectar',
      'Public Wi‑Fi para redes tranquilas, Restricted para las difíciles',
      'Speed Test revela si el cuello de botella es el hotel o el servidor',
      'Guarda un perfil que funcione para cada cadena hotelera',
    ],
    cta: CTA,
    faq: [
      { q: '¿Por qué no abre la página de acceso del hotel con la VPN activa?', a: 'El portal necesita una conexión directa. Desconecta, completa el acceso y vuelve a conectar.' },
      { q: '¿Es segura la Wi‑Fi del hotel con contraseña?', a: 'Una contraseña compartida protege de los de fuera, no de otros huéspedes ni del operador. La VPN añade esa capa que falta.' },
      { q: '¿Una VPN arregla una Wi‑Fi de hotel lenta?', a: 'No. Puede ayudar si el hotel ralentiza servicios concretos, pero no puede añadir ancho de banda.' },
      { q: '¿Basta Free para una estancia en hotel?', a: 'Para navegar, mensajería y correo, normalmente sí. El streaming nocturno puede agotar rápido el límite semanal; Premium es ilimitado.' },
    ],
  },

  'vpn-airport-wifi': {
    h1: 'Wi‑Fi del aeropuerto y VPN: privacidad mientras viajas',
    lead:
      'La Wi‑Fi del aeropuerto es gratis, está saturada y llena de redes con nombres parecidos. Una VPN mantiene cifrado tu tráfico mientras esperas el vuelo. Así te conectas con seguridad, esto es lo que puedes esperar de la velocidad y así se estira un límite Free.',
    sections: [
      {
        title: 'Riesgos propios de los aeropuertos',
        body:
          'Miles de personas comparten los mismos hotspots y es fácil crear una red falsa con un nombre que parezca oficial. Antes de conectarte, comprueba el nombre oficial de la red en los carteles del aeropuerto. Una vez conectado, la VPN cifra tu tráfico para que ni la red ni otros pasajeros vean lo que haces.',
      },
      {
        title: 'Conecta en el orden correcto',
        body:
          'Las redes de aeropuerto casi siempre tienen página de acceso. Únete a la red, complétala (a veces piden un correo o muestran un anuncio), comprueba que carga una web normal y solo entonces toca Conectar en FollowNet. Con «Solo Wi‑Fi», la VPN se activará sola tras el portal.',
      },
      {
        title: 'Cuenta con la saturación',
        body:
          'En horas punta la Wi‑Fi del aeropuerto puede ir muy lenta. Elige un servidor cercano o «Ubicación óptima» y ejecuta Speed Test antes de una descarga grande. Si la Wi‑Fi es inservible, pasa a datos móviles: FollowNet también funciona en LTE y «Siempre» lo mantiene activo en ambas.',
        image: 'servers',
        imageCaption: 'Elige una ubicación cercana o deja que decida «Ubicación óptima».',
      },
      {
        title: 'Cómo estirar el límite Free',
        body:
          'El streaming de vídeo es lo que más gasta el límite semanal. Descarga películas y música en casa antes de viajar, usa la VPN para mensajería, correo, banca y navegación en la puerta de embarque y evita tests de velocidad innecesarios. El tráfico restante aparece en Estadísticas; si viajas a menudo, Premium elimina el límite.',
        image: 'stats',
        imageCaption: 'Estadísticas muestra cuánto queda del límite semanal.',
      },
      {
        title: 'Roaming y llegada',
        body:
          'Al aterrizar puedes estar con una SIM extranjera o en roaming. Mantén Smart Connect activado: algunas redes en el extranjero tratan el tráfico VPN de otra forma y Smart Connect pasa a un protocolo que funcione. El perfil Travel usa IKEv2, que lleva bien el cambio entre la Wi‑Fi del aeropuerto y la red móvil.',
      },
    ],
    steps: {
      title: 'Antes de viajar y en el aeropuerto',
      items: [
        'En casa: instala FollowNet, inicia sesión y descarga contenido sin conexión.',
        'Activa «Solo Wi‑Fi» o aplica el perfil Travel.',
        'En el aeropuerto, comprueba el nombre oficial de la Wi‑Fi en los carteles.',
        'Únete a ella y completa la página de acceso.',
        'Deja que FollowNet se conecte y navega, escribe y trabaja con normalidad.',
      ],
    },
    bullets: [
      'Comprueba el nombre oficial de la red: existen hotspots falsos',
      'Primero la página de acceso, luego la VPN',
      'Elige un servidor cercano: los aeropuertos están saturados',
      'Descarga vídeos antes para ahorrar tráfico Free',
      'El perfil Travel y Smart Connect ayudan en redes extranjeras',
    ],
    cta: CTA,
    faq: [
      { q: '¿Es peligrosa la Wi‑Fi del aeropuerto?', a: 'Se comparte con muchos desconocidos y es fácil de imitar. Usar la red oficial más una VPN elimina la mayor parte del riesgo en el uso diario.' },
      { q: '¿Wi‑Fi del aeropuerto o datos móviles?', a: 'Los datos móviles suelen ser más seguros y a veces más rápidos. Si usas la Wi‑Fi, mantén la VPN activa.' },
      { q: '¿Por qué la VPN va lenta en el aeropuerto?', a: 'Normalmente está saturada la propia Wi‑Fi. Ayuda un servidor cercano; la VPN no puede añadir ancho de banda.' },
      { q: '¿FollowNet funciona en el extranjero?', a: 'Sí, dentro de las leyes locales. Smart Connect se adapta a distintas condiciones de red.' },
    ],
  },

  'vpn-for-remote-work': {
    h1: 'VPN para teletrabajo: protege tu iPhone en cafeterías, coworkings y de viaje',
    lead:
      'Teletrabajar significa correo, documentos y llamadas a través de redes que no controlas. Una VPN personal mantiene ese tráfico cifrado. Aquí tienes una configuración práctica para quien trabaja en remoto, y en qué casos mandan las normas de tu empresa.',
    sections: [
      {
        title: 'Por qué el teletrabajo necesita cifrado',
        body:
          'Tu día puede empezar en la Wi‑Fi de casa, seguir en una cafetería y terminar en un coworking o en el tren. Cada red la gestiona otra persona. Una VPN cifra el tramo para correo, chat, documentos en la nube y videollamadas, de modo que el operador de la red no ve qué servicios usas ni puede manipular el tráfico sin cifrar.',
      },
      {
        title: 'VPN personal y VPN corporativa',
        body:
          'Si tu empresa ofrece su propia VPN para acceder a sistemas internos, úsala: manda la política de la empresa y FollowNet no la sustituye. FollowNet es una VPN personal: protege tu dispositivo en redes públicas y es ideal para autónomos, colaboradores externos y cualquiera sin VPN corporativa.',
      },
      {
        title: 'Configuración recomendada',
        body:
          'Pon la conexión automática en «Solo Wi‑Fi» para que la VPN arranque en cada hotspot. Deja el protocolo en Smart para que sea fiable en redes distintas. Para llamadas importantes, elige un servidor cercano a ti o a tus interlocutores: en vídeo importa más la latencia que la velocidad de descarga.',
        image: 'autoconnect',
        imageCaption: '«Solo Wi‑Fi» te protege automáticamente en cada cafetería.',
      },
      {
        title: 'Comprueba la calidad antes de que importe',
        body:
          'Ejecuta Speed Test diez minutos antes de una reunión. Fíjate en la latencia y el jitter, no solo en la descarga: un jitter alto entrecorta el audio incluso con una conexión rápida. Si el resultado es malo, prueba otro servidor cercano o haz la llamada con datos móviles.',
        image: 'speedtest',
        imageCaption: 'En videollamadas, el jitter y la pérdida de paquetes son lo que más importa.',
      },
      {
        title: 'Teléfono y portátil con una cuenta',
        body:
          'Usa FollowNet en el iPhone para todas las apps y la extensión de FollowNet para Chrome en el portátil para el trabajo en el navegador: webmail, Google Docs, Notion, CRM. Una suscripción Premium cubre hasta cinco dispositivos. Recuerda que la extensión de Chrome solo protege las pestañas de Chrome, no apps de escritorio como Slack o Zoom.',
      },
      {
        title: 'Cuando Free no basta',
        body:
          'Las videollamadas diarias y las subidas de archivos grandes consumen mucho tráfico. Si teletrabajas a diario, el tráfico ilimitado de Premium es la opción práctica; Free va bien para sesiones ocasionales en cafeterías.',
      },
    ],
    steps: {
      title: 'Lista para el teletrabajo',
      items: [
        'Instala FollowNet en el iPhone e inicia sesión.',
        'Ajustes → Conexión automática → Solo Wi‑Fi.',
        'Añade la extensión de FollowNet para Chrome en el portátil con el mismo correo.',
        'Antes de las llamadas, ejecuta Speed Test y elige un servidor cercano si el jitter es alto.',
        'Para sistemas internos, sigue la política VPN de tu empresa.',
      ],
    },
    bullets: [
      'Cifra correo, chat, documentos y llamadas en redes públicas',
      'Usa la VPN de la empresa cuando su política lo exija',
      '«Solo Wi‑Fi» evita tener que acordarse',
      'Vigila latencia y jitter antes de llamadas importantes',
      'Una cuenta para iPhone y Chrome; Premium cubre cinco dispositivos',
    ],
    cta: CTA,
    faq: [
      { q: '¿Puedo usar FollowNet junto con la VPN de mi empresa?', a: 'iOS mantiene una VPN a la vez. Usa la corporativa cuando necesites sistemas internos y FollowNet el resto del tiempo.' },
      { q: '¿Una VPN empeora las videollamadas?', a: 'Añade algo de latencia. Un servidor cercano la reduce al mínimo; Speed Test muestra el efecto real.' },
      { q: '¿FollowNet protege Slack o Zoom en mi portátil?', a: 'La extensión de Chrome solo cubre pestañas del navegador. En el iPhone, la app protege todas las apps, incluidas Slack y Zoom.' },
      { q: '¿FollowNet ve mis datos de trabajo?', a: 'El tráfico dentro de HTTPS sigue cifrado de extremo a extremo. Lo que procesa FollowNet se describe en la Política de privacidad.' },
    ],
  },

  'wireguard-vs-ikev2': {
    h1: 'WireGuard o IKEv2 en el iPhone: ¿qué protocolo VPN usar?',
    lead:
      'WireGuard e IKEv2 son los dos protocolos VPN más comunes en iOS y FollowNet admite ambos. En la práctica son igual de seguros; la diferencia está en la velocidad, el comportamiento al cambiar de red y lo fácil que les resulta a las redes reconocerlos.',
    sections: [
      {
        title: 'WireGuard en resumen',
        body:
          'WireGuard es un protocolo moderno con un código pequeño y auditable y criptografía actual. Conecta rápido, tiene poca sobrecarga y suele ser la opción más rápida en redes estables de casa y oficina. Como su tráfico tiene un patrón reconocible, algunas redes lo ralentizan o bloquean.',
      },
      {
        title: 'IKEv2 en resumen',
        body:
          'IKEv2 es un estándar consolidado con soporte nativo en iOS. Su punto fuerte es la movilidad: cuando pasas de Wi‑Fi a LTE o atraviesas zonas con mala cobertura, retoma el túnel con suavidad. Es algo más pesado que WireGuard y también puede bloquearse en redes restrictivas.',
      },
      {
        title: 'Velocidad',
        body:
          'En una red tranquila, WireGuard suele ser algo más rápido y con menos latencia. La diferencia suele ser pequeña frente al efecto de la distancia al servidor. Mídelo tú: conéctate al mismo servidor con cada protocolo y ejecuta Speed Test dos veces.',
        image: 'speedtest',
        imageCaption: 'Compara protocolos en el mismo servidor con Speed Test.',
      },
      {
        title: 'Cambio de red',
        body:
          'Si vas y vienes al trabajo, viajas o te mueves mucho, el comportamiento de reconexión de IKEv2 se nota: menos parones cuando el teléfono cambia de red. Por eso el perfil Travel de FollowNet usa IKEv2 por defecto.',
      },
      {
        title: 'Cuando ninguno funciona',
        body:
          'Algunas redes interfieren con ambos. Entonces usa Smart Connect: pasa a AmneziaWG (una variante de WireGuard con patrón de tráfico alterado), Hysteria2 (sobre QUIC, bueno con pérdidas de paquetes) o VLESS Reality (parece HTTPS normal). El perfil Restricted mantiene esa escalera activa por defecto.',
        image: 'protocol',
        imageCaption: 'Elige WireGuard o IKEv2 manualmente o deja Smart.',
      },
    ],
    table: {
      title: 'WireGuard e IKEv2',
      head: ['', 'WireGuard', 'IKEv2'],
      rows: [
        ['Velocidad en redes estables', 'Normalmente el más rápido', 'Rápido, algo más de sobrecarga'],
        ['Cambio Wi‑Fi ↔ LTE', 'Bueno', 'Excelente, se retoma con suavidad'],
        ['Tiempo de conexión', 'Muy rápido', 'Rápido'],
        ['Bloqueo en redes restrictivas', 'A veces', 'A veces'],
        ['Perfil de FollowNet', 'Public Wi‑Fi', 'Travel'],
      ],
    },
    steps: {
      title: 'Elige el tuyo en dos minutos',
      items: [
        'Conéctate a un servidor cercano con WireGuard y ejecuta Speed Test.',
        'Cambia a IKEv2 en el mismo servidor y repite Speed Test.',
        'Si sueles estar en el mismo sitio, quédate con el más rápido.',
        'Si te mueves mucho, prefiere IKEv2 o el perfil Travel.',
        'Si ninguno conecta, vuelve a Smart y deja que cambie solo.',
      ],
    },
    bullets: [
      'Ambos son seguros; la diferencia es velocidad y movilidad',
      'WireGuard: el más rápido en redes estables',
      'IKEv2: el mejor al cambiar entre Wi‑Fi y LTE',
      'Smart Connect pasa a AmneziaWG, Hysteria2 o VLESS Reality',
      'Mide en tu propia red con Speed Test',
    ],
    cta: CTA,
    faq: [
      { q: '¿Cuál es más seguro?', a: 'Ambos usan criptografía moderna y robusta si están bien implementados. Elige por velocidad y movilidad, no por seguridad.' },
      { q: '¿Cuál gasta menos batería?', a: 'WireGuard suele ser algo más ligero, pero en el uso diario la diferencia es pequeña.' },
      { q: '¿Puedo dejar que FollowNet elija?', a: 'Sí. Smart Connect elige el protocolo para cada red y cambia si uno falla.' },
      { q: '¿Están ambos disponibles en Free?', a: 'La disponibilidad sigue a tu plan en la app; los protocolos principales están en Free dentro del límite semanal.' },
    ],
  },

  'what-is-kill-switch-vpn': {
    h1: '¿Qué es el kill switch de una VPN y cómo funciona en iPhone y Chrome?',
    lead:
      'Un kill switch es una red de seguridad: si la conexión VPN se cae, impide que el tráfico salga sin protección. Cómo funciona depende de la plataforma. Aquí ves qué significa en el iPhone y en la extensión de FollowNet para Chrome, y cómo configurarlo para que una caída no te exponga.',
    sections: [
      {
        title: 'El problema que resuelve',
        body:
          'Las conexiones VPN pueden caerse: poca cobertura, cambio de red, reinicio del servidor. Durante unos segundos las apps podrían enviar tráfico fuera del túnel por la red local. En un hotspot en el que no confías, eso es justo lo que querías evitar. Un kill switch bloquea el tráfico hasta que vuelve el túnel.',
      },
      {
        title: 'En el ordenador: el Kill Switch de Chrome',
        body:
          'La extensión de FollowNet para Chrome incluye un Kill Switch del navegador. Si está activado, Chrome deja de cargar páginas cuando falla la conexión del proxy, en lugar de pasar en silencio a una conexión directa. Se limita a Chrome: otros navegadores y apps de escritorio no se ven afectados.',
      },
      {
        title: 'En el iPhone: cómo lo gestiona iOS',
        body:
          'iOS gestiona los túneles VPN a nivel de sistema mediante Network Extension. FollowNet se apoya en ese comportamiento del sistema y en las reglas de conexión automática para recuperar el túnel rápido: con «Siempre», la VPN se reinicia sola en cualquier red. No prometemos un interruptor mágico que garantice cero paquetes en cada caso límite de iOS; ninguna VPN de iOS honesta puede hacerlo.',
        image: 'autoconnect',
        imageCaption: '«Siempre» reinicia la VPN en cualquier red.',
      },
      {
        title: 'Ajustes que reducen fugas en el iPhone',
        body:
          'Usa «Siempre» en redes poco fiables. Deja el protocolo en Smart para que un protocolo que falla se sustituya en lugar de dejarte sin protección. En redes difíciles aplica el perfil Restricted, que combina Smart Connect con «Siempre» y el servidor más rápido. Añade un widget a la pantalla de inicio para ver de un vistazo si estás protegido.',
      },
      {
        title: 'Lo que un kill switch no puede hacer',
        body:
          'No evita las fugas que provocas tú: iniciar sesión en cuentas, compartir ubicación o instalar apps de rastreo. Tampoco te mantiene conectado en una red rota; solo impide que el tráfico salga sin protección mientras la VPN se reconecta.',
      },
    ],
    table: {
      title: 'Comportamiento del kill switch por plataforma',
      head: ['', 'FollowNet iOS', 'FollowNet Chrome'],
      rows: [
        ['Alcance', 'Todo el dispositivo mientras está conectado', 'Pestañas de Chrome'],
        ['Mecanismo', 'Network Extension de iOS + conexión automática', 'Ajuste Kill Switch del navegador'],
        ['Si se cae la conexión', 'La conexión automática restablece el túnel', 'Chrome deja de cargar páginas'],
        ['Ajuste recomendado', '«Siempre» o perfil Restricted', 'Kill Switch activado'],
      ],
    },
    steps: {
      title: 'Activa las protecciones',
      items: [
        'iPhone: Ajustes → Conexión automática → Siempre.',
        'iPhone: deja el protocolo en Smart o aplica el perfil Restricted.',
        'Chrome: abre los ajustes de la extensión FollowNet y activa Kill Switch.',
        'Añade el widget de FollowNet a la pantalla de inicio para ver el estado.',
      ],
    },
    bullets: [
      'Un kill switch bloquea el tráfico cuando la VPN se cae',
      'Extensión de Chrome: Kill Switch explícito del navegador',
      'iPhone: Network Extension de iOS más «Siempre»',
      'Smart Connect sustituye automáticamente un protocolo que falla',
      'Ningún kill switch protege de tus propios inicios de sesión y apps',
    ],
    cta: CTA,
    faq: [
      { q: '¿FollowNet tiene kill switch en el iPhone?', a: 'FollowNet usa la gestión de VPN del sistema iOS con conexión automática para restaurar el túnel; el interruptor Kill Switch explícito está en la extensión de Chrome.' },
      { q: '¿Un kill switch me deja sin internet?', a: 'Solo mientras la VPN se reconecta. Si la red en sí está caída, estarás sin conexión de todos modos.' },
      { q: '¿Debo usar siempre un kill switch?', a: 'En redes poco fiables, sí. En casa es opcional.' },
      { q: '¿El Kill Switch de Chrome afecta a otros navegadores?', a: 'No, solo a Chrome con la extensión FollowNet.' },
    ],
  },

  'vpn-not-connecting-iphone': {
    h1: '¿La VPN no conecta en el iPhone? Solución paso a paso',
    lead:
      'Cuando una VPN se niega a conectar, la causa casi siempre es una de cinco: el permiso de iOS, una página de acceso de la Wi‑Fi, el límite de tráfico, una red que bloquea el protocolo o un fallo temporal. Recorre la lista en orden: la mayoría de problemas se resuelven en los tres primeros pasos.',
    sections: [
      {
        title: '1. Comprueba el permiso VPN de iOS',
        body:
          'Si tocaste «No permitir» en el aviso de iOS, o se eliminó la configuración VPN, FollowNet no puede iniciar el túnel. Abre FollowNet y vuelve a tocar Conectar: iOS preguntará otra vez. También puedes mirar en Ajustes de iOS → VPN si está la configuración de FollowNet.',
      },
      {
        title: '2. Completa la página de acceso de la Wi‑Fi',
        body:
          'Hoteles, aeropuertos, trenes y algunas cafeterías exigen iniciar sesión en un portal cautivo antes de que funcione internet. Desconecta la VPN, abre Safari, completa la página, comprueba que carga una web normal y vuelve a conectar.',
      },
      {
        title: '3. Revisa tu límite de tráfico',
        body:
          'En el plan Free, las nuevas conexiones se pausan cuando se agota el límite semanal. Abre Estadísticas para ver lo que queda. Espera a la renovación semanal o pásate a Premium con tráfico ilimitado.',
        image: 'stats',
        imageCaption: 'Estadísticas muestra el límite semanal y el consumo.',
      },
      {
        title: '4. Deja la red en manos de Smart Connect',
        body:
          'Algunas redes bloquean o ralentizan protocolos concretos. Pon el protocolo en Smart para que FollowNet cambie automáticamente. Si sigue fallando, aplica el perfil Restricted o prueba manualmente AmneziaWG, Hysteria2 o VLESS Reality. Prueba también otro servidor: una ubicación puede estar saturada o no disponible temporalmente.',
        image: 'protocol',
        imageCaption: 'Ajustes → Protocolo VPN: Smart es la opción más resistente.',
      },
      {
        title: '5. Descarta un fallo puntual',
        body:
          'Activa y desactiva el modo avión, olvida y vuelve a unirte a la Wi‑Fi o pasa a datos móviles para ver si el problema es la red. Asegúrate de que FollowNet e iOS están actualizados. Como último recurso, elimina la configuración VPN en Ajustes de iOS → VPN y vuelve a conectar en FollowNet para recrearla.',
      },
      {
        title: 'Conectado pero no carga nada',
        body:
          'Si FollowNet muestra Conectado pero las páginas no abren, lo más probable es que la red interfiera con el protocolo. Cambia de protocolo o de servidor y ejecuta Speed Test para confirmar que pasa tráfico. FollowNet comprueba el tráfico real antes de dar una sesión por buena, pero las redes pueden cambiar a mitad de sesión.',
      },
    ],
    steps: {
      title: 'Lista rápida de solución',
      items: [
        'Toca Conectar y permite la configuración VPN si iOS lo pide.',
        'Desconecta, completa la página de acceso de la Wi‑Fi en Safari y reconecta.',
        'Revisa el tráfico semanal restante en Estadísticas (plan Free).',
        'Pon el protocolo en Smart o aplica el perfil Restricted.',
        'Elige otro servidor.',
        'Activa el modo avión o pasa a datos móviles para probar la red.',
        'Actualiza FollowNet e iOS; recrea la configuración VPN si hace falta.',
      ],
    },
    table: {
      title: 'Síntoma y causa probable',
      head: ['Síntoma', 'Causa probable', 'Solución'],
      rows: [
        ['Conectar no hace nada', 'Falta el permiso VPN', 'Permitir el aviso de iOS'],
        ['Funciona en LTE, no en Wi‑Fi', 'Portal cautivo o protocolo bloqueado', 'Completar acceso; usar Smart o Restricted'],
        ['Dejó de funcionar a mitad de semana', 'Límite Free agotado', 'Esperar la renovación o mejorar el plan'],
        ['Conectado pero sin páginas', 'Interferencia con el protocolo', 'Cambiar protocolo o servidor'],
        ['Falla en todas partes', 'Fallo temporal', 'Modo avión, actualizar, recrear configuración'],
      ],
    },
    bullets: [
      'Casi siempre: permiso, página de acceso o límite de tráfico',
      'Smart Connect y el perfil Restricted gestionan redes difíciles',
      'Prueba otro servidor antes de pensar que la app falla',
      'Probar con datos móviles separa problemas de red y de app',
      'Recrear la configuración VPN arregla fallos raros de iOS',
    ],
    cta: CTA,
    faq: [
      { q: '¿Por qué la VPN funciona en LTE pero no en Wi‑Fi?', a: 'Probablemente la Wi‑Fi necesita iniciar sesión o bloquea el protocolo. Completa el acceso y usa Smart Connect.' },
      { q: 'Toqué «No permitir» sin querer. ¿Y ahora?', a: 'Vuelve a tocar Conectar en FollowNet; iOS mostrará el aviso de nuevo.' },
      { q: '¿Sirve reinstalar la app?', a: 'Rara vez hace falta. Recrear la configuración VPN desde Ajustes de iOS → VPN suele lograr lo mismo.' },
      { q: '¿A quién escribo si nada funciona?', a: 'A support@follow-net.com indicando tipo de red, protocolo y la hora en que ocurrió.' },
    ],
  },

  'vpn-slow-iphone': {
    h1: '¿VPN lenta en el iPhone? Cómo encontrar la causa y acelerarla',
    lead:
      'Algo de lentitud con VPN es normal; mucha no. La clave es medir antes de cambiar nada. Esta guía muestra cómo saber si el cuello de botella es la red, el servidor o el protocolo, y qué hacer en cada caso.',
    sections: [
      {
        title: 'Primero, mide',
        body:
          'Desconecta la VPN y haz un test de velocidad para tener tu referencia. Luego conecta FollowNet y ejecuta su Speed Test integrado en la misma red. Compara descarga, subida, latencia y jitter. Si la referencia ya es lenta, el problema es la red, no la VPN.',
        image: 'speedtest',
        imageCaption: 'Speed Test de FollowNet: descarga, subida, latencia, jitter y pérdida.',
      },
      {
        title: 'La distancia al servidor es lo que más pesa',
        body:
          'Cada mil kilómetros de más añaden latencia. Un servidor en otro continente puede convertir una conexión rápida en una lenta. Usa «Ubicación óptima» o elige el servidor más cercano con menor ping de la lista. Elige servidores lejanos solo cuando necesites esa región.',
        image: 'servers',
        imageCaption: 'El ping de cada ubicación te ayuda a elegir un servidor cercano y rápido.',
      },
      {
        title: 'Prueba otro protocolo',
        body:
          'En redes estables WireGuard suele ser el más rápido. Si la red ralentiza el tráfico VPN, WireGuard puede arrastrarse mientras AmneziaWG, Hysteria2 o VLESS Reality rinden mejor. Smart Connect lo hace automáticamente; para comparar a mano, cambia el protocolo en Ajustes y vuelve a medir en el mismo servidor.',
      },
      {
        title: 'Horas punta y redes saturadas',
        body:
          'Por la noche en hoteles, trenes y aeropuertos se comparte el ancho de banda. Una cobertura móvil débil también limita la velocidad con o sin VPN. Si el test muestra mucha pérdida de paquetes, el problema es la señal: acércate al router o a una ventana, o cambia entre Wi‑Fi y LTE.',
      },
      {
        title: 'Llamadas y juegos: mira el jitter',
        body:
          'En videollamadas y juegos online importan más la latencia y el jitter que la descarga. Una conexión de 200 Mbps con jitter alto seguirá dando tirones. Elige el servidor más cercano y WireGuard en redes estables.',
      },
      {
        title: 'Cuando la respuesta es apagar la VPN',
        body:
          'Con LTE débil o en una red de casa de confianza, a veces lo más rápido es no usar VPN. Es física: el cifrado y el desvío por un servidor siempre cuestan algo. «Solo Wi‑Fi» te da protección en hotspots sin afectar a los datos móviles.',
      },
    ],
    steps: {
      title: 'Diagnóstico de velocidad en orden',
      items: [
        'Haz un test de velocidad sin VPN como referencia.',
        'Conecta y ejecuta Speed Test de FollowNet en la misma red.',
        'Cambia a «Ubicación óptima» o al servidor más cercano con ping bajo.',
        'Compara WireGuard con Smart Connect en el mismo servidor.',
        'Si hay mucha pérdida, mejora la señal o cambia entre Wi‑Fi y LTE.',
        'Si la red está saturada, vuelve a medir en un momento más tranquilo.',
      ],
    },
    table: {
      title: 'Qué te dicen los números',
      head: ['Resultado', 'Significado', 'Acción'],
      rows: [
        ['Ya es lento sin VPN', 'El cuello de botella es la red', 'Cambiar de red o esperar'],
        ['Latencia alta solo con VPN', 'Servidor demasiado lejos', 'Elegir un servidor más cercano'],
        ['La descarga cae mucho con VPN', 'Protocolo ralentizado', 'Probar Smart u otro protocolo'],
        ['Jitter o pérdida altos', 'Señal inestable', 'Mejorar la señal, cambiar Wi‑Fi/LTE'],
      ],
    },
    bullets: [
      'Compara siempre con una referencia sin VPN',
      'La distancia al servidor es el factor principal',
      'En redes ralentizadas rinden mejor AmneziaWG, Hysteria2 o VLESS Reality',
      'Para llamadas y juegos el jitter importa más que los Mbps',
      'Algo de sobrecarga es normal e inevitable',
    ],
    cta: CTA,
    faq: [
      { q: '¿Cuánto más lenta debería ser una VPN?', a: 'Con un servidor cercano, a menudo solo un poco. Los servidores lejanos y las redes saturadas aumentan la diferencia.' },
      { q: '¿Premium es más rápido que Free?', a: 'El cifrado es el mismo. Premium da acceso a más ubicaciones, lo que puede significar un servidor más cercano o menos cargado.' },
      { q: '¿Speed Test gasta mi tráfico?', a: 'Sí, descarga y sube datos. En Free, evita ejecutarlo una y otra vez.' },
      { q: '¿Por qué la VPN va rápida en casa y lenta en la cafetería?', a: 'La red de la cafetería es más lenta o ralentiza el tráfico VPN. Prueba Smart Connect y un servidor cercano.' },
    ],
  },

  'captive-portal-vpn-iphone': {
    h1: 'Portales cautivos y VPN en el iPhone: Wi‑Fi de hotel, aeropuerto y tren',
    lead:
      'Un portal cautivo es la página de acceso que algunas Wi‑Fi muestran antes de dejarte navegar. Es el motivo más común por el que una VPN «no funciona» en una Wi‑Fi pública. Aquí ves por qué y el sencillo orden de pasos que evita el problema.',
    sections: [
      {
        title: 'Qué es un portal cautivo',
        body:
          'Hoteles, aeropuertos, trenes, cafeterías y recintos de congresos suelen interceptar tu primera petición web y mostrar una página: número de habitación, aceptar condiciones, ver un anuncio o escribir un correo. Hasta que la completas, la red bloquea el acceso normal a internet. iOS suele detectarlo y abre automáticamente una pequeña ventana de acceso.',
      },
      {
        title: 'Por qué choca con la VPN',
        body:
          'Una VPN quiere enviarlo todo por un túnel cifrado hasta su servidor. Pero antes de completar el portal, la red bloquea esa conexión. El resultado parece una VPN que no conecta, o que conecta pero no carga nada. No hay nada roto: la red simplemente aún no te ha dejado pasar.',
      },
      {
        title: 'El orden correcto',
        body:
          'Únete a la red con la VPN desactivada, completa el portal en la ventana de iOS o en Safari, comprueba que carga una web normal y solo entonces conecta FollowNet. Si usas la conexión automática en Wi‑Fi, iniciará la VPN cuando la red sea utilizable.',
        image: 'autoconnect',
        imageCaption: 'La conexión automática inicia la VPN en Wi‑Fi cuando la red ya es utilizable.',
      },
      {
        title: 'Cuando el portal no aparece',
        body:
          'A veces iOS no abre la ventana de acceso. Abre Safari y entra en una dirección http sencilla (por ejemplo neverssl.com): la red te redirigirá al portal. Si ya tenías la VPN en marcha, desconéctala antes.',
      },
      {
        title: 'Portales que cierran la sesión',
        body:
          'Muchas redes piden volver a iniciar sesión al cabo de unas horas o cada día. Si en el hotel la VPN deja de pasar tráfico de repente, mira si ha vuelto el portal. Inicia sesión de nuevo y reconecta. Es la política de la red, no un fallo de la VPN.',
      },
      {
        title: 'Ahorra tiempo en redes que repites',
        body:
          'Para un hotel o un operador de trenes que usas a menudo, guarda un perfil de red propio con el protocolo, el DNS y el servidor que funcionan allí. Tras el portal, aplícalo con un toque.',
      },
    ],
    steps: {
      title: 'Rutina con portal cautivo',
      items: [
        'Asegúrate de que FollowNet está desconectado.',
        'Únete a la red Wi‑Fi.',
        'Completa la página de acceso (ventana de iOS o Safari).',
        'Abre cualquier web normal para confirmar el acceso.',
        'Conecta FollowNet o deja que lo haga la conexión automática.',
        'Si más tarde se corta el tráfico, comprueba si el portal pide un nuevo acceso.',
      ],
    },
    bullets: [
      'El portal debe completarse antes de conectar la VPN',
      'Conecta la VPN solo cuando cargue una web normal',
      'neverssl.com ayuda a que aparezca un portal oculto',
      'Algunas redes exigen iniciar sesión cada día',
      'Guarda un perfil para las redes que usas a menudo',
    ],
    cta: CTA,
    faq: [
      { q: '¿Por qué no aparece la página de acceso?', a: 'La VPN o una conexión guardada pueden bloquearla. Desconecta la VPN y abre una web http sencilla en Safari.' },
      { q: '¿Es segura la propia página del portal?', a: 'Viaja antes de que la VPN esté activa, así que no introduzcas nada sensible aparte de lo que pide la red.' },
      { q: '¿FollowNet puede conectarse solo tras el portal?', a: 'Sí, con «Solo Wi‑Fi» o «Siempre» se inicia en cuanto la red deja pasar tráfico.' },
      { q: 'Ayer la VPN funcionaba en este hotel, ¿por qué hoy no?', a: 'Probablemente caducó el acceso al portal. Vuelve a iniciar sesión y reconecta.' },
    ],
  },

  'vless-reality-ios': {
    h1: 'VLESS Reality en el iPhone: qué es y cuándo lo usa FollowNet',
    lead:
      'VLESS Reality es un transporte VPN más reciente diseñado para parecerse al tráfico web cifrado normal. FollowNet lo incluye junto a WireGuard, IKEv2, AmneziaWG e Hysteria2. Esta guía explica qué hace distinto, cuándo ayuda y por qué no siempre es la opción más rápida.',
    sections: [
      {
        title: 'Qué es VLESS Reality',
        body:
          'VLESS es un protocolo de transporte ligero; Reality es una técnica que hace que la conexión se parezca a una sesión TLS (HTTPS) normal con una web real. Para una red que analiza patrones de tráfico, la conexión se parece más a la navegación habitual que a un túnel VPN típico.',
      },
      {
        title: 'Por qué existe',
        body:
          'Algunas redes reconocen y ralentizan protocolos VPN clásicos como WireGuard o IKEv2, a veces incluso los modificados. En esas condiciones un túnel puede mostrar «Conectado» y aun así dejar pasar poco o ningún tráfico. Un transporte que se confunde con el tráfico web habitual ofrece otro camino cuando los habituales se atascan.',
      },
      {
        title: 'Cómo lo usa FollowNet',
        body:
          'Con el protocolo en Smart, FollowNet usa el contexto de red y las alternativas para decidir cuándo merece la pena probar VLESS Reality. También puedes elegirlo manualmente en Ajustes → Protocolo VPN o aplicar el perfil Restricted, que mantiene activa toda la escalera de Smart Connect. FollowNet verifica que pasa tráfico real antes de dar la sesión por buena.',
        image: 'protocol',
        imageCaption: 'Ajustes → Protocolo VPN: Smart puede usar VLESS Reality cuando hace falta.',
      },
      {
        title: 'Cuándo no usarlo',
        body:
          'En una red doméstica tranquila VLESS Reality rara vez es lo más rápido: en velocidad y latencia suele ganar WireGuard. Usa VLESS Reality cuando otros protocolos fallen o vayan mal, no como opción por defecto en todas partes. Su disponibilidad también depende de los servidores que lo admitan en tu plan.',
      },
      {
        title: 'Comprueba que ayuda de verdad',
        body:
          'Tras cambiar, carga algunas páginas reales y ejecuta Speed Test en lugar de fiarte solo del color del estado. Compara con Smart y WireGuard en el mismo servidor. Si en una red concreta VLESS Reality es claramente mejor, guárdalo en un perfil de red propio para ese lugar.',
        image: 'speedtest',
        imageCaption: 'Confirma con Speed Test que el tráfico pasa de verdad.',
      },
    ],
    table: {
      title: 'Dónde encaja VLESS Reality',
      head: ['Protocolo', 'Punto fuerte', 'Mejor uso'],
      rows: [
        ['WireGuard', 'Velocidad, baja latencia', 'Redes estables de casa y oficina'],
        ['IKEv2', 'Reconexión suave', 'Cambios entre Wi‑Fi y LTE'],
        ['AmneziaWG', 'WireGuard con patrón alterado', 'Redes que ralentizan WireGuard'],
        ['Hysteria2', 'Aguanta la pérdida de paquetes', 'Enlaces con pérdidas o saturados'],
        ['VLESS Reality', 'Se parece a HTTPS normal', 'Cuando otros protocolos se atascan'],
      ],
    },
    steps: {
      title: 'Cómo usar VLESS Reality',
      items: [
        'Deja el protocolo en Smart y que FollowNet decida, o',
        'aplica el perfil de red Restricted en redes difíciles, o',
        'elige VLESS Reality manualmente en Ajustes → Protocolo VPN.',
        'Carga páginas reales y ejecuta Speed Test para confirmar que ayuda.',
        'Guarda un perfil propio para las redes donde funcione mejor.',
      ],
    },
    bullets: [
      'Diseñado para parecerse al tráfico web cifrado normal',
      'Útil cuando los protocolos clásicos se ralentizan o atascan',
      'Smart Connect y el perfil Restricted pueden usarlo automáticamente',
      'No es el más rápido en redes tranquilas: suele ganar WireGuard',
      'Confírmalo siempre con páginas reales y Speed Test',
    ],
    cta: CTA,
    faq: [
      { q: '¿VLESS Reality es más seguro que WireGuard?', a: 'Ambos cifran tu tráfico. VLESS Reality se diferencia en cómo se ve la conexión en la red, no en ser «más seguro».' },
      { q: '¿Debo usarlo siempre?', a: 'No. Usa Smart y deja que VLESS Reality entre cuando otros protocolos tengan problemas.' },
      { q: '¿VLESS Reality está en Free?', a: 'Depende de los servidores y de tu plan, como se muestra en la app.' },
      { q: '¿Garantiza el acceso en cualquier sitio?', a: 'Ningún protocolo puede. Mejora las probabilidades en redes difíciles y debe usarse de acuerdo con las leyes locales.' },
    ],
  },

  'vpn-free-weekly-limit': {
    h1: 'Tráfico semanal de FollowNet Free: cómo funciona el límite',
    lead:
      'FollowNet Free es una VPN completa con un único límite honesto: un tráfico semanal que se muestra en la app. Aquí ves qué cuenta, cuándo se renueva, cómo hacer que dure y qué pasa cuando llegas al tope.',
    sections: [
      {
        title: 'Semanal, no diario',
        body:
          'El tráfico Free se cuenta por semana, lo que encaja mejor con la vida real que un tope diario: un día de viaje puede gastar más y uno tranquilo, menos. El límite actual y lo que has usado aparecen en la app. Las cifras exactas pueden cambiar con la configuración del plan, así que manda siempre el contador de la app.',
        image: 'stats',
        imageCaption: 'Estadísticas: datos usados esta semana y límite semanal.',
      },
      {
        title: 'Qué cuenta',
        body:
          'Cuenta todo el tráfico que pasa por el túnel VPN: navegación, vídeo, música, actualizaciones de apps, copias en la nube y el Speed Test integrado. El tráfico con la VPN apagada no cuenta. Las comprobaciones de conexión de Smart Connect son mínimas pero reales.',
      },
      {
        title: 'Cómo hacer que dure',
        body:
          'El vídeo es lo que más consume, así que descarga películas y series en una red de confianza antes de viajar. Usa «Solo Wi‑Fi» para que la VPN funcione en los hotspots, donde más importa, pero no con datos móviles en casa. Pausa la subida de Fotos de iCloud y las actualizaciones grandes con la VPN activa, y ejecuta Speed Test solo cuando lo necesites.',
        image: 'autoconnect',
        imageCaption: '«Solo Wi‑Fi» concentra el tráfico Free en los hotspots públicos.',
      },
      {
        title: 'Qué incluye Free',
        body:
          'Free no es una demo recortada. Tienes los mismos protocolos, Smart Connect, ajustes de DNS, perfiles de red, conexión automática, widgets y Speed Test que en Premium, además de las ubicaciones Free. El contador semanal es la diferencia principal.',
      },
      {
        title: 'Cuando llegas al límite',
        body:
          'Las nuevas conexiones se pausan hasta la renovación semanal, y los widgets muestran que se ha agotado el tráfico en lugar de un engañoso «Conectado». Puedes esperar la renovación o pasarte a Premium: tráfico ilimitado, más ubicaciones y hasta cinco dispositivos.',
      },
    ],
    table: {
      title: 'Qué consume más tráfico',
      head: ['Actividad', 'Consumo', 'Consejo'],
      rows: [
        ['Vídeo en HD', 'Muy alto', 'Descargar con antelación'],
        ['Videollamadas', 'Alto', 'Solo audio cuando sea posible'],
        ['Actualizaciones y copias', 'Alto, a ráfagas', 'Hacerlas en Wi‑Fi de confianza sin VPN'],
        ['Música en streaming', 'Moderado', 'Descargar listas'],
        ['Navegación, correo, mensajería', 'Bajo', 'Ideal para Free'],
      ],
    },
    steps: {
      title: 'Controla tu tráfico',
      items: [
        'Abre Estadísticas para ver el tráfico usado y el restante.',
        'Activa «Solo Wi‑Fi».',
        'Descarga vídeos y archivos grandes antes de viajar.',
        'Evita repetir Speed Test.',
        'Pásate a Premium si llegas al límite con frecuencia.',
      ],
    },
    bullets: [
      'Un límite semanal, visible en la app',
      'Cuenta todo el tráfico del túnel, incluido Speed Test',
      'Las mismas funciones que Premium salvo el contador y las ubicaciones',
      'El vídeo consume más; navegar y chatear, muy poco',
      'Premium elimina el límite y añade ubicaciones y dispositivos',
    ],
    cta: CTA,
    faq: [
      { q: '¿Cuánto tráfico incluye Free?', a: 'El límite semanal actual aparece en la app. Puede cambiar con la configuración del plan, así que consulta Estadísticas.' },
      { q: '¿Cuándo se renueva?', a: 'Cada semana. La app muestra tu consumo de la semana en curso.' },
      { q: '¿Cuenta el tráfico sin VPN?', a: 'No. Solo cuenta el tráfico que pasa por el túnel de FollowNet.' },
      { q: '¿Puedo añadir tráfico sin suscribirme?', a: 'La forma de quitar el límite es Premium, mensual o anual.' },
    ],
  },

  'vpn-premium-unlimited': {
    h1: 'FollowNet Premium: tráfico ilimitado, más ubicaciones y cinco dispositivos',
    lead:
      'Premium es para quien usa una VPN cada día. Elimina el límite semanal de Free, desbloquea ubicaciones Premium, cubre hasta cinco dispositivos y quita los anuncios. Aquí ves exactamente qué cambia, qué se mantiene y cómo funciona el pago.',
    sections: [
      {
        title: 'Qué añade Premium',
        body:
          'Tráfico ilimitado sin tope semanal, acceso a todas las ubicaciones Premium, una suscripción para hasta cinco dispositivos —iPhone, iPad y la extensión de Chrome— y sin anuncios. Todo lo que ya conoces de Free sigue exactamente igual.',
        image: 'premium',
        imageCaption: 'Premium: tráfico ilimitado, todos los servidores Premium, Smart Connect y hasta cinco dispositivos.',
      },
      {
        title: 'Lo que no cambia',
        body:
          'El cifrado, los protocolos y Smart Connect son idénticos en Free y Premium. Premium trata de capacidad y opciones, no de «más seguridad». Si alguien te dice que un plan de pago usa «doble cifrado militar», es marketing.',
      },
      {
        title: 'Planes y pago',
        body:
          'Premium se vende en App Store como suscripción mensual o anual; la anual sale más barata por mes e incluye una breve prueba gratuita que aparece en la ventana de pago de Apple. Apple gestiona el cobro, y puedes administrar o cancelar la suscripción en cualquier momento desde los ajustes de tu Apple ID.',
      },
      {
        title: 'Premium en varios dispositivos',
        body:
          'Inicia sesión con el mismo correo en el iPad y en la extensión de Chrome, o vincula un dispositivo escaneando un código QR desde Ajustes → Otros dispositivos. Hasta cinco dispositivos comparten una suscripción. En un iPhone nuevo, usa «Restaurar compras» para reactivar Premium.',
        image: 'settings',
        imageCaption: 'Ajustes → Otros dispositivos: vincula otro teléfono o Chrome con un código QR.',
      },
      {
        title: 'Quién debería mejorar',
        body:
          'Mejora si llegas a menudo al límite semanal, ves vídeos fuera de casa, teletrabajas por Wi‑Fi pública, necesitas una ubicación Premium concreta o quieres un plan para los dispositivos de toda la familia. Si Free te basta para sesiones ocasionales en cafeterías, no hace falta pagar.',
      },
      {
        title: 'Lo que Premium no puede prometer',
        body:
          'Ninguna VPN puede garantizar el acceso a todos los catálogos de streaming ni saltarse las leyes locales. Premium te da más capacidad y ubicaciones; cómo se comporten servicios concretos depende de ellos.',
      },
    ],
    table: {
      title: 'Free y Premium',
      head: ['', 'Free', 'Premium'],
      rows: [
        ['Tráfico', 'Límite semanal', 'Ilimitado'],
        ['Ubicaciones', 'Ubicaciones Free', 'Free + Premium'],
        ['Dispositivos', 'Dentro del límite Free', 'Hasta 5 con una suscripción'],
        ['Protocolos, Smart Connect, DNS', 'Incluidos', 'Incluidos'],
        ['Anuncios', 'Pueden aparecer en algunas regiones', 'Ninguno'],
        ['Pago', '—', 'Mensual o anual en App Store'],
      ],
    },
    steps: {
      title: 'Mejorar el plan y cambiar de dispositivo',
      items: [
        'En la app FollowNet para iOS, abre la pantalla Premium.',
        'Elige mensual o anual y confirma con tu Apple ID.',
        'Inicia sesión en el iPad o en Chrome con el mismo correo o escanea el código QR.',
        'En un iPhone nuevo, toca «Restaurar compras».',
        'Gestiona o cancela cuando quieras en las suscripciones de tu Apple ID.',
      ],
    },
    bullets: [
      'Tráfico ilimitado y todas las ubicaciones Premium',
      'Hasta cinco dispositivos con una suscripción',
      'Sin anuncios',
      'El mismo cifrado y protocolos que Free',
      'Pago y cancelación a través de App Store',
    ],
    cta: CTA,
    faq: [
      { q: '¿Puedo probar Premium antes de pagar?', a: 'El plan anual incluye una breve prueba gratuita, que aparece en la ventana de pago de Apple antes de confirmar.' },
      { q: '¿Cómo cancelo?', a: 'En Ajustes de iOS → tu nombre → Suscripciones. Mantienes Premium hasta el final del periodo pagado.' },
      { q: '¿Premium funciona en la extensión de Chrome?', a: 'Sí, inicia sesión con la misma cuenta. Chrome cuenta como uno de los cinco dispositivos.' },
      { q: '¿Premium hará mi VPN más rápida?', a: 'El cifrado es el mismo, pero más ubicaciones pueden significar un servidor más cercano o menos cargado.' },
    ],
  },

  'vpn-battery-iphone': {
    h1: 'VPN y batería del iPhone: qué gasta energía de verdad y cómo ahorrarla',
    lead:
      'Una VPN consume algo de batería, pero normalmente mucho menos de lo que se cree. El gasto real viene de la radio, la señal débil y las redes que cortan el túnel una y otra vez. Esta guía explica cómo medir el impacto en tu iPhone y configurar FollowNet para que la protección cueste la menor energía posible.',
    sections: [
      {
        title: 'Adónde va realmente la energía',
        body:
          'El cifrado es barato en los chips actuales del iPhone. Lo que consume es mantener activa la radio Wi‑Fi o móvil, rehacer el túnel tras cortes y reintentar en redes con pérdidas. Una sesión WireGuard estable en una buena Wi‑Fi doméstica apenas aparece en las estadísticas de batería; el mismo teléfono con LTE débil en un tren se descarga antes, con o sin VPN.',
      },
      {
        title: 'Revisa los ajustes de batería antes de culpar a la VPN',
        body:
          'Abre Ajustes → Batería y compara las últimas 24 horas y 10 días. iOS suele atribuir el uso de la VPN al sistema o a la app que generó el tráfico. Compara un día con VPN y otro parecido sin ella, en los mismos trayectos. Un día raro con mala cobertura dice más de la red que del túnel.',
      },
      {
        title: 'Conexión automática: protege hotspots, no cada minuto',
        body:
          'Si necesitas protección sobre todo en cafeterías, hoteles y aeropuertos, pon la Conexión automática en «Solo Wi‑Fi». La VPN se activará en redes no fiables y quedará apagada con datos móviles, donde la radio ya es el mayor consumidor. Deja «Siempre» para cuando de verdad necesites el túnel en todas partes.',
        image: 'autoconnect',
        imageCaption: 'Conexión automática en FollowNet: «Solo Wi‑Fi» o «Siempre».',
      },
      {
        title: 'Elige el protocolo según la red',
        body:
          'En redes tranquilas WireGuard es la opción más ligera: negociaciones cortas, poca sobrecarga y recuperación rápida tras el reposo. En redes que interfieren con el tráfico VPN, un túnel que se reconecta sin parar gasta mucha más energía que un protocolo algo más pesado que se mantiene estable. Smart Connect elige una opción que funcione en la red actual para que el teléfono no queme batería en reintentos infinitos.',
        image: 'protocol',
        imageCaption: 'Ajustes de protocolo: Smart, WireGuard, IKEv2, AmneziaWG y otros.',
      },
      {
        title: 'La distancia y la señal pesan más que el cifrado',
        body:
          'Con un servidor lejano la misma descarga tarda más y la radio permanece activa más tiempo. Usa «Ubicación óptima» o el servidor más cercano con ping bajo. Con señal móvil débil cada paquete cuesta más energía; si estás en una red de confianza con mala cobertura, desconectar la VPN es un compromiso razonable.',
      },
      {
        title: 'Modo de bajo consumo y reglas en segundo plano',
        body:
          'El modo de bajo consumo limita la actividad en segundo plano, pero iOS mantiene activo el túnel VPN. Si necesitas estirar el último 10–20 %, desconecta en redes de confianza y vuelve a conectar en Wi‑Fi público. FollowNet no mantiene tareas extra en segundo plano para inflar estadísticas.',
      },
    ],
    steps: {
      title: 'Configuración que cuida la batería en cinco minutos',
      items: [
        'Mira Ajustes → Batería para conocer tu punto de partida real.',
        'Pon la Conexión automática en «Solo Wi‑Fi» si buscas sobre todo proteger hotspots.',
        'Deja el protocolo en Smart o fija WireGuard en la Wi‑Fi de casa.',
        'Usa «Ubicación óptima» o el servidor más cercano con ping bajo.',
        'Con señal débil en redes de confianza, desconecta en lugar de pelear con la radio.',
      ],
    },
    table: {
      title: 'Escenarios típicos y su coste de batería',
      head: ['Escenario', 'Impacto en batería', 'Qué hacer'],
      rows: [
        ['Wi‑Fi de casa, WireGuard, servidor cercano', 'Mínimo', 'Dejarlo así'],
        ['Wi‑Fi de cafetería con «Solo Wi‑Fi»', 'Bajo', 'Opción recomendada'],
        ['«Siempre» con LTE débil', 'Notable', '«Solo Wi‑Fi» o desconectar en redes de confianza'],
        ['Red que corta el túnel una y otra vez', 'Alto', 'Smart Connect u otro protocolo'],
      ],
    },
    bullets: [
      'El cifrado es barato; la radio y la señal débil son caras',
      '«Solo Wi‑Fi» protege hotspots sin gastar en datos móviles',
      'WireGuard es el protocolo más ligero en redes estables',
      'Los bucles de reconexión cuestan más que cualquier elección de protocolo',
      'Compara la batería durante varios días parecidos',
    ],
    cta: CTA,
    faq: [
      { q: '¿La VPN agota la batería del iPhone?', a: 'Un poco. En Wi‑Fi estable con un servidor cercano la diferencia suele ser pequeña; la señal débil y las reconexiones constantes la aumentan.' },
      { q: '¿Qué protocolo gasta menos batería?', a: 'En redes estables, WireGuard. En redes que interfieren con las VPN, el más eficiente es el que se mantiene conectado, que es lo que busca Smart Connect.' },
      { q: '¿Debo tener la VPN siempre activa?', a: 'Solo si la necesitas en todas partes. Para cafeterías y hoteles, «Solo Wi‑Fi» es un buen equilibrio.' },
      { q: '¿Funciona la VPN en modo de bajo consumo?', a: 'Sí. iOS mantiene el túnel; el modo de bajo consumo solo limita otra actividad en segundo plano.' },
    ],
  },

  'vpn-iphone-shortcuts': {
    h1: 'VPN en Atajos de Apple: conecta FollowNet con un toque, Siri o una automatización',
    lead:
      'FollowNet funciona con la app Atajos: puedes conectar, desconectar o aplicar un perfil de red sin abrir la app. Esta guía muestra atajos prácticos para el trabajo, los viajes y la noche, y cómo encajan con la Conexión automática.',
    sections: [
      {
        title: 'Qué puede hacer FollowNet en Atajos',
        body:
          'La app añade tres acciones: Conectar, Desconectar y Aplicar perfil. Aplicar perfil cambia a uno de los preajustes —Smart, Public Wi‑Fi, Travel, Restricted— o a un perfil que hayas creado tú. Las acciones se ejecutan desde la app Atajos, un icono en la pantalla de inicio, Siri, el botón de Acción de los iPhone recientes o una automatización personal.',
      },
      {
        title: 'Atajos frente a Conexión automática',
        body:
          'La Conexión automática sigue reglas de red, por ejemplo activarse en Wi‑Fi no fiables. Los atajos son acciones deliberadas o automatizaciones según hora, lugar o modo de concentración. Se complementan: la Conexión automática cubre los hotspots por sí sola y un atajo resuelve lo que las reglas no pueden adivinar, como empezar a trabajar o llegar al aeropuerto.',
        image: 'autoconnect',
        imageCaption: 'La Conexión automática gestiona las redes; los Atajos, todo lo demás.',
      },
      {
        title: 'Receta: concentración «Trabajo»',
        body:
          'Crea una automatización personal: cuando se active la concentración «Trabajo», Aplicar perfil → tu perfil de trabajo y luego Conectar. Cuando termine, Desconectar. Así el túnel sigue tu agenda sin un solo toque.',
      },
      {
        title: 'Receta: llegada al aeropuerto o al hotel',
        body:
          'Usa una automatización por ubicación para la terminal o la dirección del hotel: Aplicar perfil → Travel y luego Conectar. El perfil Travel está pensado para redes públicas inestables y portales de acceso, así que no tienes que recordar ajustes con la maleta en la mano.',
      },
      {
        title: 'Receta: botón de Acción y Siri',
        body:
          'Asigna un atajo «Conectar FollowNet» al botón de Acción o pide a Siri que lo ejecute por su nombre. Es la forma más rápida de activar la VPN antes de abrir una app sensible en Wi‑Fi público.',
      },
      {
        title: 'Permisos y límites',
        body:
          'La primera vez que se ejecuta un atajo, iOS puede pedir permiso: apruébalo una vez. Los atajos no pueden saltarse una configuración VPN que eliminaste o denegaste en Ajustes. En Free, si se agotó el tráfico semanal, Conectar no iniciará el túnel hasta que se reinicie la semana o pases a Premium.',
      },
    ],
    steps: {
      title: 'Crea tu primer atajo de VPN',
      items: [
        'Abre la app Atajos y toca +.',
        'Busca FollowNet y añade Aplicar perfil y después Conectar.',
        'Pon un nombre al atajo, por ejemplo «Wi‑Fi seguro».',
        'Ejecútalo una vez y aprueba el permiso.',
        'Opcional: añádelo a la pantalla de inicio, al botón de Acción o a una automatización.',
      ],
    },
    table: {
      title: 'Ideas listas para usar',
      head: ['Disparador', 'Acciones', 'Por qué'],
      rows: [
        ['Concentración «Trabajo» activa', 'Aplicar perfil → Conectar', 'El túnel sigue tu agenda'],
        ['Llegada al aeropuerto', 'Aplicar Travel → Conectar', 'Listo para Wi‑Fi público'],
        ['Botón de Acción', 'Conectar', 'Una pulsación antes de una app sensible'],
        ['Concentración «Sueño»', 'Desconectar', 'Sin túnel cuando no hace falta'],
      ],
    },
    bullets: [
      'Tres acciones: Conectar, Desconectar y Aplicar perfil',
      'Funciona con Siri, el botón de Acción y automatizaciones',
      'Complementa la Conexión automática, no la sustituye',
      'Perfiles: Smart, Public Wi‑Fi, Travel, Restricted y los tuyos',
      'El límite semanal de Free sigue aplicándose',
    ],
    cta: CTA,
    faq: [
      { q: '¿Puedo activar la VPN con Siri?', a: 'Sí. Crea un atajo con la acción Conectar de FollowNet y ejecútalo por su nombre con Siri.' },
      { q: '¿Hay que abrir la app para que funcione?', a: 'No. Las acciones se ejecutan en segundo plano; basta con tener la app instalada y la configuración VPN permitida.' },
      { q: '¿Un atajo puede elegir servidor?', a: 'Los atajos aplican perfiles y conectan. Elige el servidor o «Ubicación óptima» en la app; el atajo usará esa elección.' },
      { q: '¿Las automatizaciones se ejecutan sin confirmación?', a: 'En la mayoría de disparadores iOS permite desactivar «Preguntar antes de ejecutar». Algunos disparadores de ubicación pueden mostrar igualmente una notificación.' },
    ],
  },

  'vpn-for-students': {
    h1: 'VPN para estudiantes en iPhone: Wi‑Fi del campus, residencias y un plan económico',
    lead:
      'Los estudiantes pasan la mayor parte del día en redes compartidas: Wi‑Fi del campus, residencias, bibliotecas y cafeterías. Una VPN cifra ese tráfico de camino al servidor. Esta guía explica cuándo merece la pena, cómo empezar con Free y cómo respetar las normas de tu centro.',
    sections: [
      {
        title: 'Por qué las redes compartidas son el principal riesgo',
        body:
          'Las redes del campus y de las residencias conectan cientos de dispositivos desconocidos. La mayor parte del tráfico ya va por HTTPS, pero una VPN añade otra capa: la red local solo ve una conexión cifrada con el servidor VPN, no qué servicios usas. Esto importa sobre todo en hotspots abiertos de bibliotecas y cafeterías sin contraseña.',
      },
      {
        title: 'Empieza con Free',
        body:
          'FollowNet Free incluye una cantidad semanal de tráfico, suficiente para mensajería, correo, banca y navegación ocasional en Wi‑Fi público. El contador de la app muestra cuánto queda y cuándo se reinicia la semana. Para clases en vídeo, descargas grandes y streaming, usa redes de confianza o plantéate Premium.',
        image: 'stats',
        imageCaption: 'La app muestra el tráfico semanal y cuándo se reinicia.',
      },
      {
        title: 'Cuando la Wi‑Fi del campus interfiere con la VPN',
        body:
          'Algunas redes institucionales filtran protocolos VPN. Deja el protocolo en Smart: Smart Connect prueba distintos protocolos y se queda con el que realmente pasa tráfico. Si la red sigue bloqueando el túnel, respétalo: es la política del propietario de la red, y los datos móviles siguen siendo una opción.',
        image: 'protocol',
        imageCaption: 'Smart Connect elige un protocolo que funciona en la red actual.',
      },
      {
        title: 'Comparte Premium con cabeza',
        body:
          'Una cuenta Premium funciona en hasta cinco dispositivos, incluidos iPhone, iPad y la extensión de Chrome. A veces los compañeros de piso comparten un plan, pero los dispositivos de una cuenta la usan en común: compártela solo con personas de confianza y elimina los dispositivos que ya no uses.',
        image: 'premium',
        imageCaption: 'Premium: más ubicaciones y hasta cinco dispositivos por cuenta.',
      },
      {
        title: 'Las normas siguen vigentes',
        body:
          'Una VPN no cambia la política de uso aceptable de tu centro. No la uses para acceder a sistemas a los que no tienes permiso, ni nunca durante exámenes donde esté prohibida. Una VPN protege tu conexión; no es una herramienta para saltarse normas académicas.',
      },
      {
        title: 'Antes de volver a casa o de un intercambio',
        body:
          'Instala y prueba FollowNet antes de salir. En el extranjero, la Wi‑Fi de hoteles y albergues es el lugar típico donde ayudan el perfil Travel y «Solo Wi‑Fi». Asegúrate de saber cambiar de protocolo si una red se comporta de forma extraña.',
      },
    ],
    steps: {
      title: 'Configuración para estudiantes',
      items: [
        'Instala FollowNet e inicia sesión con el código del correo.',
        'Activa la Conexión automática en «Solo Wi‑Fi» para el campus y las cafeterías.',
        'Deja el protocolo en Smart.',
        'Vigila el contador semanal si usas Free.',
        'Lee una vez la política de red de tu centro.',
      ],
    },
    table: {
      title: 'Dónde ayuda una VPN en el campus',
      head: ['Lugar', 'Riesgo', 'Recomendación'],
      rows: [
        ['Wi‑Fi abierta de biblioteca o cafetería', 'Alto', 'Conectar siempre'],
        ['Red de la residencia', 'Medio', '«Solo Wi‑Fi»'],
        ['Wi‑Fi del campus con inicio de sesión', 'Medio', 'Conectar tras iniciar sesión'],
        ['Datos móviles', 'Bajo', 'Opcional'],
      ],
    },
    bullets: [
      'Las redes compartidas son la principal razón para usar VPN en el campus',
      'El tráfico semanal de Free cubre mensajería y navegación',
      'Smart Connect se adapta a redes que interfieren con las VPN',
      'Premium cubre hasta cinco dispositivos por cuenta',
      'Las normas de red del centro siguen aplicándose',
    ],
    cta: CTA,
    faq: [
      { q: '¿Basta Free para un estudiante?', a: 'Para mensajería, correo y navegación en Wi‑Fi público, normalmente sí. El vídeo y las descargas grandes agotan rápido el límite semanal.' },
      { q: '¿Se puede usar una VPN en el campus?', a: 'Usar una VPN suele ser legal, pero el propietario de la red fija sus normas. Sigue la política de tu centro.' },
      { q: '¿Puedo compartir Premium con mis compañeros de piso?', a: 'Una cuenta funciona en hasta cinco dispositivos. Compártela solo con personas de confianza: es la misma cuenta.' },
      { q: '¿Por qué la VPN no conecta en la Wi‑Fi del campus?', a: 'Algunas redes filtran protocolos VPN. Prueba Smart Connect; si sigue bloqueada, es la política de la red.' },
    ],
  },

  'vpn-for-banking-apps': {
    h1: 'VPN para apps bancarias en iPhone: Wi‑Fi público más seguro, no un sustituto de la seguridad del banco',
    lead:
      'Abrir la app del banco en la Wi‑Fi de una cafetería o un hotel es justo la situación en la que una VPN ayuda: cifra el camino entre tu iPhone y el servidor VPN. Pero no sustituye a Face ID, los códigos de un solo uso ni los sistemas antifraude del banco. Así se usan juntos sin provocar verificaciones extra.',
    sections: [
      {
        title: 'Qué aporta una VPN a la banca',
        body:
          'Las apps bancarias ya usan HTTPS y verificación de certificados. Una VPN añade protección a nivel de red: en Wi‑Fi público, el dueño del hotspot y otros usuarios solo ven un túnel cifrado, no qué banco o servicio visitas. También reduce el riesgo de hotspots falsos que imitan el nombre de la red de una cafetería.',
      },
      {
        title: 'Lo que una VPN no puede hacer',
        body:
          'Una VPN no protege contra enlaces de phishing, llamadas falsas «del banco» ni personas que conocen tu código de un solo uso. No compartas nunca los códigos ni instales apps a petición de quien te llama. Las funciones de seguridad del banco y tu prudencia siguen siendo la defensa principal.',
      },
      {
        title: 'Por qué el banco puede pedir una verificación extra',
        body:
          'Los bancos vigilan los inicios de sesión inusuales. Un acceso desde un país o centro de datos desconocido puede activar un código SMS o un bloqueo temporal. Elige un servidor en tu propio país o la ubicación más cercana: parece un uso normal y mantiene baja la latencia.',
        image: 'servers',
        imageCaption: 'Un servidor cercano hace que el acceso al banco parezca habitual.',
      },
      {
        title: 'Si la app del banco no funciona con la VPN',
        body:
          'Algunos bancos restringen las conexiones VPN en sus apps. En ese caso sigue la política del banco: desconecta FollowNet, pasa de la Wi‑Fi pública a los datos móviles y completa la operación. No ayudamos a saltarse los controles de seguridad de los bancos.',
      },
      {
        title: 'Rutina segura en Wi‑Fi público',
        body:
          'Activa la Conexión automática en «Solo Wi‑Fi» para que el túnel ya esté listo al unirte a un hotspot. Espera a ver «Conectado», abre la app del banco y desbloquéala con Face ID. Evita confirmar pagos grandes en redes desconocidas si tienes datos móviles.',
        image: 'connect',
        imageCaption: 'Espera a «Conectado» antes de abrir la app del banco.',
      },
    ],
    steps: {
      title: 'Banca en Wi‑Fi público paso a paso',
      items: [
        'Activa en FollowNet la Conexión automática «Solo Wi‑Fi».',
        'Elige «Ubicación óptima» o un servidor en tu país.',
        'Únete a la Wi‑Fi y espera a «Conectado».',
        'Abre la app del banco y desbloquéala con Face ID.',
        'Si el banco bloquea la VPN, desconéctala y usa datos móviles.',
      ],
    },
    table: {
      title: 'Quién protege de qué',
      head: ['Amenaza', 'VPN', 'Banco / tú'],
      rows: [
        ['Espionaje en Wi‑Fi público', 'Cifra el túnel', '—'],
        ['Hotspot falso', 'Reduce el riesgo', 'Comprueba el nombre de la red'],
        ['Enlace o llamada de phishing', 'No', 'Nunca compartas códigos'],
        ['Contraseña robada', 'No', 'Face ID, 2FA, alertas del banco'],
      ],
    },
    bullets: [
      'Una VPN protege el camino de red en Wi‑Fi público',
      'Un servidor en tu país evita verificaciones extra',
      'Face ID y los códigos de un solo uso siguen siendo esenciales',
      'Si el banco restringe las VPN, sigue su política',
      'Mejor datos móviles para pagos grandes en redes desconocidas',
    ],
    cta: CTA,
    faq: [
      { q: '¿Es seguro usar la app del banco con VPN?', a: 'Sí, una VPN fiable añade protección en redes públicas. Elige un servidor en tu país para evitar verificaciones extra.' },
      { q: '¿Por qué mi banco bloqueó el acceso?', a: 'Una ubicación desconocida puede parecer sospechosa. Usa un servidor cercano o desconecta la VPN y accede con datos móviles.' },
      { q: '¿Una VPN protege contra el phishing?', a: 'No. El phishing engaña a la persona, no a la red. No compartas nunca códigos de un solo uso.' },
      { q: '¿Necesito VPN para la banca en casa?', a: 'En tu propia Wi‑Fi protegida es opcional. Importa sobre todo en redes públicas y compartidas.' },
    ],
  },

  'vpn-for-mac': {
    "h1": "VPN para Mac — FollowNet protege todas las apps de tu MacBook",
    "lead": "FollowNet es una VPN de sistema para Mac: Safari, Chrome, Mail, Slack, Telegram y el resto de apps pasan por el túnel cifrado. Es la misma app de App Store que en iPhone y iPad, con icono en la barra de menús, kill switch y un plan gratuito para empezar.",
    "sections": [
      {
        "title": "Por qué usar una VPN en el Mac",
        "body": "Un MacBook cambia de red mucho más que un ordenador de sobremesa: cafeterías, coworkings, hoteles, aeropuertos, Wi‑Fi de congresos. En cada una, quien gestiona la red ve a qué sitios y servicios te conectas y puede manipular el tráfico sin cifrar. Una VPN cifra todo entre tu Mac y el servidor VPN, así el punto de acceso solo ve una conexión cifrada con FollowNet. En casa evita que tu proveedor construya un perfil de tu navegación."
      },
      {
        "title": "Todo el Mac, no solo el navegador",
        "body": "Las extensiones de navegador solo redirigen un navegador. FollowNet para Mac usa Network Extension de Apple — la misma capa de VPN del sistema que usan las VPN corporativas en macOS — y protege todas las apps: otros navegadores, clientes de correo, mensajería, Zoom, Música, App Store y herramientas de Terminal. Si solo quieres proteger Chrome, sigue existiendo la extensión de FollowNet para Chrome; la app de Mac es para cubrir todo el equipo."
      },
      {
        "title": "Hecha para macOS: barra de menús, atajos y barra lateral",
        "body": "Tras la primera conexión apenas necesitas la ventana principal. Un icono de escudo en la barra de menús muestra el estado: relleno si estás protegido, tachado si está apagado. Su menú muestra servidor, protocolo y tiempo de conexión, conecta y desconecta (⌘K / ⌘D) y cambia de servidor: ubicación óptima, favoritos o cualquier país. La ventana principal usa una barra lateral de Mac con Inicio, Servidores, Speed Test y Ajustes."
      },
      {
        "title": "Kill switch y conexión automática en Mac",
        "body": "Activa el kill switch en Ajustes y macOS descartará el tráfico en lugar de enviarlo fuera de la VPN mientras el túnel arranca, se reconecta tras el reposo o cambia de red. Los dispositivos locales siguen funcionando: AirDrop, AirPlay e impresoras de tu red siguen accesibles. La conexión automática activa la VPN solo en Wi‑Fi o siempre, para no tener que acordarte al abrir el portátil en una cafetería."
      },
      {
        "title": "Protocolos para redes difíciles",
        "body": "En Mac tienes los mismos protocolos que en iPhone: WireGuard para velocidad, IKEv2 para reconexiones estables, AmneziaWG, Hysteria2 y VLESS Reality para redes que bloquean o limitan las VPN normales. Deja el protocolo en Smart y la app elegirá uno que realmente pase tráfico en la red actual, cambiando solo si el primer intento falla."
      },
      {
        "title": "Una cuenta y una suscripción en todos tus dispositivos",
        "body": "Inicia sesión en el Mac con el mismo email que en el iPhone: no hay contraseña, la app envía un código de un solo uso. Premium comprado en App Store funciona en el Mac con el mismo Apple ID y cubre hasta cinco dispositivos. Free incluye tráfico semanal para que pruebes la app de Mac en redes reales antes de pagar."
      }
    ],
    "bullets": [
      "VPN de sistema para todas las apps en macOS 14 Sonoma o posterior",
      "Icono en la barra de menús con estado, conexión y cambio de servidor",
      "Kill switch, conexión automática, perfiles DNS y Speed Test",
      "WireGuard, IKEv2, AmneziaWG, Hysteria2, VLESS Reality + Smart Connect",
      "La misma app de App Store y la misma cuenta que en iPhone y iPad"
    ],
    "cta": "Descargar para Mac",
    "faq": [
      {
        "q": "¿Existe FollowNet para Mac?",
        "a": "Sí. FollowNet es una app universal de App Store: la misma ficha la instala en iPhone, iPad y Mac. En Mac requiere macOS 14 Sonoma o posterior."
      },
      {
        "q": "¿La VPN de Mac protege todas las apps o solo el navegador?",
        "a": "Todas las apps. La app de Mac crea un túnel VPN de sistema mediante Network Extension de Apple, y todos los navegadores y apps pasan por él. La extensión de Chrome, aparte, solo protege Chrome."
      },
      {
        "q": "¿Tengo que pagar otra vez en Mac si ya tengo Premium en el iPhone?",
        "a": "No. Premium comprado en App Store funciona en el Mac con el mismo Apple ID. Si no aparece enseguida, usa Restaurar compras."
      },
      {
        "q": "¿FollowNet para Mac tiene kill switch?",
        "a": "Sí. Actívalo en Ajustes y macOS bloqueará el tráfico fuera de la VPN mientras el túnel arranca o se reconecta. AirDrop, AirPlay e impresoras locales siguen funcionando."
      }
    ]
  },
  'free-vpn-mac': {
    "h1": "VPN gratis para Mac — lo que incluye FollowNet Free",
    "lead": "FollowNet tiene un plan gratuito en Mac: una VPN de sistema real con WireGuard y Smart Connect, tráfico semanal incluido y sin tarjeta. Aquí verás qué incluye Free, dónde están sus límites y cuándo compensa Premium.",
    "sections": [
      {
        "title": "Qué incluye el plan gratuito",
        "body": "Free es la misma app de Mac que Premium, no una demo. Tienes el túnel VPN de sistema para todas las apps, el icono en la barra de menús, Smart Connect y todos los protocolos, kill switch, conexión automática, perfiles DNS y Speed Test. La diferencia está en el tráfico semanal y las ubicaciones: Free usa los servidores marcados como Free, Premium desbloquea todos."
      },
      {
        "title": "Cómo funciona el tráfico semanal",
        "body": "El tráfico gratuito se cuenta por semanas y se reinicia solo; la app muestra cuánto queda. Basta para proteger correo, mensajería, banca y navegación en Wi‑Fi público. No está pensado para ver vídeo todo el día ni descargar archivos grandes por el túnel: al agotarse, la VPN se desconecta hasta el reinicio o hasta que pases a Premium."
      },
      {
        "title": "Por qué muchas VPN gratis para Mac salen caras",
        "body": "Los servidores VPN cuestan dinero, así que una VPN gratis para siempre y sin límites tiene que ganar por otro lado: anuncios, venta de datos o software añadido. FollowNet lo pagan los suscriptores Premium; Free existe para que pruebes velocidad y fiabilidad reales en tus redes. La Política de privacidad explica qué procesa exactamente el servicio."
      },
      {
        "title": "Sin contraseña y sin tarjeta",
        "body": "Descarga FollowNet en App Store, inicia sesión con tu email y el código de un solo uso, y conéctate. No introduces datos de pago para usar Free. Si más adelante compras Premium en iPhone, iPad o Mac, se aplica a la misma cuenta y Apple ID en todos los dispositivos."
      },
      {
        "title": "Cuándo compensa Premium",
        "body": "Mejora cuando el tráfico semanal se te queda corto a menudo: tu Mac está a diario en el Wi‑Fi de un hotel o coworking, trabajas horas a través de la VPN o necesitas una ubicación que no está en la lista Free. Premium quita el límite, abre todas las ubicaciones y cubre hasta cinco dispositivos."
      }
    ],
    "bullets": [
      "Plan Free con tráfico semanal, sin tarjeta",
      "VPN de sistema completa para todas las apps, no un proxy de navegador",
      "Smart Connect, WireGuard y el resto de protocolos",
      "Kill switch, conexión automática e icono de barra de menús incluidos en Free"
    ],
    "cta": "Descargar para Mac",
    "faq": [
      {
        "q": "¿FollowNet es realmente gratis en Mac?",
        "a": "Sí. Descárgala en App Store y usa el plan Free con tráfico semanal. No hacen falta datos de pago."
      },
      {
        "q": "¿Qué pasa cuando se acaba el tráfico gratis?",
        "a": "La VPN se desconecta hasta que se reinicia el cupo semanal. El Mac sigue funcionando sin VPN, o puedes pasar a Premium con tráfico ilimitado."
      },
      {
        "q": "¿Free tiene anuncios?",
        "a": "Premium no tiene anuncios; en Free pueden aparecer ofertas dentro de la app. El túnel VPN no inserta anuncios en las webs."
      }
    ]
  },
  'how-to-setup-vpn-mac': {
    "h1": "Cómo configurar una VPN en Mac — paso a paso con FollowNet",
    "lead": "Configurar una VPN en Mac lleva unos dos minutos: instala la app desde App Store, permite la configuración VPN una vez y conéctate. Esta guía explica cada aviso de macOS y los ajustes que conviene cambiar tras la primera conexión.",
    "sections": [
      {
        "title": "Antes de empezar",
        "body": "Necesitas macOS 14 Sonoma o posterior y un Apple ID con sesión en App Store. Si ya hay otra VPN conectada, desconéctala primero: macOS mantiene una sola VPN de sistema a la vez. Si estás en la red de un hotel o aeropuerto con página de acceso, complétala en Safari antes de conectar."
      },
      {
        "title": "El permiso VPN de macOS, explicado",
        "body": "La primera vez que conectas, macOS muestra «FollowNet quiere añadir configuraciones VPN». Es el aviso estándar de Apple para cualquier VPN de App Store: permite a la app crear un perfil en Ajustes del Sistema → VPN. Pulsa Permitir y confirma con Touch ID o la contraseña del Mac. Solo se hace una vez; después la app activa y desactiva el túnel por sí sola."
      },
      {
        "title": "Ajustes que conviene cambiar tras conectar",
        "body": "Abre Ajustes en la barra lateral. Activa el kill switch si no quieres que salga tráfico fuera de la VPN mientras se reconecta. Pon la conexión automática en Solo Wi‑Fi si tu MacBook se conecta a menudo a redes públicas. Elige un perfil DNS: Cloudflare, Google, Quad9 o AdGuard para bloquear anuncios y rastreadores. Deja el protocolo en Smart salvo que tengas un motivo para fijar uno."
      },
      {
        "title": "Comprueba que la VPN funciona de verdad",
        "body": "El estado verde es buena señal, pero compruébalo: ejecuta Speed Test en la app y abre cualquier web de «cuál es mi IP»; debe mostrar el país del servidor VPN, no el tuyo. Si las páginas no cargan, cambia de ubicación desde la barra de menús o deja que Smart Connect pruebe otro protocolo."
      },
      {
        "title": "Si no conecta",
        "body": "Casi siempre el problema es la red, no el Mac. Completa el acceso al Wi‑Fi, cierra otras apps de VPN o proxy y prueba otra ubicación. En redes que bloquean VPN, Smart Connect pasa a AmneziaWG, Hysteria2 o VLESS Reality. Para empezar de cero, elimina el perfil de FollowNet en Ajustes del Sistema → VPN y vuelve a conectar: la app pedirá permiso de nuevo."
      }
    ],
    "steps": {
      "title": "Configurar FollowNet en Mac",
      "items": [
        "Abre App Store en tu Mac, busca FollowNet VPN y pulsa Obtener.",
        "Abre FollowNet e inicia sesión con tu email: introduce el código de un solo uso del correo.",
        "Pulsa Conectar. Cuando macOS pida añadir configuraciones VPN, pulsa Permitir y confirma con Touch ID o tu contraseña.",
        "Espera a que el escudo de la barra de menús se rellene: tu Mac ya está protegido.",
        "Opcional: en Ajustes activa el kill switch, la conexión automática y un perfil DNS."
      ]
    },
    "bullets": [
      "Unos dos minutos de la descarga a la primera conexión",
      "Un único permiso VPN en macOS y después un clic",
      "El escudo de la barra de menús muestra el estado de un vistazo",
      "Funciona en macOS 14 Sonoma o posterior"
    ],
    "cta": "Descargar para Mac",
    "faq": [
      {
        "q": "¿Dónde están los ajustes VPN en Mac?",
        "a": "macOS muestra los perfiles VPN en Ajustes del Sistema → VPN. FollowNet añade allí su perfil al darle permiso, pero conexión, protocolo y kill switch se gestionan dentro de la app."
      },
      {
        "q": "¿Por qué macOS pide la contraseña al instalar una VPN?",
        "a": "Añadir una configuración VPN de sistema cambia ajustes de red, así que macOS pide confirmar con Touch ID o contraseña. Es un paso único."
      },
      {
        "q": "¿Puedo usar FollowNet y otra VPN a la vez?",
        "a": "No. macOS mantiene un solo túnel VPN de sistema. Desconecta la otra VPN antes de conectar FollowNet."
      }
    ]
  },
  'wireguard-vpn-mac': {
    "h1": "VPN WireGuard para Mac — túnel rápido sin archivos de configuración",
    "lead": "WireGuard es el protocolo VPN más rápido de uso común, y FollowNet lo usa en Mac sin que gestiones claves ni archivos de configuración. Si WireGuard está bloqueado, la misma app cambia a AmneziaWG, Hysteria2 o VLESS Reality.",
    "sections": [
      {
        "title": "Por qué WireGuard en Mac",
        "body": "WireGuard tiene un código pequeño y moderno y criptografía actual. En la práctica: handshakes rápidos, poca sobrecarga y buena velocidad por Wi‑Fi y por cable. En un MacBook también lleva bien el reposo y los cambios de red: abres la tapa en una red nueva y el túnel vuelve en segundos."
      },
      {
        "title": "WireGuard sin archivos de configuración",
        "body": "Con un cliente WireGuard normal tienes que generar claves, descargar un .conf por servidor e importarlo. FollowNet lo hace por ti: elige una ubicación en la app o en la barra de menús y el peer WireGuard se configura solo. Cambiar de servidor es un clic, no otra importación."
      },
      {
        "title": "Cuando WireGuard está bloqueado: AmneziaWG y otros",
        "body": "Algunas redes — firewalls corporativos, pasarelas de hoteles y ciertos países — reconocen y bloquean el tráfico WireGuard estándar. AmneziaWG mantiene la velocidad de WireGuard pero cambia el aspecto de sus paquetes para que cueste más filtrarlos. Hysteria2 funciona sobre QUIC y aguanta bien enlaces con pérdidas; VLESS Reality disfraza la conexión de HTTPS normal. Smart Connect los prueba por turnos si WireGuard no pasa tráfico."
      },
      {
        "title": "Elegir el protocolo tú mismo",
        "body": "En Ajustes → Protocolo VPN puedes dejar Smart (recomendado) o fijar WireGuard, IKEv2, AmneziaWG, Hysteria2 o VLESS Reality. Fija WireGuard en una red conocida y buena si quieres la velocidad más predecible. Compara protocolos en la misma red con el Speed Test de la app en vez de adivinar."
      }
    ],
    "table": {
      "title": "Protocolos en FollowNet para Mac",
      "head": [
        "Protocolo",
        "Ideal para",
        "Contrapartida"
      ],
      "rows": [
        [
          "WireGuard",
          "Velocidad en redes normales",
          "Los firewalls estrictos pueden bloquearlo"
        ],
        [
          "IKEv2",
          "Reconexión estable al cambiar de red",
          "Más fácil de detectar y bloquear"
        ],
        [
          "AmneziaWG",
          "Redes que filtran WireGuard",
          "Algo más de sobrecarga"
        ],
        [
          "Hysteria2",
          "Enlaces con pérdidas o saturados (QUIC)",
          "Algunas Wi‑Fi bloquean UDP"
        ],
        [
          "VLESS Reality",
          "Redes muy filtradas",
          "No es el más rápido en redes tranquilas"
        ]
      ]
    },
    "bullets": [
      "WireGuard configurado automáticamente, sin claves ni .conf",
      "AmneziaWG, Hysteria2 y VLESS Reality cuando WireGuard está bloqueado",
      "Smart Connect elige un protocolo que realmente pasa tráfico",
      "Disponible en Free y Premium"
    ],
    "cta": "Descargar para Mac",
    "faq": [
      {
        "q": "¿FollowNet usa WireGuard en Mac?",
        "a": "Sí. WireGuard es uno de los protocolos de la app de Mac. El modo Smart lo usa cuando funciona en tu red, o puedes fijarlo en Ajustes → Protocolo VPN."
      },
      {
        "q": "¿Necesito también la app oficial de WireGuard?",
        "a": "No. FollowNet incluye su propia implementación de WireGuard y configura los servidores por ti."
      },
      {
        "q": "¿Qué diferencia hay entre WireGuard y AmneziaWG?",
        "a": "AmneziaWG se basa en WireGuard pero cambia el aspecto de sus paquetes, así que las redes que filtran WireGuard lo bloquean con menos frecuencia."
      }
    ]
  },
  'free-vpn': {
    h1: 'VPN gratis: qué ofrece y cuál es la trampa',
    lead:
      'Una VPN gratis cifra tu conexión, pero todo plan gratuito tiene trampa. FollowNet Free: servidores básicos y un límite semanal que se reinicia el lunes.',
    sections: [
      {
        title: '¿Una VPN gratis es realmente gratis?',
        body:
          'Mantener servidores VPN cuesta dinero, así que toda VPN gratis se paga de alguna forma. El modelo más seguro es el freemium: un plan gratuito con límites junto a uno de pago sin ellos. Otras muestran anuncios, venden datos sobre lo que haces o hacen pasar el tráfico de otras personas por tu dispositivo. Antes de instalar, averigua qué modelo usa. FollowNet es freemium: Free con límite semanal y Premium sin él.',
      },
      {
        title: 'Qué protege una VPN gratis y qué no',
        body:
          'Una buena VPN gratuita hace el mismo trabajo básico que una de pago: cifra el tráfico entre tu dispositivo y el servidor VPN. El Wi‑Fi de la cafetería o del hotel y tu proveedor de internet ven que usas una VPN, no qué sitios y apps abres, y las webs ven la IP del servidor en lugar de la tuya. No frena el phishing, el malware ni los mensajes de estafa, y los servicios en los que tienes sesión iniciada, como Google o Instagram, siguen sabiendo que eres tú.',
        image: 'connect',
        imageCaption: 'Un toque en Conectar activa la VPN.',
      },
      {
        title: 'Cómo detectar una VPN gratis riesgosa',
        body:
          'Descártala si no sabes quién está detrás de la app, si la política de privacidad no existe o es vaga, o si pide acceso a contactos, fotos o ubicación para funcionar. «Ilimitada y gratis para siempre», sin plan de pago ni anuncios, debería hacerte preguntar cómo paga sus servidores. Instala solo desde la App Store, Google Play o la Chrome Web Store, y recuerda que una extensión de navegador protege ese navegador, no todo el dispositivo.',
      },
      {
        title: 'VPN gratis para iPhone, Android, Mac y Chrome',
        body:
          'FollowNet tiene apps para iPhone y iPad, Mac y Android, además de una extensión para Chrome. Una sola cuenta funciona en todas. Inicias sesión sin contraseña, con un código de un solo uso por correo o con Apple o Google, o empiezas en modo invitado, sin cuenta. Las apps de móvil y de Mac protegen todas las apps del dispositivo; la extensión solo cubre Chrome.',
      },
      {
        title: 'Qué incluye FollowNet Free y dónde termina',
        body:
          'Free te da los servidores básicos con un límite semanal de tráfico que se reinicia cada lunes. Cuando se agota, el tráfico gratis vuelve el lunes, o Premium quita el límite. Premium también abre todos los servidores y funciona en hasta cinco dispositivos con una suscripción. Los servidores están en Francia, Alemania, Finlandia, Reino Unido, España, Canadá y Estados Unidos, y Ubicación óptima elige el de menor ping.',
        image: 'servers',
        imageCaption: 'Ubicación óptima elige el servidor con menor ping.',
      },
      {
        title: 'Cuándo basta lo gratis y cuándo conviene pagar',
        body:
          'Un plan gratuito sirve para un uso ocasional: Wi‑Fi público en una cafetería, un hotel o un aeropuerto, un viaje, o probar una VPN antes de comprometerte. Si la VPN queda encendida todo el día, descargas archivos grandes o la quieres en varios dispositivos, el límite se acaba pronto y un plan de pago tiene más sentido. Empieza gratis, mira cuánto tráfico usas de verdad y luego decide.',
      },
    ],
    steps: {
      title: 'Cómo empezar con una VPN gratis en dos minutos',
      items: [
        'Descarga FollowNet desde la App Store, Google Play o la Mac App Store.',
        'Abre la app y sigue como invitado, o inicia sesión con un código por correo, Apple o Google.',
        'Permite la configuración VPN cuando el dispositivo lo pida. Solo pasa una vez.',
        'Toca Conectar y deja seleccionada Ubicación óptima.',
        'Comprueba que aparece el icono de VPN en la barra de estado y navega como siempre.',
      ],
    },
    table: {
      title: 'Tipos de VPN gratis comparados',
      head: ['Tipo', 'Qué obtienes', 'La trampa'],
      rows: [
        ['Plan gratis de una VPN de pago (FollowNet Free)', 'Apps reales y cifrado, menos servidores', 'Límite de datos u otras restricciones'],
        ['App gratis «ilimitada» con anuncios', 'Sin límite de datos', 'Anuncios, y a menudo dueño y uso de datos poco claros'],
        ['Extensión de navegador gratis', 'Se instala rápido', 'Protege solo un navegador'],
        ['Prueba gratis de una VPN de pago', 'Todas las funciones unos días', 'Suele pedir tarjeta y pasar a suscripción'],
        ['Tu propio servidor VPN', 'Control total', 'Requiere conocimientos, y el servidor se paga'],
      ],
    },
    bullets: [
      'Toda VPN gratis se paga: con un plan de pago, anuncios o tus datos',
      'El plan gratis de una VPN de pago es el modelo más seguro',
      'Instala solo desde tiendas oficiales',
      'FollowNet Free: servidores básicos y límite semanal que se reinicia el lunes',
      'Premium: todos los servidores, sin límite, hasta 5 dispositivos',
    ],
    cta: CTA,
    faq: [
      { q: '¿Existe una VPN totalmente gratis?', a: 'Sí, muchas apps no cobran nada. Aun así alguien paga los servidores: los suscriptores de un plan de pago, los anunciantes o quienes compran datos de usuarios. Revisa cuál es antes de instalar.' },
      { q: '¿Las VPN gratis son seguras?', a: 'Algunas sí y otras no. El plan gratis de una empresa que también vende un plan de pago suele ser la opción más segura. Evita apps sin dueño claro, sin política de privacidad o con permisos innecesarios.' },
      { q: '¿FollowNet es gratis?', a: 'Sí. FollowNet Free te da los servidores básicos con un límite semanal de tráfico que se reinicia cada lunes. Premium quita el límite, abre todos los servidores y cubre hasta cinco dispositivos.' },
      { q: '¿Necesito una cuenta para usar FollowNet Free?', a: 'No. Puedes empezar en modo invitado. Con una cuenta, por código de correo o con Apple o Google, usas el mismo plan en iPhone, iPad, Mac, Android y Chrome.' },
      { q: '¿Una VPN gratis hace más lento internet?', a: 'Toda VPN desvía el tráfico por su servidor, así que importa que esté cerca. Ubicación óptima en FollowNet elige el de menor ping, y el Speed Test de la app muestra descarga, subida y ping.' },
      { q: '¿Una VPN gratis me hace anónimo?', a: 'No. Oculta tu tráfico a la red local y tu IP a las webs, pero las cuentas con sesión iniciada, las cookies y los propios sitios aún pueden reconocerte.' },
      { q: '¿Qué diferencia hay entre una VPN gratis y una de pago?', a: 'Normalmente los límites, no el cifrado: tope de datos, menos servidores y menos dispositivos. En FollowNet, Premium suma todos los servidores, sin límite semanal y hasta cinco dispositivos.' },
    ],
  },
  'vpn-for-android': {
    h1: 'VPN para Android: configúrala en dos minutos',
    lead:
      'Una VPN para Android cifra el tráfico de todas tus apps. Descarga FollowNet en Google Play, toca Conectar y acepta el permiso. Free tiene límite semanal.',
    sections: [
      {
        title: 'Qué hace una VPN en tu teléfono Android',
        body:
          'Android deja que una app de VPN pase el tráfico de todas las apps por un túnel cifrado: Chrome, WhatsApp, correo, juegos. La red Wi‑Fi en la que estás y tu operador ven una conexión a un servidor VPN, no los sitios y apps que abres, y las webs ven la IP del servidor en lugar de la tuya. Una VPN no frena el phishing, el malware ni las estafas por mensaje, y las cuentas en las que has iniciado sesión, como Google, siguen sabiendo que eres tú.',
      },
      {
        title: '¿Una app o los ajustes de VPN de Android?',
        body:
          'Android tiene un apartado de VPN en su configuración, normalmente en Configuración → Redes e internet → VPN. La ruta cambia según el fabricante; si buscas “VPN” en la configuración, aparece. Sirve para conexiones que creas a mano, como la VPN del trabajo o de la universidad, con la dirección del servidor y el usuario que te da el equipo de IT. Para el día a día, una app es más sencilla: trae sus propios servidores, elige el protocolo y se reconecta sola.',
      },
      {
        title: 'Cómo funciona FollowNet en Android',
        body:
          'El protocolo viene en Smart: Smart Connect elige uno que funcione en la red actual y cambia a otro si falla un intento de conexión, así que no necesitas saber qué es WireGuard o Hysteria2. Ubicación óptima elige el servidor con menor ping. En Ajustes → Conexión automática la VPN se activa sola con Wi‑Fi, con datos móviles o siempre, y Ajustes → Kill switch bloquea internet si la VPN se cae de forma inesperada.',
      },
      {
        title: 'Batería, velocidad y desconexiones',
        body:
          'Toda VPN gasta algo más de batería y desvía el tráfico por su servidor, por eso ayuda uno cercano. WireGuard es conocido por gastar poca batería, y el test de velocidad de la app muestra descarga, subida y ping. Si la VPN se corta con la pantalla apagada, suele ser el ahorro de batería deteniendo la app en segundo plano: en la configuración de Android, pon el uso de batería de FollowNet en Sin restricciones. El nombre de la opción cambia según el teléfono.',
      },
      {
        title: 'FollowNet Free en Android y su límite',
        body:
          'FollowNet Free te da los servidores básicos y un límite semanal de tráfico que se reinicia cada lunes. Cuando se agota, el tráfico gratis vuelve el lunes, o Premium quita el límite. Premium también abre todos los servidores y cubre hasta cinco dispositivos, así que la misma cuenta sirve en Android, iPhone, iPad, Mac y Chrome. Puedes empezar como invitado o entrar con un código por correo o con Google.',
      },
      {
        title: 'Cómo instalar una VPN segura en Android',
        body:
          'Instala apps de VPN solo desde Google Play, nunca como APK de cualquier web. Mira quién hace la app y si tiene una política de privacidad clara. Una VPN necesita permiso para crear la conexión VPN; no tiene por qué pedir tus contactos, fotos o SMS. Desconfía de apps que prometen tráfico gratis ilimitado sin plan de pago y sin anuncios: alguien paga esos servidores.',
      },
    ],
    steps: {
      title: 'Cómo configurar una VPN en Android',
      items: [
        'Abre Google Play, busca FollowNet e instálala.',
        'Abre la app y sigue como invitado, o entra con un código por correo o con Google.',
        'Toca Conectar. Android te pide permitir una conexión VPN: toca Aceptar. Solo pasa una vez.',
        'Deja Ubicación óptima o elige un servidor de la lista.',
        'Busca el icono de la llave en la barra de estado: la VPN está activa.',
        'Opcional: activa Ajustes → Conexión automática para que la VPN arranque sola.',
      ],
    },
    table: {
      title: 'Formas de tener VPN en Android',
      head: ['Opción', 'Ideal para', 'Límites'],
      rows: [
        ['App de VPN de Google Play (FollowNet)', 'Uso diario, Wi‑Fi público, viajes', 'Free: servidores básicos y límite semanal'],
        ['Ajustes de VPN de Android', 'VPN del trabajo o la universidad', 'Configuración manual, sin lista de servidores'],
        ['VPN dentro del navegador', 'Navegar en privado rápido', 'Solo protege ese navegador, no las apps'],
        ['VPN en el router de casa', 'Todos los dispositivos de casa', 'Solo en casa, requiere conocimientos'],
      ],
    },
    bullets: [
      'Una app de VPN protege el tráfico de todas las apps de Android',
      'Los ajustes de VPN de Android son para conexiones del trabajo',
      'Smart Connect elige el protocolo y Ubicación óptima el servidor',
      'Instala solo desde Google Play',
      'Free: servidores básicos y límite semanal que se reinicia el lunes',
    ],
    cta: CTA,
    faq: [
      { q: '¿Android tiene VPN integrada?', a: 'Android tiene un apartado de VPN en la configuración para conexiones que creas a mano, normalmente del trabajo o la universidad. No trae servidores, así que para el día a día instalas una app de VPN.' },
      { q: '¿Hay una VPN gratis para Android?', a: 'Sí. FollowNet Free en Google Play te da los servidores básicos y un límite semanal de tráfico que se reinicia cada lunes. Premium quita el límite, abre todos los servidores y cubre hasta cinco dispositivos.' },
      { q: '¿Cómo sé si la VPN está activada?', a: 'Android muestra un icono de llave en la barra de estado mientras la VPN está conectada, y la pantalla principal de FollowNet muestra el estado de la conexión.' },
      { q: '¿Por qué se desconecta mi VPN en Android?', a: 'A menudo el ahorro de batería la detiene en segundo plano. Pon el uso de batería de FollowNet en Sin restricciones y activa Ajustes → Conexión automática. El Kill switch bloquea internet hasta que vuelva la VPN.' },
      { q: '¿Una VPN gasta mucha batería en Android?', a: 'Un poco, porque el teléfono cifra todo lo que envía. Un servidor cercano y el protocolo WireGuard mantienen el gasto bajo. Si solo necesitas protección en redes públicas, pon la Conexión automática en Solo Wi‑Fi.' },
      { q: '¿Puedo usar la misma cuenta en Android y iPhone?', a: 'Sí. Una cuenta de FollowNet funciona en Android, iPhone, iPad, Mac y Chrome. Premium cubre hasta cinco dispositivos con una suscripción.' },
      { q: '¿Una VPN me hace anónimo en Android?', a: 'No. Oculta tu tráfico a la red local y tu IP a las webs, pero las apps y cuentas en las que has iniciado sesión pueden seguir reconociéndote.' },
    ],
  },
  'free-vpn-android': {
    h1: 'VPN gratis para Android: cómo elegir una segura',
    lead:
      'Una VPN gratis para Android es segura si viene de Google Play, solo pide acceso de VPN y explica quién paga los servidores. FollowNet Free tiene límite semanal.',
    sections: [
      {
        title: 'Por qué muchas VPN gratis para Android son un riesgo',
        body:
          'Los servidores cuestan dinero, así que toda app de VPN gratis se paga de alguna forma. Algunas llenan la pantalla de anuncios, otras recogen datos sobre las apps y webs que usas, y otras existen sobre todo para conseguir permisos en tu móvil. Estar en Google Play ayuda, pero no demuestra que una app sea honesta. Lo más seguro es el modelo freemium: un plan gratis con límites junto a un plan de pago que mantiene los servidores.',
      },
      {
        title: 'Seis comprobaciones antes de instalar',
        body:
          'Mira quién hace la app y si el desarrollador tiene web y una política de privacidad clara. Lee la sección Seguridad de los datos en la ficha de Google Play: dice qué datos declara recoger y compartir la app. Una VPN necesita permiso para crear una conexión VPN, no tus contactos, fotos, SMS ni ubicación. No instales APK de webs. Desconfía de “ilimitada, sin anuncios y sin plan de pago”. Después de instalarla, comprueba que la VPN sigue funcionando al pasar del Wi‑Fi a los datos móviles.',
      },
      {
        title: 'Qué suelen limitar los planes gratis en Android',
        body:
          'Cuenta con al menos un límite: datos por día, semana o mes, menos ubicaciones de servidor, menos velocidad, anuncios o un solo dispositivo. Un límite no es mala señal, es la forma en que un plan gratis honesto se paga. Lo importante es que la app lo diga desde el principio y no lo esconda en la letra pequeña.',
      },
      {
        title: 'La VPN que traen los móviles Pixel',
        body:
          'Los Pixel 7 y posteriores, y la Pixel Tablet, incluyen VPN by Google sin coste extra en los países donde Google la ofrece. Necesita una cuenta de Google, no deja elegir servidor ni cambiar de ubicación, y parte del tráfico, como el de compartir internet con otros dispositivos, no pasa por ella. En otros móviles Android, el menú VPN de Ajustes solo sirve para añadir una VPN que ya tienes, por ejemplo la del trabajo.',
      },
      {
        title: 'FollowNet Free en Android',
        body:
          'FollowNet Free en Google Play te da los servidores básicos y un límite semanal de tráfico que se reinicia cada lunes. Puedes empezar en modo invitado, sin cuenta. Smart Connect elige un protocolo que funcione en tu red, y Ubicación óptima el servidor con menor ping. Cuando se acaba el límite, el tráfico gratis vuelve el lunes, o Premium quita el límite, abre todos los servidores y cubre hasta cinco dispositivos.',
      },
      {
        title: 'Cómo hacer que el tráfico gratis dure más',
        body:
          'Pon Ajustes → Conexión automática en Solo Wi‑Fi: así la VPN se activa sola en el Wi‑Fi de cafeterías, hoteles y otros sitios, donde más ayuda, y en datos móviles solo funciona si tocas Conectar. Haz las actualizaciones grandes y descarga vídeos en casa, sin la VPN. Las estadísticas de tráfico de la app muestran cuánto usas.',
      },
    ],
    steps: {
      title: 'Cómo tener una VPN gratis en Android de forma segura',
      items: [
        'Abre Google Play y busca FollowNet.',
        'Revisa el desarrollador y la sección Seguridad de los datos en la ficha de la app.',
        'Instala la app y sigue como invitado, o inicia sesión con un código por correo o con Google.',
        'Toca Conectar y permite la conexión VPN cuando Android lo pida.',
        'Busca el icono de llave en la barra de estado: la VPN está activada.',
        'Pon Ajustes → Conexión automática en Solo Wi‑Fi para ahorrar tráfico gratis.',
      ],
    },
    table: {
      title: 'Opciones de VPN gratis en Android',
      head: ['Opción', 'Qué obtienes', 'La trampa'],
      rows: [
        ['App freemium (FollowNet Free)', 'Todas las apps protegidas, servidores básicos', 'Límite semanal, se reinicia el lunes'],
        ['VPN by Google en Pixel', 'Integrada, sin coste extra', 'Solo Pixel 7 o posterior, sin elegir servidor'],
        ['Apps “ilimitadas” con anuncios', 'Sin límite de datos', 'Anuncios, no queda claro quién paga'],
        ['VPN gratis en el navegador', 'Navegar en privado rápido', 'Solo ese navegador, no las demás apps'],
      ],
    },
    bullets: [
      'Toda VPN gratis se paga: con anuncios, datos o un plan de pago',
      'Instala solo desde Google Play y lee Seguridad de los datos',
      'Una VPN necesita acceso de VPN, no contactos, fotos ni SMS',
      'Los Pixel 7 y posteriores traen VPN by Google en algunos países',
      'FollowNet Free: servidores básicos y límite semanal que se reinicia el lunes',
    ],
    cta: CTA,
    faq: [
      { q: '¿Cuál es la mejor VPN gratis para Android?', a: 'La que explica claramente cómo paga los servidores y qué limita su plan gratis. Una app freemium de un desarrollador conocido en Google Play es la opción más segura. FollowNet Free ofrece servidores básicos y un límite semanal que se reinicia cada lunes.' },
      { q: '¿Son seguras las VPN gratis en Android?', a: 'Algunas sí. Revisa el desarrollador, la política de privacidad y la sección Seguridad de los datos en Google Play, y evita las apps que piden contactos, fotos o SMS. Ninguna VPN protege contra el phishing ni el malware.' },
      { q: '¿Hay una VPN gratis ilimitada para Android?', a: 'Algunas apps prometen tráfico gratis ilimitado, pero los servidores cuestan dinero, así que lo pagan los anuncios o tus datos. Un plan gratis honesto suele tener límite. FollowNet Premium no tiene límite semanal.' },
      { q: '¿Android trae una VPN gratis integrada?', a: 'Los Pixel 7 y posteriores incluyen VPN by Google en los países compatibles. En otros móviles Android, el menú VPN de Ajustes solo sirve para añadir una VPN que ya tienes.' },
      { q: '¿Qué pasa cuando se acaba el límite de FollowNet Free?', a: 'El tráfico gratis vuelve el lunes, cuando se reinicia el límite semanal. Si necesitas más antes, Premium quita el límite.' },
      { q: '¿Necesito una cuenta para FollowNet Free?', a: 'No. Puedes empezar en modo invitado. Con una cuenta, con un código único por correo o con Google, usas FollowNet también en tus otros dispositivos.' },
      { q: '¿Instalo una VPN gratis en APK desde una web?', a: 'No. Un APK de una web se salta las comprobaciones de Google Play y puede haberlo modificado cualquiera. Instala las apps de VPN solo desde Google Play.' },
    ],
  },
};
