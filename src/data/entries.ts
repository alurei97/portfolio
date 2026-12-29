import type { About, Entry, L10n } from './types'

const t = (en: string, es: string): L10n => ({ en, es })
const same = (text: string): L10n => ({ en: text, es: text })

export const about: About = {
  name: same('Alex Luque Reigal'),
  role: t('Senior Mobile Engineer', 'Ingeniero móvil sénior'),
  bioShort: t(
    'Mobile engineer with 5+ years of Flutter who ships real apps to real players: streaming, subscriptions, offline games. Currently multiclassing into React Native, Kotlin and Spring.',
    'Ingeniero móvil con más de 5 años de Flutter que publica apps reales para jugadores reales: streaming, suscripciones, juegos offline. Ahora mismo, en multiclase hacia React Native, Kotlin y Spring.',
  ),
  bioLong: t(
    "I build mobile apps that survive the real world: HLS streaming on Android TV, subscriptions with RevenueCat, offline-first data, and a few games for fun. Flutter and Dart since 2019, five of those years professionally, with side quests in React and data work. Right now I'm multiclassing: React and React Native on the front, Kotlin and Spring next.",
    'Construyo apps móviles que sobreviven al mundo real: streaming HLS en Android TV, suscripciones con RevenueCat, datos offline-first y algún juego por diversión. Flutter y Dart desde 2019, cinco de esos años de forma profesional, con misiones secundarias en React y datos. Ahora estoy haciendo multiclase: React y React Native en primera línea, y después Kotlin y Spring.',
  ),
  stack: {
    main: ['Flutter · Dart', 'React Native · TypeScript'],
    also: ['NestJS', 'GraphQL', 'React', 'Python'],
    learning: ['Kotlin', 'Spring'],
  },
  contact: {
    email: { user: 'alurei97', domain: 'gmail.com' },
    cv: {
      en: 'Alejandro_Luque_Reigal_CV_EN.pdf',
      es: 'Alejandro_Luque_Reigal_CV_ES.pdf',
    },
    github: 'https://github.com/alurei97',
    linkedin: 'https://www.linkedin.com/in/alejandro-luque-reigal/',
  },
}

export const contactEmail = `${about.contact.email.user}@${about.contact.email.domain}`

export const entries: Entry[] = [
  // ───────────────────────── Campaigns (jobs) ─────────────────────────
  {
    id: 'dots-memories',
    type: 'campaign',
    status: 'done',
    title: t('Senior Flutter Developer', 'Desarrollador Flutter Senior'),
    org: same('Dots. Memories'),
    start: '2025-02',
    end: '2026-09',
    tagline: t(
      'Last main quest: modernizing and creating features in an app used by 5M+ people.',
      'Última misión principal: modernizar y crear nuevas funcionalidad en una app que usan más de 5 M de personas.',
    ),
    summary: t(
      'Worked on a Flutter app with millions of users: modernized its architecture, added subscriptions and built features.',
      'Trabajé en una app Flutter con millones de usuarios: modernicé su arquitectura, añadí suscripciones y construí nuevas funcionalidades.',
    ),
    highlights: {
      en: [
        'Introduced Clean Architecture step by step into a legacy Flutter/Dart codebase.',
        'Built subscriptions with RevenueCat: per-album, monthly, annual and country-based plans.',
        'Built monthly video recaps with client-side FFmpeg, highlight timelines and QR flows tied to the physical Dotbook.',
        'Used Remote Config and A/B tests to tune the product, and built anonymous login with permanent-account conversion on Flutter web.',
      ],
      es: [
        'Introduje Clean Architecture paso a paso en una base de código Flutter/Dart heredada.',
        'Construí suscripciones con RevenueCat: planes por álbum, mensuales, anuales y por país.',
        'Construí resúmenes mensuales en vídeo con FFmpeg en el cliente, líneas de tiempo de momentos destacados y flujos de QR ligados al Dotbook físico.',
        'Usé Remote Config y tests A/B para afinar el producto, y construí el acceso anónimo con conversión a cuenta permanente en Flutter web.',
      ],
    },
    tech: {
      legendary: ['Flutter', 'Bloc / Cubit'],
      common: [
        'Hydrated BLoC',
        'GetIt',
        'Freezed',
        'go_router',
        'RevenueCat',
        'FFmpeg',
        'Firebase (Remote Config, Analytics)',
        'Hive',
        'Dio',
        'Crashlytics',
        'Sentry',
      ],
    },
    links: {
      playStore: 'https://play.google.com/store/apps/details?id=social.onelife',
      appStore: 'https://apps.apple.com/us/app/dots-memories-your-story/id6449039420',
    },
    screenshots: [
      {
        src: `${import.meta.env.BASE_URL}screenshots/dots-01.webp`,
        alt: {
          en: 'Dots. Memories active-event screen for a wedding',
          es: 'Pantalla de evento activo de Dots. Memories para una boda',
        },
        w: 810,
        h: 1440,
      },
      {
        src: `${import.meta.env.BASE_URL}screenshots/dots-02.webp`,
        alt: {
          en: 'Dots. Memories camera scanning a wedding QR card',
          es: 'Cámara de Dots. Memories escaneando una tarjeta QR de boda',
        },
        w: 810,
        h: 1440,
      },
      {
        src: `${import.meta.env.BASE_URL}screenshots/dots-03.webp`,
        alt: {
          en: 'Dots. Memories gallery organized by wedding categories',
          es: 'Galería de Dots. Memories organizada por categorías de boda',
        },
        w: 810,
        h: 1440,
      },
      {
        src: `${import.meta.env.BASE_URL}screenshots/dots-04.webp`,
        alt: {
          en: 'Dots. Memories recap video creation with wedding photos',
          es: 'Creación de vídeo resumen de Dots. Memories con fotos de boda',
        },
        w: 810,
        h: 1440,
      },
    ],
  },
  {
    id: 'research-assistant',
    type: 'campaign',
    status: 'done',
    title: t(
      'Research Assistant',
      'Asistente de investigación',
    ),
    org: t('University of Córdoba', 'Universidad de Córdoba'),
    start: '2025-05',
    end: '2025-09',
    tagline: t(
      'Side campaign: preparing 7,000+ clinical records for model training.',
      'Campaña secundaria: preparar más de 7.000 registros clínicos para entrenar modelos.',
    ),
    summary: t(
      'Cleaned and prepared a large clinical dataset (7,000+ records) so researchers could train machine-learning models.',
      'Limpié y preparé un gran conjunto de datos clínicos (más de 7.000 registros) para que el equipo de investigación pudiera entrenar modelos de machine learning.',
    ),
    highlights: {
      en: [
        'Preprocessed 7,000+ clinical records with Python, pandas, NumPy and scikit-learn',
      ],
      es: [
        'Preprocesé más de 7.000 registros clínicos con Python, pandas, NumPy y scikit-learn',
      ],
    },
    tech: {
      legendary: ['Python', 'pandas'],
      common: ['NumPy', 'scikit-learn'],
    },
  },
  {
    id: 'interactvty',
    type: 'campaign',
    status: 'done',
    title: t('Flutter Developer', 'Desarrollador Flutter'),
    org: t('Interactvty (now Plenitas)', 'Interactvty (ahora Plenitas)'),
    start: '2023-07',
    end: '2025-01',
    tagline: t(
      'Streaming apps for regional broadcasters and international media brands.',
      'Apps de streaming para televisiones autonómicas y marcas de medios internacionales.',
    ),
    summary: t(
      'Built video-streaming apps for TV channels and sports brands: playback, offline downloads, analytics and payments.',
      'Construí apps de streaming de vídeo para canales de TV y marcas deportivas: reproducción, descargas offline, analítica y pagos.',
    ),
    highlights: {
      en: [
        'Built Flutter apps for regional TV broadcasters and sports/media brands: CanalSur Más, A Galega, Xabarín, Barça One, Vivo Azzurro TV, PSOE Play...',
        'Implemented HLS playback with audio and subtitle parsing, plus offline downloads with FFmpeg, tested on real Android TV devices.',
        'Integrated analytics (Countly, GA4, Adobe Analytics), push notifications, RevenueCat, Stripe and consent platforms (Sibbo, Didomi) through native Method Channels.',
      ],
      es: [
        'Desarrollé apps Flutter para televisiones autonómicas y marcas de deporte y medios: CanalSur Más, A Galega, Xabarín, Barça One, Vivo Azzurro TV, PSOE Play...',
        'Implementé reproducción HLS con análisis de pistas de audio y subtítulos, además de descargas offline con FFmpeg, probadas en dispositivos Android TV reales.',
        'Integré analíticas (Countly, GA4, Adobe Analytics), notificaciones push , RevenueCat, Stripe y plataformas de consentimiento (Sibbo, Didomi) mediante Method Channels nativos.',
      ],
    },
    tech: {
      legendary: ['Flutter', 'HLS'],
      common: [
        'Dart',
        'Provider',
        'FFmpeg',
        'Android TV',
        'Method Channels',
        'RevenueCat',
        'Stripe',
        'Firebase',
        'Countly',
        'GA4',
        'Adobe Analytics',
      ],
    },
    links: {
      playStore: 'https://play.google.com/store/apps/details?id=com.interactvty.interactvtymobile.interactvty.canalsur',
      appStore: 'https://apps.apple.com/es/app/canalsur-m%C3%A1s/id1601232221',
    },
    screenshots: [
      {
        src: `${import.meta.env.BASE_URL}screenshots/canalsur-01.webp`,
        alt: {
          en: 'CanalSur Más launch screen promoting live and on-demand programming',
          es: 'Pantalla de inicio de CanalSur Más con directos y programación bajo demanda',
        },
        w: 810,
        h: 1440,
      },
      {
        src: `${import.meta.env.BASE_URL}screenshots/canalsur-02.webp`,
        alt: {
          en: 'CanalSur Más programs screen with Tierra de Talento',
          es: 'Pantalla de programas de CanalSur Más con Tierra de Talento',
        },
        w: 810,
        h: 1440,
      },
      {
        src: `${import.meta.env.BASE_URL}screenshots/canalsur-03.webp`,
        alt: {
          en: 'CanalSur Más annual report screen for the 2021 reporters feature',
          es: 'Pantalla de resumen anual de CanalSur Más con el especial de los reporteros',
        },
        w: 810,
        h: 1440,
      },
      {
        src: `${import.meta.env.BASE_URL}screenshots/canalsur-04.webp`,
        alt: {
          en: 'CanalSur Más celebration of 30 years of Andalusian audiovisual heritage',
          es: 'Celebración de CanalSur Más por 30 años de patrimonio audiovisual andaluz',
        },
        w: 810,
        h: 1440,
      },
    ],
  },
  {
    id: 'cambrian-intelligence',
    type: 'campaign',
    status: 'done',
    title: t('Full Stack Developer', 'Desarrollador Full Stack'),
    org: same('Cambrian Intelligence SLU'),
    start: '2021-05',
    end: '2023-06',
    tagline: t(
      'Multiclass run: Flutter on the front, NestJS on the back.',
      'Una partida multiclase: Flutter delante, NestJS detrás.',
    ),
    summary: t(
      'Full-stack work on healthcare and AI products: Flutter apps, a NestJS/GraphQL backend and an internal email tool.',
      'Trabajo full stack en productos de salud e IA: apps Flutter, un backend con NestJS y GraphQL y una herramienta interna de correo.',
    ),
    highlights: {
      en: [
        'Extended a telemedicine platform used in small hospital projects: NestJS and GraphQL backend features, Neo4j database, Flutter patient-app features with Firebase, and Elm web features.',
        'Built an internal anti-spam email client in Flutter from scratch.',
        "Built the backend and the Flutter mobile/web clients for an ML/AI job-board platform.",
        'Worked remotely on a GCP development machine through VS Code SSH, with Docker containers.',
      ],
      es: [
        'Amplié una plataforma de telemedicina usada en pequeños proyectos hospitalarios: funciones de backend con NestJS y GraphQL, base de datos Neo4j, funciones de la app de pacientes en Flutter con Firebase y funciones web en Elm.',
        'Construí desde cero un cliente interno de correo antispam en Flutter.',
        'Construí el backend y los clientes Flutter móvil y web de una plataforma de empleo con ML/IA.',
        'Trabajé en remoto sobre una máquina de desarrollo en GCP con VS Code SSH y contenedores Docker.',
      ],
    },
    tech: {
      legendary: ['Flutter', 'NestJS'],
      common: ['GraphQL', 'Dart', 'Firebase', 'Elm', 'Docker', 'Google Cloud'],
    },
  },
  {
    id: 'magtel',
    type: 'campaign',
    status: 'done',
    title: t('Cybersecurity Intern', 'Becario de ciberseguridad'),
    org: same('Magtel'),
    start: '2020-12',
    end: '2021-04',
    tagline: t(
      "Cybersecurity practice: testing the company's own website.",
      'Práctica de ciberseguridad: poniendo a prueba la web de la propia empresa.',
    ),
    summary: t(
      "Security internship: tested the company's website in a controlled setting and wrote up the findings, plus general IT support.",
      'Prácticas de seguridad: probé la web de la empresa en un entorno controlado y documenté lo que encontré, además de dar soporte informático general.',
    ),
    highlights: {
      en: [
        "Ran a controlled local security assessment of the company's main website and documented the findings.",
        'Also handled device setup, phone installation and IT tickets.',
      ],
      es: [
        'Realicé una evaluación de seguridad local y controlada de la web principal de la empresa y documenté los hallazgos.',
        'También me ocupé de la configuración de equipos, la instalación de telefonía y los tickets de IT.',
      ],
    },
    tech: { legendary: ['Security assessment'], common: ['IT support'] },
  },
  {
    id: '3d-online-films',
    type: 'campaign',
    status: 'done',
    title: t('Freelance Mobile Developer', 'Desarrollador móvil freelance'),
    org: same('3D Online Films'),
    start: '2019-11',
    end: '2022-09',
    tagline: t(
      'First solo quest: an Android app for a VR 3D film site.',
      'Primera misión en solitario: una app Android para una web de cine 3D en realidad virtual.',
    ),
    summary: t(
      'Made and published an Android app for a 3D movie website, handling the store release myself.',
      'Hice y publiqué una app Android para una web de películas en 3D, encargándome yo mismo del lanzamiento en la tienda.',
    ),
    highlights: {
      en: [
        'Built the Android app in Flutter/Dart and handled the Google Play release myself.',
        'Before settling on Flutter, I prototyped with PhoneGap and Jasonelle, so I chose it on purpose, not by default.',
      ],
      es: [
        'Desarrollé la app Android con Flutter/Dart y gestioné yo mismo la publicación en Google Play.',
        'Antes de quedarme con Flutter, hice prototipos con PhoneGap y Jasonelle, así que lo elegí a propósito, no por defecto.',
      ],
    },
    tech: { legendary: ['Flutter'], common: ['Dart', 'Google Play Console', 'Jasonelle', 'Phonegap'] },
  },
  {
    id: 'neon-project',
    type: 'campaign',
    status: 'done',
    title: t('Curricular Intern', 'Becario curricular'),
    org: same('The Neon Project'),
    start: '2019-02',
    end: '2019-05',
    tagline: t(
      'Level 1: the first real codebase.',
      'Nivel 1: la primera base de código real.',
    ),
    summary: t(
      'First internship: a small Django app and early frontend work with React.',
      'Primeras prácticas: una pequeña app con Django y mis primeros pasos de frontend con React.',
    ),
    highlights: {
      en: [
        'Built a basic Django application.',
        'Contributed to early web frontend work with HTML, CSS, React and Redux.',
      ],
      es: [
        'Desarrollé una aplicación básica con Django.',
        'Participé en tareas iniciales de frontend con HTML, CSS, React y Redux.',
      ],
    },
    tech: { legendary: ['Django', 'React'], common: ['HTML', 'CSS', 'Redux'] },
  },


  // ───────────────────────── Side quests (projects) ─────────────────────────
  // {
  //   id: "test-id",
  //   type: "sidequest",
  //   status: "planned",
  //   title: same("test title"),
  //   org: same("---"),
  //   start: "2027-05",
  //   // end: "2026-12",
  //   tagline: same(
  //     "dtttt"
  //   ),
  //   summary: same(
  //     "rtyrty"
  //   ),
  //   cardSummary: same(
  //     "sdfgsd"
  //   ),
  //   highlights: {
  //     en: [],
  //     es: [],
  //   },
  //   tech: {
  //     legendary: [],
  //     common: [],
  //   },
  // },
   {
    id: "tripboard",
    type: "sidequest",
    status: "planned",
    title: t("Tripboard - Trip planner for groups", "Tripboard - Planificador de viajes para grupos"),
    cardTitle: t("Tripboard", "Tripboard"),
    org: same("Kotlin · Spring Boot"),
    start: "2027-01",
    tagline: t(
      "An app to plan trips with friends and family, with a shared itinerary and budgeting.",
      "Una app para planificar viajes con amigos y familia, con itinerario compartido y presupuesto.",
    ),
    summary: t(
      "",
      "",
    ),
    cardSummary: t(
      "Trip planner for groups",
      "Planificador de viajes para grupos",
    ),
    highlights: {
      en: [],
      es: [],
    },
    tech: {
      legendary: ["Kotlin", "Jetpack Compose","Spring Boot"],
      common: [],
    },
  },
  {
    id: "quest-log",
    type: "sidequest",
    status: "done",
    title: t("Quest Log - this portfolio", "Quest Log - este portfolio"),
    cardTitle: t("Quest Log", "Quest Log"),
    org: same("React / TypeScript"),
    start: "2026-12",
    end: "2026-12",
    tagline: t(
      "A portfolio entry about the portfolio. To understand it, see: this entry.",
      "Una entrada del portfolio sobre el portfolio. Para entenderla, consulta: esta entrada.",
    ),
    summary: t(
      "My portfolio website: an interactive timeline of my work, projects and training, in English and Spanish, with light and dark themes.",
      "Mi web de portfolio: una cronología interactiva de mi trabajo, proyectos y formación, en inglés y español, con tema claro y oscuro.",
    ),
    cardSummary: t(
      "A portfolio entry about the portfolio.",
      "Una entrada del portfolio sobre el portfolio.",
    ),
    highlights: {
      en: [
        "Built with React, TypeScript, Vite and Tailwind, phase by phase from a written PRD.",
        "A timeline where each card's height is proportional to the time spent, with overlapping entries side by side.",
        "English and Spanish, light and dark themes, and a layout designed for desktop and mobile from the start.",
        "All content lives in one typed data file, and the timeline layout logic is kept in pure, tested functions.",
      ],
      es: [
        "Construida con React, TypeScript, Vite y Tailwind, fase a fase a partir de un PRD escrito.",
        "Una cronología donde la altura de cada tarjeta es proporcional al tiempo dedicado, con las entradas que coinciden en el tiempo una al lado de otra.",
        "Inglés y español, temas claro y oscuro, y un diseño pensado desde el principio para escritorio y móvil.",
        "Todo el contenido vive en un único archivo de datos tipado, y la lógica de la cronología está en funciones puras con tests.",
      ],
    },
    tech: {
      legendary: ["React", "TypeScript"],
      common: ["Vite", "Tailwind CSS", "Vitest", "GitHub Actions", "i18n (EN/ES)", "CSS variables theming"],
    },
    screenshots: [
      {
        src: `${import.meta.env.BASE_URL}screenshots/quest-01.webp`,
        alt: {
          en: "Quest Log desktop timeline in the dark theme",
          es: "Cronología de Quest Log en escritorio con el tema oscuro",
        },
        w: 1440,
        h: 900,
      },
      {
        src: `${import.meta.env.BASE_URL}screenshots/quest-02.webp`,
        alt: {
          en: "Quest Log detail panel beside the timeline in the light theme",
          es: "Panel de detalle de Quest Log junto a la cronología con el tema claro",
        },
        w: 1440,
        h: 900,
      },
      {
        src: `${import.meta.env.BASE_URL}screenshots/quest-03.webp`,
        alt: {
          en: "Quest Log card list on mobile",
          es: "Lista de tarjetas de Quest Log en móvil",
        },
        w: 780,
        h: 1688,
      },
      {
        src: `${import.meta.env.BASE_URL}screenshots/quest-04.webp`,
        alt: {
          en: "Quest Log entry detail on mobile",
          es: "Detalle de una entrada de Quest Log en móvil",
        },
        w: 780,
        h: 1688,
      },
    ],
  },
  {
    id: 'nani',
    type: 'sidequest',
    status: 'done',
    title: t(
      'Nani? - Anime Randomizer & Tracker',
      'Nani? - Aleatorizador y seguimiento de anime',
    ),
    cardTitle: t('Nani?', 'Nani?'),
    org: same('React Native · Expo'),
    start: '2026-10',
    end: '2026-11',
    tagline: t(
      'An anime randomizer and tracker, built to learn React Native.',
      'Un aleatorizador y tracker de anime, construido para aprender React Native.',
    ),
    summary: t(
      'A React Native app to discover and track anime; published on Google Play, and my project to learn the React Native ecosystem.',
      'Una app React Native para descubrir y seguir anime, publicada en Google Play; mi proyecto para aprender el ecosistema de React Native.',
    ),
    highlights: {
      en: [
        'Built and published an anime discovery and watchlist app to learn the React Native ecosystem: filter by genre, format, score and year, swipe to save or skip, and track what you watch with status and ratings.',
        'Implemented swipe-card gestures, a flip-card detail view and a scripted offline onboarding with Reanimated 3 and Gesture Handler.',
        "Local-first storage with Drizzle/SQLite and AsyncStorage, AniList's GraphQL API through urql, Jest unit tests and Expo EAS Build releases.",
      ],
      es: [
        'Construí y publiqué una app de descubrimiento y lista de seguimiento de anime para aprender el ecosistema de React Native: filtra por género, formato, puntuación y año, desliza para guardar o descartar y sigue lo que ves con estado y valoraciones.',
        'Implementé gestos de tarjetas deslizables, una vista de detalle con tarjeta giratoria y un onboarding guiado sin conexión con Reanimated 3 y Gesture Handler.',
        'Almacenamiento local-first con Drizzle/SQLite y AsyncStorage, la API GraphQL de AniList con urql, tests unitarios con Jest y publicaciones con Expo EAS Build.',
      ],
    },
    tech: {
      legendary: ['React Native', 'TypeScript'],
      common: [
        'Expo',
        'Expo Router',
        'NativeWind',
        'Zustand',
        'urql',
        'GraphQL',
        'Reanimated',
        'Gesture Handler',
        'Drizzle',
        'SQLite',
        'Jest',
        'EAS Build',
      ],
    }, links: {
      playStore: 'https://play.google.com/store/apps/details?id=com.alurei97.nani',
      github: 'https://github.com/alurei97/nani',
    },
    screenshots: [
      {
        src: `${import.meta.env.BASE_URL}screenshots/nani-01.webp`,
        alt: {
          en: 'Nani anime mood discovery filters with genre, format, score and release year',
          es: 'Filtros de descubrimiento de anime de Nani por género, formato, puntuación y año',
        },
        w: 1440,
        h: 3216,
      },
      {
        src: `${import.meta.env.BASE_URL}screenshots/nani-02.webp`,
        alt: {
          en: 'Nani personal anime list with planned, watching and completed titles',
          es: 'Lista personal de anime de Nani con títulos pendientes, vistos y completados',
        },
        w: 1440,
        h: 3216,
      },
      {
        src: `${import.meta.env.BASE_URL}screenshots/nani-03.webp`,
        alt: {
          en: 'Nani anime detail with synopsis, status, rating and trailer action',
          es: 'Detalle de anime de Nani con sinopsis, estado, puntuación y acción de tráiler',
        },
        w: 1440,
        h: 3216,
      },
      {
        src: `${import.meta.env.BASE_URL}screenshots/nani-04.webp`,
        alt: {
          en: 'Nani discovery card for Lime-iro Ryuukitan X CROSS: Koi',
          es: 'Tarjeta de descubrimiento de Nani para Lime-iro Ryuukitan X CROSS: Koi',
        },
        w: 1440,
        h: 3216,
      },
      {
        src: `${import.meta.env.BASE_URL}screenshots/nani-05.webp`,
        alt: {
          en: 'Nani discovered-anime detail with skip and save-to-list actions',
          es: 'Detalle de anime descubierto en Nani con acciones para descartar y guardar',
        },
        w: 1440,
        h: 3216,
      },
    ],
  },
  {
    id: 'pitbox-wall',
    type: 'sidequest',
    status: 'done',
    title: t(
      'Pitbox Wall - F1 race weekend companion',
      'Pitbox Wall - Compañero para los fines de semana de F1',
    ),
    cardTitle: same('Pitbox Wall'),
    org: same('Flutter'),
    start: '2026-09',
    end: '2026-09',
    tagline: t(
      'Your pit-wall companion for F1 race weekends.',
      'Tu compañero de muro de boxes para los fines de semana de F1.',
    ),
    summary: t(
      'An F1 companion app with race calendars, results and standings, plus an assistant that answers stats questions. Published on Google Play.',
      'Una app de F1 con calendarios de carrera, resultados y clasificaciones, además de un asistente que responde preguntas de estadísticas. Publicada en Google Play.',
    ),
    highlights: {
      en: [
        'Race schedules, qualifying and race results, driver profiles and standings, all from public F1 data.',
        'An interactive standings-progression chart, backed by an offline-first Drift/SQLite cache with freshness rules for each kind of data.',
        'A streaming natural-language assistant that answers F1 stats questions from the cached season context.',
      ],
      es: [
        'Calendarios de carrera, resultados de clasificación y carrera, perfiles de pilotos y clasificaciones, todo a partir de datos públicos de F1.',
        'Un gráfico interactivo de evolución del campeonato, apoyado en una caché offline-first con Drift/SQLite y reglas de frescura según el tipo de dato.',
        'Un asistente en lenguaje natural con respuestas en streaming que contesta preguntas de estadísticas de F1 a partir del contexto de temporada en caché.',
      ],
    },
    tech: {
      legendary: ['Flutter', 'Drift / SQLite'],
      common: ['Dart', 'Public F1 data', 'Natural-language assistant'],
    },
    links: {
      playStore: 'https://play.google.com/store/apps/details?id=com.alurei97.pitboxwall',
      github: 'https://github.com/alurei97/pitbox_wall',
    },
    screenshots: [
      {
        src: `${import.meta.env.BASE_URL}screenshots/pitbox-01.webp`,
        alt: {
          en: 'Pitbox Wall race result and driver standings screen',
          es: 'Pantalla de resultados de carrera y clasificación de pilotos de Pitbox Wall',
        },
        w: 420,
        h: 904,
      },
      {
        src: `${import.meta.env.BASE_URL}screenshots/pitbox-02.webp`,
        alt: {
          en: 'Pitbox Wall 2026 Formula 1 race calendar',
          es: 'Calendario de carreras de Fórmula 1 de 2026 en Pitbox Wall',
        },
        w: 421,
        h: 899,
      },
      {
        src: `${import.meta.env.BASE_URL}screenshots/pitbox-03.webp`,
        alt: {
          en: 'Pitbox Wall Italian Grand Prix race details and results',
          es: 'Detalles y resultados del Gran Premio de Italia en Pitbox Wall',
        },
        w: 421,
        h: 901,
      },
      {
        src: `${import.meta.env.BASE_URL}screenshots/pitbox-05.webp`,
        alt: {
          en: 'Pitbox Wall driver championship standings chart',
          es: 'Gráfico de clasificación del campeonato de pilotos de Pitbox Wall',
        },
        w: 421,
        h: 900,
      },
      {
        src: `${import.meta.env.BASE_URL}screenshots/pitbox-06.webp`,
        alt: {
          en: 'Pitbox Wall AI race engineer welcome screen',
          es: 'Pantalla de bienvenida del ingeniero de carrera con IA de Pitbox Wall',
        },
        w: 421,
        h: 901,
      },
      {
        src: `${import.meta.env.BASE_URL}screenshots/pitbox-07.webp`,
        alt: {
          en: 'Pitbox Wall AI answer comparing Formula 1 constructors',
          es: 'Respuesta de la IA de Pitbox Wall comparando constructores de Fórmula 1',
        },
        w: 421,
        h: 898,
      },
    ],
  },
  {
    id: 'fliou-fliou',
    type: 'sidequest',
    status: 'done',
    title: t(
      'Fliou Fliou - Offline card game against AI',
      'Fliou Fliou - Juego de cartas offline contra la IA',
    ),
    cardTitle: same('Fliou Fliou'),
    org: same('Flutter'),
    start: '2026-07',
    end: '2026-08',
    tagline: t(
      'An offline card game where 2–5 players face AI opponents.',
      'Un juego de cartas offline donde 2–5 jugadores se enfrentan a oponentes con IA.',
    ),
    summary: t(
      'A card game for 2–5 players against computer opponents, playable offline, with a tutorial and English/Spanish support. Published on Google Play.',
      'Un juego de cartas para 2–5 jugadores contra oponentes controlados por el ordenador, jugable sin conexión y con tutorial y soporte en inglés y español. Publicado en Google Play.',
    ),
    highlights: {
      en: [
        'Implemented the turn actions, card rules and win conditions for a digital card game.',
        'Kept the rulebook apart from the interface: a pure Dart domain layer with Clean Architecture, and a Cubit running the game loop.',
        'Added a tutorial, animated card interactions and English/Spanish localization.',
      ],
      es: [
        'Implementé las acciones por turno, las reglas de las cartas y las condiciones de victoria de un juego de cartas digital.',
        'Separé el reglamento de la interfaz: una capa de dominio en Dart puro con Clean Architecture y un Cubit que lleva el bucle de juego.',
        'Añadí un tutorial, interacciones animadas de las cartas y localización en inglés y español.',
      ],
    },
    tech: {
      legendary: ['Flutter', 'Cubit'],
      common: ['Dart', 'Clean Architecture', 'Localization'],
    },
    links: {
      playStore: 'https://play.google.com/store/apps/details?id=com.flioufliou.fliou_fliou',
      github: 'https://github.com/alurei97/fliou_fliou',
    },
    screenshots: [
      {
        src: `${import.meta.env.BASE_URL}screenshots/fliou-01.webp`,
        alt: {
          en: 'Fliou Fliou main menu with Play versus AI',
          es: 'Menú principal de Fliou Fliou con Jugar contra IA',
        },
        w: 1840,
        h: 860,
      },
      {
        src: `${import.meta.env.BASE_URL}screenshots/fliou-02.webp`,
        alt: {
          en: 'Fliou Fliou tutorial rules for laying eggs and defending cards',
          es: 'Tutorial de Fliou Fliou con las reglas para poner huevos y defender cartas',
        },
        w: 1838,
        h: 858,
      },
      {
        src: `${import.meta.env.BASE_URL}screenshots/fliou-03.webp`,
        alt: {
          en: 'Fliou Fliou multiplayer turn with player cards and action log',
          es: 'Turno multijugador de Fliou Fliou con cartas y registro de acciones',
        },
        w: 1839,
        h: 860,
      },
      {
        src: `${import.meta.env.BASE_URL}screenshots/fliou-04.webp`,
        alt: {
          en: 'Fliou Fliou end-game standings with the player in second place',
          es: 'Clasificación final de Fliou Fliou con el jugador en segunda posición',
        },
        w: 1838,
        h: 859,
      },
    ],
  },
  {
    id: 'flame-arcade',
    type: 'sidequest',
    status: 'done',
    title: t(
      'Ballz Grabber - Tiny arcade game',
      'Ballz Grabber - Pequeño juego arcade',
    ),
    cardTitle: same('Ballz Grabber'),
    org: same('Flutter · Flame'),
    start: '2025-01',
    end: '2025-01',
    tagline: t(
      'A tiny arcade: catch the falling balls, chase the high score.',
      'Un arcade diminuto: atrapa las bolas que caen y persigue la máxima puntuación.',
    ),
    summary: t(
      'A small arcade game made to learn the Flame game engine for Flutter.',
      'Un pequeño juego arcade que hice para aprender el motor de juegos Flame para Flutter.',
    ),
    highlights: {
      en: [
        'Move a paddle to catch falling balls, score points and restart after game over.',
        'A learning project for the Flame game engine.',
      ],
      es: [
        'Mueve una paleta para atrapar bolas que caen, suma puntos y reinicia la partida al perder.',
        'Un proyecto de aprendizaje del motor Flame.',
      ],
    },
    tech: { legendary: ['Flutter', 'Flame'], common: ['Dart'] },
    links: {
      github: 'https://github.com/alurei97/ballz_grabber',
    },
    screenshots: [
      {
        src: `${import.meta.env.BASE_URL}screenshots/ballz-01.webp`,
        alt: {
          en: 'Ballz Grabber home screen with instructions and Play button',
          es: 'Pantalla de inicio de Ballz Grabber con las instrucciones y el botón de jugar',
        },
        w: 840,
        h: 1800,
      },
      {
        src: `${import.meta.env.BASE_URL}screenshots/ballz-02.webp`,
        alt: {
          en: 'Ballz Grabber gameplay with falling balls, paddle and score',
          es: 'Partida de Ballz Grabber con bolas cayendo, la paleta y la puntuación',
        },
        w: 840,
        h: 1800,
      },
      {
        src: `${import.meta.env.BASE_URL}screenshots/ballz-03.webp`,
        alt: {
          en: 'Ballz Grabber game over screen with the final score',
          es: 'Pantalla de fin de partida de Ballz Grabber con la puntuación final',
        },
        w: 840,
        h: 1800,
      },
    ],
  },
  {
    id: 'alertivity',
    type: 'sidequest',
    status: 'done',
    title: t(
      'Alertivity - Outdoor safety alerts app',
      'Alertivity - App de alertas de seguridad al aire libre',
    ),
    cardTitle: same('Alertivity'),
    org: same('Android · Java'),
    start: '2019-02',
    end: '2019-10',
    tagline: t(
      'Thesis quest: an outdoor safety app with location-based alerts.',
      'Misión de tesis: una app de seguridad al aire libre con alertas según la ubicación.',
    ),
    summary: t(
      'My thesis project: an Android app for outdoor activities that tracks your route and can send automatic alerts by call or SMS, based on your location.',
      'Mi trabajo de fin de grado: una app Android para actividades al aire libre que registra tu ruta y puede enviar alertas automáticas por llamada o SMS según tu ubicación.',
    ),
    highlights: {
      en: [
        'A native Android app (Java, Android 9) that automatically alerts chosen phone numbers when something goes wrong during an outdoor activity.',
        "Follows your route on Google Maps (routes stored as KML files) and sends the alert by itself if you stay still for too long, exceed the route's estimated time or drift away from the route.",
        'Alerts are up to 1 call and 2 SMS, also available on demand with an emergency button.',
        'Users and data with Firebase Authentication and Realtime Database; start, pause and finish routes with an estimated duration; Android permissions and notifications.',
        'Graduated with Highest Honours, delivered with a technical manual, code manual, user manual, presentation and demo video.',
      ],
      es: [
        'Una app Android nativa (Java, Android 9) que avisa automáticamente a los teléfonos elegidos cuando algo va mal durante una actividad al aire libre.',
        'Sigue tu ruta en Google Maps (rutas guardadas en ficheros KML) y envía la alerta por sí sola si te quedas quieto demasiado tiempo, superas el tiempo estimado de la ruta o te alejas de ella.',
        'Las alertas son hasta 1 llamada y 2 SMS, y también se pueden lanzar a mano con un botón de emergencia.',
        'Usuarios y datos con Firebase Authentication y Realtime Database; iniciar, pausar y finalizar rutas con duración estimada; permisos y notificaciones de Android.',
        'Terminé el grado con Matrícula de Honor, con entrega de manual técnico, manual de código, manual de usuario, presentación y vídeo de demostración.',
      ],
    },
    tech: {
      legendary: ['Android', 'Java'],
      common: [
        'Firebase Authentication',
        'Realtime Database',
        'Google Maps SDK',
        'KML',
        'Android permissions and notifications',
      ],
    },
    links: {
      github: 'https://github.com/alurei97/Alertivity/releases',
      demo: 'https://youtu.be/4ikQq9jpu2w',
    },
    screenshots: [
      {
        src: `${import.meta.env.BASE_URL}screenshots/alertivity-01.webp`,
        alt: {
          en: 'Alertivity map with a loaded route, ready to start',
          es: 'Mapa de Alertivity con una ruta cargada, lista para empezar',
        },
        w: 540,
        h: 1080,
      },
      {
        src: `${import.meta.env.BASE_URL}screenshots/alertivity-02.webp`,
        alt: {
          en: 'Alertivity route in progress, timing how long the user has stayed still',
          es: 'Ruta en curso en Alertivity, midiendo el tiempo que el usuario lleva quieto',
        },
        w: 720,
        h: 1440,
      },
      {
        src: `${import.meta.env.BASE_URL}screenshots/alertivity-03.webp`,
        alt: {
          en: 'Alertivity notification warning that the route time is running out',
          es: 'Notificación de Alertivity avisando de que se acaba el tiempo de la ruta',
        },
        w: 540,
        h: 1080,
      },
      {
        src: `${import.meta.env.BASE_URL}screenshots/alertivity-04.webp`,
        alt: {
          en: 'Alertivity dialog to set the estimated route duration',
          es: 'Diálogo de Alertivity para indicar la duración estimada de la ruta',
        },
        w: 540,
        h: 1080,
      },
    ],
  },

  // ───────────────────────── Training ─────────────────────────
  {
    id: 'computer-engineering',
    type: 'training',
    status: 'done',
    title: t(
      'Computer Engineering, Specialisation in Computing',
      'Ingeniería Informática, Mención en Computación',
    ),
    cardTitle: t(
      'Computer Engineering',
      'Ingeniería Informática',
    ),
    org: t('University of Córdoba', 'Universidad de Córdoba'),
    start: '2015-09',
    end: '2019-10',
    tagline: t(
      'Starting class: Specialising in Computing.',
      'Clase inicial: Especialización en Computación.',
    ),
    summary: t(
      'A four-year engineering degree specialised in computing; my thesis earned the highest honours.',
      'Grado de ingeniería de cuatro años con especialización en computación; mi trabajo de fin de grado obtuvo Matrícula de Honor.',
    ),
    highlights: {
      en: [
        'Thesis quest: Alertivity, graduated with Distinction (Highest Honours).',
      ],
      es: ['Misión de tesis: Alertivity, con Matrícula de Honor.'],
    },
    tech: { legendary: [], common: [] },
  },
  {
    id: 'cisco-ccna',
    type: 'training',
    status: 'done',
    title: t(
      'Cisco Networking Academy: CCNA 1 and 2',
      'Cisco Networking Academy: CCNA 1 y 2',
    ),
    cardTitle: t(
      'CCNA 1 and 2',
      'CCNA 1 y 2',
    ),
    org: same('Cisco Networking Academy'),
    start: '2018-06',
    end: '2018-06',
    tagline: t(
      'Networking basics: how data finds its way.',
      'Fundamentos de redes: cómo encuentran los datos su camino.',
    ),
    summary: t(
      'Networking fundamentals: how networks, routing and switching work.',
      'Fundamentos de redes: cómo funcionan las redes, el enrutamiento y la conmutación.',
    ),
    highlights: {
      en: ['Introduction to Networks; Basic Routing and Switching Principles.'],
      es: [
        'Introducción a las redes; Principios básicos de enrutamiento y switching.',
      ],
    },
    tech: { legendary: [], common: ['Networking', 'Routing', 'Switching'] },
  },
  {
    id: 'mainfor-cybersecurity',
    type: 'training',
    status: 'done',
    title: t(
      'Advanced Cybersecurity Programme',
      'Programa avanzado de Ciberseguridad',
    ),
    org: same('Mainfor'),
    start: '2020-04',
    end: '2020-06',
    tagline: t(
      'Side training in cybersecurity.',
      'Formación paralela en ciberseguridad.',
    ),
    summary: t(
      'Cybersecurity training: tools like Nmap and Burp Suite, and how to run a pentest from start to finish.',
      'Formación en ciberseguridad: herramientas como Nmap y Burp Suite y cómo hacer un pentest de principio a fin.',
    ),
    highlights: {
      en: [
        'Final project: a simulated security audit on three VirtualBox machines acting as the computers of a fictional company (Linux 2.4, Windows XP SP1 and Windows 10 TH1).',
        'Mapped and scanned each machine with Nmap, Nikto, OpenVAS and Nessus, then listed the vulnerabilities found.',
        'Exploited them by hand or with Metasploit, and documented each step, the result and how to fix it in a technical report (delivered 28 Jun 2020).',
        'The course also covered Burp Suite and how to run a pentest from start to finish.',
      ],
      es: [
        'Proyecto final: una auditoría de seguridad simulada sobre tres máquinas virtuales en VirtualBox que hacían de equipos de una empresa ficticia (Linux 2.4, Windows XP SP1 y Windows 10 TH1).',
        'Mapeé y escaneé cada máquina con Nmap, Nikto, OpenVAS y Nessus, y listé las vulnerabilidades encontradas.',
        'Las exploté a mano o con Metasploit, y documenté cada paso, el resultado y cómo corregirlo en un informe técnico (entregado el 28 de junio de 2020).',
        'El curso también cubrió Burp Suite y cómo hacer un pentest de principio a fin.',
      ],
    },
    tech: {
      legendary: ['Nmap', 'Metasploit'],
      common: ['Nikto', 'OpenVAS', 'Nessus', 'Burp Suite', 'VirtualBox'],
    },
  },
  {
    id: 'iot-smart-city-5g',
    type: 'training',
    status: 'done',
    title: t(
      'IoT and Smart City Solutions for 5G',
      'IoT y Smart City aplicables a entornos 5G',
    ),
    org: same('Integra Conocimiento e Innovación S.L.'),
    start: '2026-10',
    end: '2026-12',
    tagline: t(
      'IoT for smart cities over 5G.',
      'IoT para ciudades inteligentes sobre 5G.',
    ),
    summary: t(
      'How connected devices and 5G power smart-city services, with hands-on labs on an Arduino ESP32 WROVER module.',
      'Cómo los dispositivos conectados y el 5G impulsan los servicios de las ciudades inteligentes, con prácticas en un módulo Arduino ESP32 WROVER.',
    ),
    highlights: {
      en: ['Hands-on labs with an Arduino ESP32 WROVER module.'],
      es: ['Prácticas con un módulo Arduino ESP32 WROVER.'],
    },
    tech: { legendary: ['Arduino', 'ESP32'], common: ['IoT', '5G'] },
  },
  {
    id: 'vr-ar-5g',
    type: 'training',
    status: 'planned',
    title: t(
      'Virtual and Augmented Reality Programming for 5G',
      'Programación realidad virtual y realidad aumentada aplicables en entornos 5G',
    ),
    cardTitle: t(
      'VR and AR for 5G',
      'VR y AR para 5G',
    ),
    org: same('Integra Conocimiento e Innovación S.L.'),
    start: '2027-01',
    end: '2027-02',
    tagline: t(
      'Currently leveling up: VR and AR for 5G.',
      'Subiendo de nivel ahora mismo: VR y AR para 5G.',
    ),
    summary: t(
      'VR and AR programming for 5G',
      'Programación de VR y AR aplicables en entornos 5G',
    ),
    highlights: {
      en: ['Hands-on labs with an Arduino ESP32 WROVER module.'],
      es: ['Prácticas con un módulo Arduino ESP32 WROVER.'],
    },
    tech: { legendary: ['Arduino', 'ESP32'], common: ['IoT', '5G'] },
  }
] satisfies Entry[]
