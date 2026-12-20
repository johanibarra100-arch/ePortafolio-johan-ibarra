/* ------------------------------------------------------------------
   data.js — all portfolio content lives here. Edit this file to
   add projects / talks; the site renders itself from it.
   Every text field is { en, es }. Leave `link` / `embed` out to hide
   the matching button.
   Photos: drop  assets/johan.jpg  (portrait) and  assets/talks/<id>.jpg
   (one per talk, ids below). Missing photos fall back to a contour tile.
------------------------------------------------------------------- */
(function () {
  var b = function (en, es) { return { en: en, es: es }; };

  window.PORTFOLIO = {
    email: 'johanibarra100@gmail.com',
    linkedin: 'https://www.linkedin.com/in/johan-alejandro-ibarra-cuellar-5105481a8',
    cvFile: '',
    cvLinks: [
      { label: b('CV · English', 'CV · Inglés'), url: 'https://drive.google.com/file/d/1qczRXu-JA8JPvhMqj2_Z4QYJz5Was69E/view?usp=sharing' },
      { label: b('CV · Spanish', 'CV · Español'), url: 'https://drive.google.com/file/d/1E5UYUFYt80lTTt8GR2Apc2e27DwktWsF/view?usp=sharing' },
      { label: b('Europass', 'Europass'), url: 'https://drive.google.com/file/d/1YX8YeGRjdkOgDnXv0nnq41zANh9lmeUz/view?usp=sharing' }
    ],            // e.g. 'assets/Johan-Ibarra-CV.pdf' -> shows a "Download CV" button
    portrait: 'assets/johan.jpg',
    // Contact form (FormSubmit, no account needed; first message triggers a one-time activation email)
    formEndpoint: 'https://formsubmit.co/ajax/johanibarra100@gmail.com',

    tagline: {
      en: ['Geoscientist', 'GIS', 'Remote Sensing', 'Machine Learning', 'Artificial Intelligence', 'Spatial Analysis', 'AI4EO', 'Data Science', 'Earth Observation', 'Database Management', 'Geovisualization', 'Automation'],
      es: ['Geocientífico', 'SIG', 'Percepción Remota', 'Machine Learning', 'Inteligencia Artificial', 'Análisis Espacial', 'AI4EO', 'Ciencia de Datos', 'Observación de la Tierra', 'Gestión de Bases de Datos', 'Geovisualización', 'Automatización']
    },

    about: {
      en: [
        'I’m a geoscientist from Universidad de los Andes and a Master’s student in the Erasmus Mundus Copernicus Master in Digital Earth (GeoData Science track) at the University of Salzburg. I work at the crossroads of Remote Sensing, Spatial Analysis, Machine Learning and AI, and I’m aiming for roles such as Geospatial Data Scientist or GeoAI Data Scientist.',
        'Before the Master’s I worked as Customer Support Specialist at HappyRobot (May–October) and, previously, as Support Analyst at Esri Colombia, where I supported the ArcGIS suite (Pro, Online, Enterprise) alongside QGIS, Python, SEISAN, Seismic Unix and Oasis Montaj. I led the SINERGIA student chapter (EAGE–ACGGP–SEG) in 2023–2024 and was the Geosciences student representative.'
      ],
      es: [
        'Soy geocientífico de la Universidad de los Andes y estudiante del Erasmus Mundus Copernicus Master in Digital Earth (especialidad GeoData Science) en la Universidad de Salzburgo. Trabajo en la intersección de Percepción Remota, Análisis Espacial, Machine Learning e IA, y aspiro a roles como Geospatial Data Scientist o GeoAI Data Scientist.',
        'Antes del máster trabajé como Customer Support Specialist en HappyRobot (mayo–octubre) y, previamente, como Analista de Soporte en Esri Colombia, donde di soporte sobre la suite ArcGIS (Pro, Online, Enterprise) junto con QGIS, Python, SEISAN, Seismic Unix y Oasis Montaj. Lideré el capítulo estudiantil SINERGIA (EAGE–ACGGP–SEG) en 2023–2024 y fui representante estudiantil de Geociencias.'
      ]
    },

    dossier: {
      nat:  { k: b('Nationality', 'Nacionalidad'), v: b('Colombia', 'Colombia'), c: '4.57° N · 74.30° W' },
      lang: { k: b('Languages', 'Idiomas'), levels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
              items: [ { n: b('Spanish', 'Español'), lv: 6, tag: b('Native', 'Nativo') },
                       { n: b('English', 'Inglés'), lv: 5, tag: b('C1 · IELTS 7.0', 'C1 · IELTS 7.0') } ] },
      aim:  { k: b('Aiming for', 'Objetivo'), v: b('Geospatial Data Scientist · GeoAI', 'Geospatial Data Scientist · GeoAI'), sub: [b('Earth observation', 'Observación de la Tierra'), b('Spatial analysis', 'Análisis espacial'), b('Machine learning & AI', 'Machine learning e IA')] }
    },

    /* Experience / education / leadership — the old CV tab, merged into Profile */
    path: {
      experience: [
        { when: b('May – Oct 2026', 'May – Oct 2026'), title: b('Customer Support Specialist', 'Customer Support Specialist'), org: 'HappyRobot',
          text: b('Customer support on HappyRobot’s AI-agent platform, working with voice and text automation workflows.', 'Soporte al cliente en la plataforma de agentes de IA de HappyRobot, con flujos de automatización de voz y texto.') },
        { when: b('Dec 2024 – Jun 2026', 'Dic 2024 – Jun 2026'), title: b('GIS Support Analyst, Level I', 'Analista de Soporte SIG, Nivel I'), org: 'Esri Colombia',
          text: b('260+ support cases across ArcGIS Pro, Online and Enterprise: publishing spatial data, web maps, feature services and enterprise geodatabases, plus technical documentation and integrations. Customer satisfaction above 4.7/5.', 'Más de 260 casos de soporte en ArcGIS Pro, Online y Enterprise: publicación de datos espaciales, mapas web, servicios de entidades y geodatabases empresariales, además de documentación técnica e integraciones. Satisfacción del cliente superior a 4,7/5.') },
        { when: b('Jan – Nov 2024', 'Ene – Nov 2024'), title: b('GIS Professional, Junior', 'Profesional SIG, Junior'), org: 'Esri Colombia',
          text: b('Built ArcGIS-based apps for interactive and digital storytelling, presented at Planeta Esri and GISDay (ANH). One app was featured in the exhibition “CODAZZI: Cartographies of a Global Archive”, and I helped build platforms that combine historical cartography with project-management tools.', 'Desarrollé aplicaciones sobre ArcGIS para narrativa interactiva y digital, presentadas en Planeta Esri y GISDay (ANH). Una app fue parte de la exposición “CODAZZI: Cartografías de un archivo global” y apoyé plataformas que integran cartografía histórica con herramientas de gestión de proyectos.') },
        { when: b('Aug 2022 – Dec 2023', 'Ago 2022 – Dic 2023'), title: b('Academic Tutor, Geosciences', 'Monitor académico, Geociencias'), org: 'Universidad de los Andes',
          text: b('Taught support sessions for Geosciences, GNSS, Endogenous Processes and “El Núcleo”, mentoring in GIS, geochemistry and geology. Student performance improved by 40% with 100% satisfaction.', 'Sesiones de apoyo en Geociencias, GNSS, Procesos Endógenos y “El Núcleo”, con mentoría en SIG, geoquímica y geología. El rendimiento estudiantil mejoró 40% con 100% de satisfacción.') },
        { when: b('Aug – Oct 2022', 'Ago – Oct 2022'), title: b('Academic Ambassador (Scouting Program)', 'Embajador académico (Programa Scouting)'), org: 'Universidad de los Andes', text: b('', '') }
      ],
      education: [
        { detail: 'cde', when: b('2026 – 2028', '2026 – 2028'), title: b('Copernicus Master in Digital Earth — GeoData Science track', 'Copernicus Master in Digital Earth — especialidad GeoData Science'), org: b('University of Salzburg · Université Bretagne Sud · Erasmus Mundus', 'Universidad de Salzburgo · Université Bretagne Sud · Erasmus Mundus'),
          text: b('Geoinformatics, Earth observation and data science with an AI focus.', 'Geoinformática, observación de la Tierra y ciencia de datos con enfoque en IA.') },
        { when: b('2020 – 2025', '2020 – 2025'), title: b('BSc Geosciences', 'Geociencias (BSc)'), org: 'Universidad de los Andes · EQF 6',
          text: b('Thesis on remote sensing and machine learning for soil organic carbon. Minors in Geography, Bioinformatics, Digital Narratives and Scientific Narrative.', 'Tesis sobre percepción remota y machine learning para carbono orgánico del suelo. Minors en Geografía, Bioinformática, Narrativas Digitales y Narrativa Científica.') },
        { when: b('2025', '2025'), title: b('GIS, Mapping, and Spatial Analysis (specialization)', 'SIG, Mapeo y Análisis Espacial (especialización)'), org: 'University of Toronto · Coursera', link: 'https://www.coursera.org/account/accomplishments/specialization/3XLM16G3KTIA',
          text: b('Four-course specialization including the Capstone project.', 'Especialización de cuatro cursos, incluido el proyecto Capstone.') },
        { link: 'https://www.coursera.org/account/accomplishments/verify/2FNHH2HVZD3F', when: b('Certificate', 'Certificado'), title: b('Command Line in Linux', 'Command Line in Linux'), org: 'Coursera', text: b('', '') },
        { link: 'https://www.coursera.org/account/accomplishments/verify/458CSYLN7MIU', when: b('Certificate', 'Certificado'), title: b('Introduction to SQL', 'Introduction to SQL'), org: 'University of Michigan · Coursera', text: b('', '') },
        { detail: 'academy', when: b('Esri Academy', 'Esri Academy'), title: b('99 courses · ArcGIS Pro Associate', '99 cursos · ArcGIS Pro Associate'), org: 'Esri',
          text: b('Online courses on ArcGIS Pro, ArcGIS Online and ArcGIS Enterprise, support services and other technical topics, plus instructor-led courses. Certified ArcGIS Pro Associate 2025 (earned in 2026).', 'Cursos en línea de ArcGIS Pro, ArcGIS Online y ArcGIS Enterprise, servicios de soporte y otros temas técnicos, además de cursos presenciales. Certificación ArcGIS Pro Associate 2025 (obtenida en 2026).') },
        { when: b('2023', '2023'), title: b('Diploma in Public Policy for Earth Science Professionals', 'Diplomado en Política Pública para Profesionales de las Geociencias'), org: 'ESAP Colombia', text: b('', '') }
      ],
      leadership: [
        { detail: 'sinergia', when: b('2023 – 2024', '2023 – 2024'), title: b('President, SINERGIA student chapter', 'Presidente, capítulo estudiantil SINERGIA'), org: 'EAGE · ACGGP · SEG',
          text: b('Led the chapter and its initiatives.', 'Lideré el capítulo y sus iniciativas.') },
        { when: b('2023', '2023'), title: b('Research group leader, SINERGIA SEISMOS', 'Líder del semillero SINERGIA SEISMOS'), org: 'Universidad de los Andes', text: b('Seismology research group (crustal structure with receiver functions and passive seismics).', 'Semillero de investigación en sismología (estructura cortical con funciones del receptor y sísmica pasiva).') },
        { when: b('2023', '2023'), title: b('Research group leader, Source-to-Sink Project', 'Líder del semillero Source-to-Sink'), org: 'Universidad de los Andes', text: b('', '') },
        { detail: 'studentrep', when: b('2023', '2023'), title: b('Student representative', 'Representante estudiantil'), org: b('Department of Geosciences · Universidad de los Andes', 'Departamento de Geociencias · Universidad de los Andes'), text: b('', '') },
        { when: b('2022', '2022'), title: b('Youth leader', 'Líder juvenil'), org: 'Programa Transforma e Impacta (Bogotá)', text: b('', '') }
      ]
    },

    /* Map gallery: drop images in assets/maps/<id>.jpg (or set `src`). Missing images show a contour tile. */
    maps: [
      { id: 'hidrogeno-ginebra', project: 'ginebra-hidrogeno', title: b('White hydrogen: priority areas, Ginebra Ophiolitic Complex', 'Hidrógeno blanco: áreas prioritarias, Complejo Ofiolítico de Ginebra'), tool: 'ArcGIS Pro · Sentinel-2', embed: 'https://geoapps.esri.co/portal/apps/experiencebuilder/experience/?id=f00254a8f002402794f4eca0d28c96cb',
        text: b('Vegetation indices and structural lineaments from DEM and hillshade to flag disturbed soils.', 'Índices de vegetación y lineamientos estructurales a partir de DEM y sombreado para señalar suelos alterados.'), link: 'https://geoapps.esri.co/portal/apps/storymaps/stories/a8d1235af2ce41c7a073a6324b96a4cf' },
      { id: 'soc-dona-juana', project: 'soc-dona-juana', title: b('Soil organic carbon, Doña Juana Volcanic Complex', 'Carbono orgánico del suelo, Complejo Volcánico Doña Juana'), tool: 'Python · Remote Sensing',
        slides: [
          { src: 'assets/sig/soc-1.jpg', w: 1673, h: 974, cap: b("Predicted soil organic carbon, 2022 (SOC_Predictions_2022)", "Carbono orgánico del suelo predicho, 2022 (SOC_Predictions_2022)") },
          { src: 'assets/sig/soc-2.jpg', w: 1673, h: 974, cap: b("Predicted soil organic carbon, 2024 (SOC_Predictions_2024)", "Carbono orgánico del suelo predicho, 2024 (SOC_Predictions_2024)") },
          { src: 'assets/sig/soc-3.jpg', w: 1624, h: 974, cap: b("Change in soil organic carbon, 2022–2024 (clouds masked)", "Cambio del carbono orgánico del suelo, 2022–2024 (nubes enmascaradas)") }],
        text: b('Machine-learning prediction of SOC from vegetation indices and a DEM.', 'Predicción de COS con machine learning a partir de índices de vegetación y un DEM.'), link: 'https://repositorio.uniandes.edu.co/entities/publication/55386fa2-6e2c-45a9-a184-c25669739efc' },
      { id: 'delfos-dashboard', project: 'delfos', title: b('Delfos: spatial analysis of high-impact crime', 'Delfos: análisis espacial de delitos de alto impacto'), tool: 'ArcGIS Dashboards', embed: 'https://uecinvestigacion.maps.arcgis.com/apps/dashboards/52a646ef2a524cf89ffb58f5d2d37728',
        text: b('Dashboard of National Police data on homicides and other high-impact crimes.', 'Tablero con datos de la Policía Nacional sobre homicidios y otros delitos de alto impacto.'), link: 'https://uecinvestigacion.maps.arcgis.com/apps/dashboards/52a646ef2a524cf89ffb58f5d2d37728' },
      { id: 'experience-builder-ai', project: 'experience-builder-ai', title: b('ArcGIS Experience Builder for Developers: Creating AI Widgets', 'ArcGIS Experience Builder for Developers: creación de widgets con IA'), tool: 'Experience Builder · Gemini AI', embed: 'https://geoapps.esri.co/GeminiAI/',
        text: b('Custom Experience Builder widgets that bring generative AI into a web GIS app.', 'Widgets personalizados de Experience Builder que llevan la IA generativa a una aplicación web SIG.'), link: 'https://geoapps.esri.co/GeminiAI/' },
      { id: 'monteria-flood', title: b("Montería flood event: Sentinel-1 vs Sentinel-2", "Evento de inundación de Montería: Sentinel-1 vs Sentinel-2"), tool: 'Google Earth Engine App · Sentinel-1/2', embed: "https://johanibarra100.users.earthengine.app/view/monteria-flood",
        authors: b("Ibarra Cuellar, J. A.", "Ibarra Cuellar, J. A."), ctx: b("Coursework, Big Earth Data Concepts, University of Salzburg.", "Trabajo del curso Big Earth Data Concepts, Universidad de Salzburgo."),
        text: b("Google Earth Engine app comparing two Sentinel-1 (SAR) and two Sentinel-2 (optical) images from before and after the Montería flooding event, with swipe comparisons of S1 vs S2 and of before vs after.", "Aplicación de Google Earth Engine que compara dos imágenes de Sentinel-1 (radar) y dos de Sentinel-2 (óptica) de antes y después de la inundación de Montería, con comparaciones deslizables de S1 vs S2 y de antes vs después."), link: "https://johanibarra100.users.earthengine.app/view/monteria-flood" },
      { id: 'bogota-crime', when: b("Oct 2024", "Oct 2024"), authors: b("Ibarra Cuellar, J. A.", "Ibarra Cuellar, J. A."), ctx: b("Individual work, University of Toronto specialization in spatial analysis.", "Trabajo individual, especialización de la Universidad de Toronto."), reflect: b("An integration of different spatial-analysis tools for vector data. I learned to run efficient analyses from simple spatial information, such as a single point layer.", "Una integración de distintas herramientas de análisis espacial para datos vectoriales. Aprendí a hacer análisis eficientes a partir de información espacial sencilla, como una capa de puntos."), title: b("The Bogotá Crime Spatial Analysis", "Análisis espacial del crimen en Bogotá"), tool: 'ArcGIS StoryMaps', embed: 'https://geoapps.esri.co/portal/apps/storymaps/stories/1b6c032b85714619aa25b7297cd21a39',
        text: b("Is theft in Bogotá an isolated event, or does it follow spatial patterns?", "¿Es el hurto en Bogotá un hecho aislado o tiene patrones espaciales?"), link: 'https://geoapps.esri.co/portal/apps/storymaps/stories/1b6c032b85714619aa25b7297cd21a39' },
      { id: 'dia-mundial-agua', when: b("Feb–Mar 2024 (for World Water Day)", "Feb–Mar 2024 (para el Día del Agua)"), authors: b("Ibarra Cuellar, J. A., & GEOGEEKS", "Ibarra Cuellar, J. A. y GEOGEEKS"), ctx: b("GEOGEEKS seedbed, Esri Colombia.", "Semillero GEOGEEKS, Esri Colombia."), reflect: b("An exercise in exploring outreach tools for communicating through digital maps.", "Un ejercicio de exploración de herramientas de divulgación para comunicar con mapas digitales."), title: b("World Water Day: Water for Peace", "Día Mundial del Agua: agua para la paz"), tool: 'ArcGIS StoryMaps', embed: 'https://geoapps.esri.co/portal/apps/storymaps/stories/7fcf58365c0f41a48f23076db940c2c2',
        text: b("A story map for World Water Day on water as a path to peace.", "Un story map para el Día Mundial del Agua sobre el agua como camino hacia la paz."), link: 'https://geoapps.esri.co/portal/apps/storymaps/stories/7fcf58365c0f41a48f23076db940c2c2' },
      { id: 'cartografia-historico-digital', project: 'nara-fuentes', when: b("2024 (my work; the StoryMap may keep being updated)", "2024 (mi trabajo; el StoryMap puede seguir actualizándose)"), title: b("Historic/digital cartography of Colombia, Ecuador and Panama", "Cartografía histórico/digital de Colombia, Ecuador y Panamá"), tool: 'ArcGIS StoryMaps', embed: 'https://geoapps.esri.co/portal/apps/storymaps/stories/4771487372e843f0842f4c7e57098512',
        text: b("Past and present of a fascinating craft.", "Pasado y presente de un oficio fascinante."), link: 'https://geoapps.esri.co/portal/apps/storymaps/stories/4771487372e843f0842f4c7e57098512' },
    ],

    /* Detail panels opened from Profile > Path (items with `detail`) */
    details: {
      academy: {
        title: b('Esri Academy', 'Esri Academy'),
        intro: b('Certificates of the courses completed on Esri Academy and in instructor-led training, by category. Also certified as ArcGIS Pro Associate 2025 (earned in 2026).', 'Certificados de los cursos completados en Esri Academy y en formación presencial, por categoría. Además, certificado ArcGIS Pro Associate 2025 (obtenido en 2026).'),
        certs: [
          ["ArcGIS Pro Associate 2025", "x-arcgis-pro-associate-2025", "2026-05-26", "cert"],
          ["Introduction to ArcGIS Arcade", "introduction-to-arcgis-arcade", "2026-04-29", "web"],
          ["Support Services: Cloud Best Practices", "support-services-cloud-best-practices", "2026-03-23", "web"],
          ["Support Services: Understanding Web Traffic", "support-services-understanding-web-traffic", "2026-02-25", "web"],
          ["Support Services: ArcGIS Enterprise Logs", "support-services-arcgis-enterprise-logs", "2026-02-25", "web"],
          ["Support Services: Enterprise Geodatabase Troubleshooting", "support-services-enterprise-geodatabase-troubleshooting", "2026-02-09", "web"],
          ["Support Services: Understanding, Using, and Troubleshooting Built-In ArcGIS Enterprise Tools", "support-services-understanding-using-and-troubleshooting-built-in-arcgis-enterprise-tools", "2026-02-04", "web"],
          ["Technical Foundations: Applied Web Traffic Lab", "technical-foundations-applied-web-traffic-lab", "2026-01-27", "web"],
          ["Support Services: Enterprise Geodatabases", "support-services-enterprise-geodatabases", "2026-01-27", "web"],
          ["Support Services: ArcGIS Server Print Services", "support-services-arcgis-server-print-services", "2026-01-20", "web"],
          ["Support Services: Networking in ArcGIS Enterprise", "support-services-networking-in-arcgis-enterprise", "2026-01-19", "web"],
          ["Support Services: Deploying and Using ArcGIS Enterprise Services", "support-services-deploying-and-using-arcgis-enterprise-services", "2026-01-19", "web"],
          ["Release Lab: ArcGIS Enterprise 12.0", "release-lab-arcgis-enterprise-12-0", "2025-11-13", "web"],
          ["Support Services: The OSI Model and ArcGIS Enterprise", "support-services-the-osi-model-and-arcgis-enterprise", "2025-11-07", "web"],
          ["Support Services: Network Communication and ArcGIS Enterprise", "support-services-network-communication-and-arcgis-enterprise", "2025-11-07", "web"],
          ["Support Services: Introduction to ArcGIS Monitor Lab", "support-services-introduction-to-arcgis-monitor-lab", "2025-11-07", "web"],
          ["Support Services: Introduction to ArcGIS GeoEvent Server", "support-services-introduction-to-arcgis-geoevent-server", "2025-11-07", "web"],
          ["Support Services: ArcGIS Enterprise Disaster Recovery", "support-services-arcgis-enterprise-disaster-recovery", "2025-11-07", "web"],
          ["IT Essentials: Network Data and Communication", "it-essentials-network-data-and-communication", "2025-11-07", "web"],
          ["IT Essentials: Computer Networking", "it-essentials-computer-networking", "2025-11-07", "web"],
          ["IT Essentials: Computer Fundamentals", "it-essentials-computer-fundamentals", "2025-11-07", "web"],
          ["Creating Vector Tiles in ArcGIS Pro", "creating-vector-tiles-in-arcgis-pro", "2025-09-22", "web"],
          ["Understanding Spatial Relationships", "understanding-spatial-relationships", "2025-09-18", "web"],
          ["Getting Started with GIS", "getting-started-with-gis", "2025-07-29", "web"],
          ["Getting Started with Imagery and Remote Sensing", "getting-started-with-imagery-and-remote-sensing", "2025-07-24", "web"],
          ["Telling Stories with GIS Maps", "telling-stories-with-gis-maps", "2025-06-27", "web"],
          ["Monitoring an ArcGIS Online Organization", "monitoring-an-arcgis-online-organization", "2025-06-26", "web"],
          ["Release Lab: ArcGIS Online June 2025", "release-lab-arcgis-online-june-2025", "2025-06-25", "web"],
          ["Creating and Sharing GIS Content Using ArcGIS Online", "creating-and-sharing-gis-content-using-arcgis-online", "2025-06-25", "web"],
          ["Map Design Fundamentals", "map-design-fundamentals", "2025-06-24", "web"],
          ["Support Services: Guest Speaker Series", "support-services-guest-speaker-series", "2025-05-20", "web"],
          ["Performing Analysis Using ArcGIS API for Python", "performing-analysis-using-arcgis-api-for-python", "2025-05-20", "web"],
          ["Administering Content Using ArcGIS API for Python", "administering-content-using-arcgis-api-for-python", "2025-05-20", "web"],
          ["Support Services: Handling Difficult Situations", "support-services-handling-difficult-situations", "2025-04-28", "web"],
          ["Support Services: Python Syntax", "support-services-python-syntax", "2025-04-25", "web"],
          ["Support Services: Responsible Use of AI in Technical Support", "support-services-responsible-use-of-ai-in-technical-support", "2025-04-23", "web"],
          ["Using Arcade Expressions in ArcGIS Dashboards", "using-arcade-expressions-in-arcgis-dashboards", "2025-03-28", "web"],
          ["Support Services: Survey123 for ArcGIS", "support-services-survey123-for-arcgis", "2025-03-20", "web"],
          ["Support Services: Enterprise Authentication Methods", "support-services-enterprise-authentication-methods", "2025-03-19", "web"],
          ["Support Services: Managing Python Modules and Environments", "support-services-managing-python-modules-and-environments", "2025-02-21", "web"],
          ["Administering ArcGIS Online Members", "administering-arcgis-online-members", "2025-02-14", "web"],
          ["Administering ArcGIS Online Content", "administering-arcgis-online-content", "2025-02-14", "web"],
          ["Integrating Data in ArcGIS Pro", "integrating-data-in-arcgis-pro", "2025-02-13", "web"],
          ["ArcGIS Business Analyst Pro Basics", "arcgis-business-analyst-pro-basics", "2025-02-13", "web"],
          ["Configuring an ArcGIS Online Organization", "configuring-an-arcgis-online-organization", "2025-02-04", "web"],
          ["Accessing Data in a Portal Using ArcGIS API for Python", "accessing-data-in-a-portal-using-arcgis-api-for-python", "2025-02-04", "web"],
          ["Introduction to ArcGIS API for Python", "introduction-to-arcgis-api-for-python", "2025-01-28", "web"],
          ["Support Services: Introduction to Esri Community", "support-services-introduction-to-esri-community", "2025-01-24", "web"],
          ["My Esri 101", "my-esri-101", "2025-01-24", "web"],
          ["Introduction to My Esri Administration", "introduction-to-my-esri-administration", "2025-01-24", "web"],
          ["Support Services: Maximizing Impact of Emails", "support-services-maximizing-impact-of-emails", "2025-01-23", "web"],
          ["Support Services: Writing Effective Emails", "support-services-writing-effective-emails", "2025-01-22", "web"],
          ["Support Services: The Role of Email in Technical Support", "support-services-the-role-of-email-in-technical-support", "2025-01-22", "web"],
          ["Support Services: Getting to Know Salesforce", "support-services-getting-to-know-salesforce", "2025-01-20", "web"],
          ["Support Services: Effective Case Management with Salesforce", "support-services-effective-case-management-with-salesforce", "2025-01-20", "web"],
          ["Support Services: Managing Chat Interactions", "support-services-managing-chat-interactions", "2024-12-23", "web"],
          ["Support Services: Salesforce Knowledge Basics", "support-services-salesforce-knowledge-basics", "2024-12-18", "web"],
          ["Performing License Administration in My Esri", "performing-license-administration-in-my-esri", "2024-12-18", "web"],
          ["Support Services: Distributed ArcGIS Enterprise Principles", "support-services-distributed-arcgis-enterprise-principles", "2024-12-13", "web"],
          ["Support Services: ArcGIS Enterprise Security and Administration", "support-services-arcgis-enterprise-security-and-administration", "2024-12-13", "web"],
          ["Support Services: ArcGIS Enterprise Deployment Principles", "support-services-arcgis-enterprise-deployment-principles", "2024-12-13", "web"],
          ["Technical Foundations: Configuring and Accessing Data Lab", "technical-foundations-configuring-and-accessing-data-lab", "2024-12-10", "web"],
          ["Technical Foundations: Configuring and Accessing Data", "technical-foundations-configuring-and-accessing-data", "2024-12-10", "web"],
          ["Technical Foundations: Computing at Scale Lab", "technical-foundations-computing-at-scale-lab", "2024-12-09", "web"],
          ["Technical Foundations: Computing at Scale", "technical-foundations-computing-at-scale", "2024-12-06", "web"],
          ["Technical Foundations: Computing Principles", "technical-foundations-computing-principles", "2024-12-06", "web"],
          ["Preparing Data for GIS Applications", "x-preparing-data-for-gis-applications", "2024-10-25", "inst"],
          ["Creating and Editing Data with ArcGIS Pro", "x-creating-and-editing-data-with-arcgis-pro", "2024-10-25", "inst"],
          ["ArcGIS Pro: Essential Workflows", "x-arcgis-pro-essential-workflows", "2024-10-25", "inst"],
          ["Managing Raster Data Using ArcGIS", "managing-raster-data-using-arcgis", "2024-10-21", "web"],
          ["Building Geoprocessing Models Using ArcGIS Pro", "building-geoprocessing-models-using-arcgis-pro", "2024-10-20", "web"],
          ["Sharing Maps and Layers with ArcGIS Pro", "sharing-maps-and-layers-with-arcgis-pro", "2024-10-13", "web"],
          ["Introduction to Proximity Analysis", "introduction-to-proximity-analysis", "2024-10-13", "web"],
          ["Introduction to Overlay Analysis", "introduction-to-overlay-analysis", "2024-10-13", "web"],
          ["Introduction to 3D Visualization", "introduction-to-3d-visualization", "2024-10-13", "web"],
          ["Creating a Map Series in ArcGIS Pro", "creating-a-map-series-in-arcgis-pro", "2024-10-13", "web"],
          ["Creating a Map Layout", "creating-a-map-layout", "2024-10-13", "web"],
          ["Querying Data Using ArcGIS Pro", "querying-data-using-arcgis-pro", "2024-10-12", "web"],
          ["Map Layer Basics", "map-layer-basics", "2024-10-12", "web"],
          ["Getting Started with the Geodatabase", "getting-started-with-the-geodatabase", "2024-10-12", "web"],
          ["Getting Started with Geoprocessing", "getting-started-with-geoprocessing", "2024-10-12", "web"],
          ["Getting Started with Data Management", "getting-started-with-data-management", "2024-10-12", "web"],
          ["Editing Basics in ArcGIS Pro", "editing-basics-in-arcgis-pro", "2024-10-12", "web"],
          ["ArcGIS Notebooks Basics", "arcgis-notebooks-basics", "2024-10-12", "web"],
          ["Introduction to Spatial Data", "introduction-to-spatial-data", "2024-10-11", "web"],
          ["Introduction to Coordinate Systems", "introduction-to-coordinate-systems", "2024-10-11", "web"],
          ["Introducción a SIG con ArcGIS", "x-introducci-n-a-sig-con-arcgis", "2024-10-11", "inst"],
          ["GIS Basics", "gis-basics", "2024-10-11", "web"],
          ["ArcGIS: Exploring the Possibilities", "x-arcgis-exploring-the-possibilities", "2024-10-11", "inst"],
          ["ArcGIS Pro Basics", "arcgis-pro-basics", "2024-10-11", "web"],
          ["ArcGIS Online Basics", "arcgis-online-basics", "2024-10-11", "web"],
          ["Configurando Utility Networks en ArcGIS", "x-configurando-utility-networks-en-arcgis", "2024-08-12", "inst"],
          ["Construcción de Aplicaciones Web con ArcGIS Experience Builder", "x-construcci-n-de-aplicaciones-web-con-arcgis-experience-builder", "2024-06-25", "inst"],
          ["Implementación y manejo de Geodatabases multiusuario", "x-implementaci-n-y-manejo-de-geodatabases-multiusuario", "2024-06-24", "inst"],
          ["Deploying and Maintaining a Multiuser Geodatabase", "x-deploying-and-maintaining-a-multiuser-geodatabase", "2024-06-24", "inst"],
          ["Mapeo y visualización datos en ArcGIS", "x-mapeo-y-visualizaci-n-datos-en-arcgis", "2024-06-20", "inst"],
          ["Recopilación y manejo de datos de campo usando ArcGIS", "x-recopilaci-n-y-manejo-de-datos-de-campo-usando-arcgis", "2024-05-28", "inst"],
          ["ArcGIS Online: Flujos de Trabajo Esenciales", "x-arcgis-online-flujos-de-trabajo-esenciales", "2024-05-15", "inst"],
          ["Iniciando con ArcGIS Dashboard", "x-iniciando-con-arcgis-dashboard", "2024-03-07", "inst"],
          ["Geospatial Artificial Intelligence (GeoAI)", "x-geospatial-artificial-intelligence-geoai", "2024-03-05", "inst"]
        ],
        courses: [
        { t: "ArcGIS Pro", items: ["ArcGIS Business Analyst Pro Basics", "ArcGIS Pro Basics", "Building Geoprocessing Models Using ArcGIS Pro", "Creating Vector Tiles in ArcGIS Pro", "Creating a Map Layout", "Creating a Map Series in ArcGIS Pro", "Editing Basics in ArcGIS Pro", "GIS Basics", "Getting Started with Data Management", "Getting Started with GIS", "Getting Started with Geoprocessing", "Getting Started with Imagery and Remote Sensing", "Getting Started with the Geodatabase", "Integrating Data in ArcGIS Pro", "Introduction to 3D Visualization", "Introduction to Coordinate Systems", "Introduction to Overlay Analysis", "Introduction to Proximity Analysis", "Introduction to Spatial Data", "Managing Raster Data Using ArcGIS", "Map Design Fundamentals", "Map Layer Basics", "Querying Data Using ArcGIS Pro", "Sharing Maps and Layers with ArcGIS Pro", "Understanding Spatial Relationships"] },
        { t: "ArcGIS Online", items: ["Administering ArcGIS Online Content", "Administering ArcGIS Online Members", "ArcGIS Online Basics", "Configuring an ArcGIS Online Organization", "Creating and Sharing GIS Content Using ArcGIS Online", "Monitoring an ArcGIS Online Organization", "Release Lab: ArcGIS Online June 2025", "Telling Stories with GIS Maps"] },
        { t: "ArcGIS Enterprise", items: ["Release Lab: ArcGIS Enterprise 12.0", "ArcGIS Enterprise Deployment Principles", "ArcGIS Enterprise Disaster Recovery", "ArcGIS Enterprise Logs", "ArcGIS Enterprise Security and Administration", "ArcGIS Server Print Services", "Cloud Best Practices", "Deploying and Using ArcGIS Enterprise Services", "Distributed ArcGIS Enterprise Principles", "Enterprise Authentication Methods", "Enterprise Geodatabase Troubleshooting", "Enterprise Geodatabases", "Introduction to ArcGIS GeoEvent Server", "Introduction to ArcGIS Monitor Lab", "Network Communication and ArcGIS Enterprise", "Networking in ArcGIS Enterprise", "The OSI Model and ArcGIS Enterprise", "Understanding Web Traffic", "Understanding, Using, and Troubleshooting Built-In ArcGIS Enterprise Tools"] },
        { t: "Support Services", items: ["Effective Case Management with Salesforce", "Getting to Know Salesforce", "Guest Speaker Series", "Handling Difficult Situations", "Introduction to Esri Community", "Managing Chat Interactions", "Maximizing Impact of Emails", "Responsible Use of AI in Technical Support", "Salesforce Knowledge Basics", "Survey123 for ArcGIS", "The Role of Email in Technical Support", "Writing Effective Emails"] },
        { t: "Other Technical Courses", items: ["Accessing Data in a Portal Using ArcGIS API for Python", "Administering Content Using ArcGIS API for Python", "ArcGIS Notebooks Basics", "IT Essentials: Computer Fundamentals", "IT Essentials: Computer Networking", "IT Essentials: Network Data and Communication", "Introduction to ArcGIS API for Python", "Introduction to ArcGIS Arcade", "Introduction to My Esri Administration", "My Esri 101", "Performing Analysis Using ArcGIS API for Python", "Performing License Administration in My Esri", "Support Services: Managing Python Modules and Environments", "Support Services: Python Syntax", "Technical Foundations: Applied Web Traffic Lab", "Technical Foundations: Computing Principles", "Technical Foundations: Computing at Scale", "Technical Foundations: Computing at Scale Lab", "Technical Foundations: Configuring and Accessing Data", "Technical Foundations: Configuring and Accessing Data Lab", "Using Arcade Expressions in ArcGIS Dashboards"] },
        { t: b('Instructor-led courses & webinars', 'Cursos presenciales y webinars'), items: ["ArcGIS Online: Flujos de Trabajo Esenciales", "ArcGIS Pro: Essential Workflows", "ArcGIS: Exploring the Possibilities", "Configurando Utility Networks en ArcGIS", "Construcción de Aplicaciones Web con ArcGIS Experience Builder", "Creating and Editing Data with ArcGIS Pro", "Deploying and Maintaining a Multiuser Geodatabase", "Geospatial Artificial Intelligence (GeoAI)", "Implementación y manejo de Geodatabases multiusuario", "Iniciando con ArcGIS Dashboard", "Introducción a SIG con ArcGIS", "Mapeo y visualización datos en ArcGIS", "Preparing Data for GIS Applications", "Recopilación y manejo de datos de campo usando ArcGIS"] }
        ],
      },
      sinergia: {
        title: b('SINERGIA student chapter', 'Capítulo estudiantil SINERGIA'),
        intro: b('President of the SINERGIA student chapter (EAGE · ACGGP · SEG) at Universidad de los Andes in 2023–2024: led interdisciplinary student initiatives, organized academic events and promoted professional development in geosciences.', 'Presidente del capítulo estudiantil SINERGIA (EAGE · ACGGP · SEG) de la Universidad de los Andes en 2023–2024: lideré iniciativas estudiantiles interdisciplinarias, organicé eventos académicos y promoví el desarrollo profesional en geociencias.'),
        timeline: [
          { when: b('22 Feb 2023', '22 Feb 2023'), title: b('Energy industry: present, future and how to design your professional career', 'Industria energética: presente, futuro y cómo diseñas tu carrera profesional'), text: b('Conference', 'Conferencia') },
          { when: b('10 Mar 2023', '10 Mar 2023'), title: b('Women in Geosciences', 'Mujeres en Geociencias'), text: b('Conference', 'Conferencia') },
          { when: b('11 Mar 2023', '11 Mar 2023'), title: b('Visit to the Universidad de los Andes observatory', 'Salida al observatorio de Uniandes'), text: b('Field trip', 'Salida') },
          { when: b('31 Mar 2023', '31 Mar 2023'), title: b('Geoconservation and geological heritage', 'Geoconservación y patrimonio geológico'), text: b('Conference', 'Conferencia') },
          { when: b('19 Apr 2023', '19 Abr 2023'), title: b('What comes after university?', '¿Qué sigue después de la U?'), text: b('Event', 'Evento') },
          { when: b('20 Apr 2023', '20 Abr 2023'), title: b('Dialogue on the importance of geosciences in every territory', 'Diálogo sobre la importancia de las geociencias en todos los territorios'), text: b('Discussion panel', 'Conversatorio') },
          { when: b('4–5 May 2023', '4–5 May 2023'), title: b('First Energy and Energy Transition Congress', 'Primer congreso de Energía y Transición Energética'), text: b('Congress', 'Congreso') },
          { when: b('12 May 2023', '12 May 2023'), title: b('Geolimpiadas Uniandinas', 'Geolimpiadas Uniandinas'), text: b('Competition', 'Competencia') },
          { when: b('18 May 2023', '18 May 2023'), title: b('Cinema and space geology', 'Cine y Geología Espacial'), text: b('Film session', 'Cine') },
          { when: b('21 Aug 2023', '21 Ago 2023'), title: b('Road to Santa Marta: field trip on the way to the Colombian Geology Congress', 'Road to Santa Marta: salida de campo rumbo al Congreso Colombiano de Geología'), text: b('Field trip', 'Salida de campo') },
          { when: b('7 Sep 2023', '7 Sep 2023'), title: b('Agrogeophysics: diversifying the applications of geophysics', 'Agrogeofísica: diversificando las aplicaciones de la geofísica'), text: b('Conference', 'Conferencia') },
          { when: b('15 Sep 2023', '15 Sep 2023'), title: b('How to communicate geosciences to children?', '¿Cómo divulgar las geociencias a los niños?'), text: b('Discussion panel', 'Conversatorio') },
          { when: b('27 Sep 2023', '27 Sep 2023'), title: b('History of an oceanic plateau in the Western Cordillera', 'Historia de un plateau oceánico en la cordillera occidental'), text: b('Conference', 'Conferencia') },
          { when: b('30 Oct 2023', '30 Oct 2023'), title: b('Artificial intelligence for the energy sector: challenges and opportunities', 'Inteligencia artificial para el sector energético: retos y oportunidades'), text: b('Conference', 'Conferencia') },
          { when: b('25 Nov 2023', '25 Nov 2023'), title: b('DÍA SINERGIA: the first geosciences congress run by students', 'DÍA SINERGIA: primer congreso de geociencias realizado por estudiantes'), text: b('Congress', 'Congreso') },
          { when: b('24 Feb 2024', '24 Feb 2024'), title: b('The geology of “Journey to the Center of the Earth” (Jules Verne)', 'Geología de “Viaje al centro de la Tierra” (Julio Verne)'), text: b('Talk and film', 'Charla y cine') }
        ],
        gallery: []   // e.g. { src: 'assets/sinergia/evento-1.jpg', caption: b('…', '…') }
      },
      cde: {
        title: b('Copernicus Master in Digital Earth', 'Copernicus Master in Digital Earth'),
        intro: b('A two-year, full-time Erasmus Mundus Joint Master (4 semesters, 120 ECTS, double degree) in Earth observation and geoinformatics. It prepares people to translate Copernicus satellite services and geospatial data into management decisions, within a broader Digital Earth vision, through shared foundations in year one, a specialization in year two and a joint Master’s thesis.',
                 'Un máster conjunto Erasmus Mundus de dos años y dedicación completa (4 semestres, 120 ECTS, doble titulación) en observación de la Tierra y geoinformática. Prepara para traducir los servicios satelitales de Copernicus y los datos geoespaciales en decisiones de gestión, dentro de una visión más amplia de Tierra Digital, con bases comunes en el primer año, una especialización en el segundo y una tesis de máster conjunta.'),
        stages: [
          { logo: 'salzburg', when: b('2026 · Year 1', '2026 · Año 1'), title: b('University of Salzburg (Austria)', 'Universidad de Salzburgo (Austria)'), text: b('Foundations in Earth observation and geoinformatics, shared by the whole cohort.', 'Bases en observación de la Tierra y geoinformática, comunes a toda la cohorte.') },
          { logo: 'ubs', when: b('2027 · Year 2', '2027 · Año 2'), title: b('Université Bretagne Sud (France)', 'Université Bretagne Sud (Francia)'), text: b('GeoData Science specialization with an AI focus, leading to the joint Master’s thesis.', 'Especialización en GeoData Science con enfoque en IA, que conduce a la tesis de máster conjunta.') }
        ],
        milesLabel: b('What it is about', 'De qué trata'),
        milestones: [
          { title: b('Earth observation and Copernicus', 'Observación de la Tierra y Copernicus'), text: b('Satellite data and the European Copernicus services as the basis for monitoring the planet.', 'Datos satelitales y servicios europeos Copernicus como base para monitorear el planeta.') },
          { title: b('Geoinformatics', 'Geoinformática'), text: b('Spatial analysis, GIS and geospatial data management applied to real problems.', 'Análisis espacial, SIG y gestión de datos geoespaciales aplicados a problemas reales.') },
          { title: b('GeoData Science (my track)', 'GeoData Science (mi especialización)'), text: b('Machine learning and AI applied to geospatial data to extract knowledge from Earth observation at scale.', 'Machine learning e IA aplicados a datos geoespaciales para extraer conocimiento de la observación de la Tierra a gran escala.') },
          { title: b('From data to decisions', 'De los datos a las decisiones'), text: b('Interpreting results in a decision-support context, not only producing maps and models.', 'Interpretar resultados en un contexto de apoyo a la decisión, no solo producir mapas y modelos.') },
          { title: b('International and interdisciplinary', 'Internacional e interdisciplinario'), text: b('A cohort from many countries and backgrounds, with mobility between partner universities. The alternative second-year track is GeoVisualisation at Palacký University Olomouc.', 'Una cohorte de muchos países y perfiles, con movilidad entre universidades socias. La otra especialización del segundo año es GeoVisualisation en la Palacký University Olomouc.') }
        ]
      },
      studentrep: {
        title: b('Student representative', 'Representante estudiantil'),
        intro: b('Represented Geosciences students at Universidad de los Andes in 2023 in academic and administrative decision-making, fostering participation and transparency.', 'Representé a los estudiantes de Geociencias de la Universidad de los Andes en 2023 en la toma de decisiones académicas y administrativas, fomentando la participación y la transparencia.'),
        milestones: [
          { title: b('Internal Council of Geosciences', 'Consejo Interno de Geociencias'), text: b('The Internal Council of Geosciences was restructured to support the representation’s tasks. It is recommended to open this space to discuss topics that matter to the department’s students, such as the curriculum and field trips.', 'Se reestructuró el Consejo Interno de Geociencias para apoyar las tareas de la representación. Se recomienda abrir este espacio para discutir temas de interés de los estudiantes del departamento (pensum, salidas de campo, etc.).') },
          { title: b('Social media campaign', 'Campaña en redes'), text: b('A social media campaign diversified the content so that as many students as possible could reach what the representation shared.', 'Una campaña de redes enfocada en diversificar el contenido para que la mayor cantidad de estudiantes accedieran a lo que compartía la representación.') },
          { title: b('GEO+ initiative', 'Iniciativa GEO+'), text: b('Through the GEO+ initiative, a channel and a tool were centralized so that student initiatives could publicize their activities. The link with the Dean’s Office made events such as the Geolimpiadas and Día SINERGIA possible.', 'Con la iniciativa GEO+ se centralizó un canal y una herramienta para que las iniciativas divulgaran sus actividades. El vínculo con Decanatura permitió eventos como las Geolimpiadas o el Día SINERGIA.') },
          { title: b('Support for student participation', 'Apoyos para la participación'), text: b('Support was extended so that students could take part in events such as the Colombian Geology Congress.', 'Se extendieron ayudas para la participación de estudiantes en eventos como el Congreso Colombiano de Geología.') },
          { title: b('Industry partnerships', 'Vínculos con la industria'), text: b('Many companies were approached to get closer to the University. A link with Paz del Río was achieved, and field trips with them have already taken place.', 'Se buscó el contacto con muchas empresas para que se acercaran a la Universidad. Se lograron vínculos con Paz del Río, con quienes ya se realizaron salidas de campo.') },
          { title: b('Geoparche and information channels', 'Geoparche y canales de información'), text: b('Coordination and logistics of activities such as the “Geoparche”, an informal space for students to meet professors and peers from other semesters. Also publicized the seminars organized by the department, talks on internship opportunities, and exchanges with Uniandes Internationalization.', 'Coordinación y logística de actividades como el “Geoparche”, donde los estudiantes tienen un acercamiento más informal con los profesores y conocen a estudiantes de otros semestres. También se divulgaron los seminarios organizados por la dirección del departamento, charlas sobre oportunidades de pasantías e intercambios con Internacionalización Uniandes.') },
          { title: b('GPS batteries for field trips', 'Pilas para los GPS de campo'), text: b('The department was convinced to invest in batteries for the GPS units used on field trips.', 'Se logró que el departamento invirtiera en las pilas para los GPS de las salidas de campo.') }
        ],
        timeline: [
          { when: b('13 Mar 2023', '13 Mar 2023'), title: b('Geoparche', 'Geoparche'), text: b('Informal meeting', 'Encuentro informal') },
          { when: b('15 Mar 2023', '15 Mar 2023'), title: b('What opportunities does Ecopetrol have for us?', '¿Qué oportunidades tiene Ecopetrol para nosotros?'), text: b('Career forum', 'Foro laboral') },
          { when: b('27 Mar 2023', '27 Mar 2023'), title: b('Internship opportunities at the University of Oklahoma', 'Oportunidades para pasantías en la Universidad de Oklahoma'), text: b('Talk', 'Charla') },
          { when: b('19 Apr 2023', '19 Abr 2023'), title: b('What comes after university?', '¿Qué sigue después de la U?'), text: b('Talk (with SINERGIA)', 'Charla (con SINERGIA)') },
          { when: b('21 Apr 2023', '21 Abr 2023'), title: b('Geoparche', 'Geoparche'), text: b('Informal meeting', 'Encuentro informal') }
        ],
        gallery: []
      }
    },

    honours: [
      { when: b('2023 – 2024', '2023 – 2024'), title: b('Mentee, EAGE Mentoring Programme', 'Mentee, Programa de Mentoría EAGE'), org: 'EAGE', text: b('Completed in January 2025, earning 8 CPD points toward the European Geologist title.', 'Completado en enero de 2025, con 8 puntos CPD para el título de European Geologist.') },
      { when: b('2023', '2023'), title: b('Finalist, Sustainable Development in Energy Competition', 'Finalista, Sustainable Development in Energy Competition'), org: 'AAPG', text: b('Project “Sunlight’s Golden: Unveiling Providencia’s Sustainable Energy Future through Yellow Hydrogen with Machine Learning”.', 'Proyecto “Sunlight’s Golden: Unveiling Providencia’s Sustainable Energy Future through Yellow Hydrogen with Machine Learning”.') },
      { when: b('2019', '2019'), title: b('Top 100 high school graduates', 'Top 100 bachilleres'), org: b('Mayor’s Office of Bogotá · District Education Secretariat', 'Alcaldía de Bogotá · Secretaría de Educación del Distrito'), text: b('', '') }
    ],

    /* From the Occupational Profile assignment */
    target: {
      title: b('Geospatial Data Scientist (GeoAI)', 'Geospatial Data Scientist (GeoAI)'),
      steps: [
        { label: b('Geosciences (BSc)', 'Geociencias (BSc)'), meta: b('ESCO 2124.2 Geophysicist · UNESCO 0532 Earth sciences', 'ESCO 2124.2 Geofísico · UNESCO 0532 Ciencias de la Tierra') },
        { label: b('GIS work', 'Trabajo en SIG'), meta: b('ESCO 2165.3 GIS specialist · UNESCO 0532 (GIS)', 'ESCO 2165.3 Especialista en SIG · UNESCO 0532 (SIG)') },
        { label: b('GeoAI / Data science', 'GeoAI / Ciencia de datos'), meta: b('ESCO 2511.4 Data scientist · UNESCO 0532 / 0619 ICT (AI)', 'ESCO 2511.4 Científico de datos · UNESCO 0532 / 0619 TIC (IA)') }
      ],
      keywords: ['GIS', 'AI4EO', 'Data Science', 'Earth Observation', 'Remote Sensing', 'Database Management', 'Machine Learning', 'Geovisualization', 'Automation', 'Geosciences']
    },


    sig: {
      title: b('GIS course maps', 'Mapas del curso de SIG'),
      intro: b('Nine exercises from the Geographic Information Systems (SIG) course, Department of Geosciences, Universidad de los Andes (2023, instructor José Mario Mayorga Henao). Mostly urban analysis of Bogotá with ArcGIS Pro.',
               'Nueve ejercicios del curso de Sistemas de Información Geográfica (SIG), Departamento de Geociencias, Universidad de los Andes (2023, docente José Mario Mayorga Henao). Sobre todo análisis urbano de Bogotá con ArcGIS Pro.'),
      sets: [
      { id: 'ex1', authors: b("Ibarra Cuellar, J. A.", "Ibarra Cuellar, J. A."), ctx: b("Individual coursework, GIS course (Sistemas de Información Geográfica), Universidad de los Andes.", "Trabajo individual del curso de SIG (Sistemas de Información Geográfica), Universidad de los Andes."), reflect: b("The analysis suggests Bogotá could be stuck in a traditional, centralized urban model: jobs and services concentrated in the historic centre while the periphery keeps expanding. Metro planning should be aligned with a more sustainable and equitable city.", "El análisis sugiere que Bogotá podría estar atrapada en un modelo urbano tradicional y centralizado: empleo y servicios concentrados en el centro histórico mientras la periferia sigue expandiéndose. La planificación del metro debería alinearse con una ciudad más sostenible y equitativa."), when: b("14 Sep 2023", "14 Sep 2023"), title: b("Population density in Bogotá", "Densidad poblacional de Bogotá"), text: b("Population density by block, spatial clustering (Moran’s I) and employment density, related to the TransMilenio trunk lines and the first metro line project.", "Densidad poblacional por manzanas, agrupamiento espacial (I de Moran) y densidad de empleo, relacionadas con las troncales de TransMilenio y el proyecto de la primera línea del metro."), maps: [
        { src: 'assets/sig/e1-01.jpg', w: 1036, h: 1600, cap: b("Population density by block in Bogotá", "Densidad poblacional por manzanas en Bogotá") },
        { src: 'assets/sig/e1-02.jpg', w: 1036, h: 1600, cap: b("Population-density hot spots (Moran analysis) with TransMilenio trunk lines", "Puntos calientes de densidad poblacional (análisis de Moran) con las troncales de TransMilenio") },
        { src: 'assets/sig/e1-03.jpg', w: 1034, h: 1600, cap: b("Population density relative to surrounding points", "Densidad poblacional respecto a los puntos circundantes") },
        { src: 'assets/sig/e1-04.jpg', w: 1035, h: 1600, cap: b("Employment density in Bogotá", "Densidad de empleo en Bogotá") },
        { src: 'assets/sig/e1-05.jpg', w: 999, h: 1543, cap: b("Employment density, population hot spots and the first metro line", "Densidad de empleo, puntos calientes de población y primera línea del metro") }
      ] },
      { id: 'ex2', authors: b("Ibarra Cuellar, J. A.", "Ibarra Cuellar, J. A."), ctx: b("Individual coursework, GIS course (Sistemas de Información Geográfica), Universidad de los Andes.", "Trabajo individual del curso de SIG (Sistemas de Información Geográfica), Universidad de los Andes."), reflect: b("Employment density and land value tend to rise together, which links economic development to land valuation. The zones where they do not correlate raise interesting questions about what else drives the land market.", "La densidad de empleo y el valor del suelo tienden a aumentar juntos, lo que vincula el desarrollo económico con la valoración del suelo. Las zonas donde no se correlacionan plantean preguntas interesantes sobre qué más mueve el mercado del suelo."), when: b("14 Sep 2023", "14 Sep 2023"), title: b("Land value and employment density", "Valor del suelo y densidad de empleo"), text: b("Hot-spot analysis of land value and jobs by Zonal Planning Unit (UPZ) to test whether employment concentrates where land is most valuable.", "Análisis de puntos calientes del valor del suelo y del empleo por Unidad de Planeamiento Zonal (UPZ) para probar si el empleo se concentra donde el suelo vale más."), maps: [
        { src: 'assets/sig/e2-01.jpg', w: 1036, h: 1600, cap: b("UPZ by land value in Bogotá", "UPZ por valor del suelo en Bogotá") },
        { src: 'assets/sig/e2-02.jpg', w: 1036, h: 1600, cap: b("Land-value hot spots in Bogotá", "Hot spots del valor del suelo en Bogotá") },
        { src: 'assets/sig/e2-03.jpg', w: 1036, h: 1600, cap: b("Jobs per UPZ", "Empleos por UPZ") },
        { src: 'assets/sig/e2-04.jpg', w: 1036, h: 1600, cap: b("Employment hot spots by UPZ in Bogotá", "Puntos calientes de empleo por UPZ en Bogotá") },
        { src: 'assets/sig/e2-05.jpg', w: 1036, h: 1600, cap: b("Standard deviation of the employment vs. land value relation", "Desviación estándar de la relación empleo vs. suelo") }
      ] },
      { id: 'ex3', authors: b("Ibarra Cuellar, J. A.", "Ibarra Cuellar, J. A."), ctx: b("Individual coursework, GIS course (Sistemas de Información Geográfica), Universidad de los Andes.", "Trabajo individual del curso de SIG (Sistemas de Información Geográfica), Universidad de los Andes."), reflect: b("The city centre concentrates most of the crime, and Avenida Caracas stands out as a critical corridor. Phone thefts follow the TransMilenio trunk lines, while bicycle thefts are spread across the city, so each needs its own approach.", "El centro concentra la mayor parte de los delitos y la Avenida Caracas destaca como corredor crítico. Los hurtos de celulares siguen las troncales de TransMilenio, mientras que los de bicicletas están dispersos por la ciudad, por lo que cada uno requiere un enfoque propio."), when: b("18 Sep 2023", "18 Sep 2023"), title: b("Critical zones in Bogotá", "Zonas críticas de Bogotá"), text: b("Density analysis of six types of crime, weighted and combined into a single standardized map of the city’s most critical areas.", "Análisis de densidad de seis tipos de delito, ponderados y combinados en un único mapa estandarizado de las zonas más críticas de la ciudad."), maps: [
        { src: 'assets/sig/e3-01.jpg', w: 1035, h: 1600, cap: b("Density of prostitution establishments per hectare", "Densidad de establecimientos de prostitución por hectárea") },
        { src: 'assets/sig/e3-02.jpg', w: 1036, h: 1600, cap: b("Density of makeshift camps (cambuches) per hectare", "Densidad de cambuches por hectárea") },
        { src: 'assets/sig/e3-03.jpg', w: 1036, h: 1600, cap: b("Density of mobile-phone thefts per hectare", "Densidad de hurtos de celulares por hectárea") },
        { src: 'assets/sig/e3-04.jpg', w: 1036, h: 1600, cap: b("Density of bicycle thefts per hectare", "Densidad de hurtos de bicicleta por hectárea") },
        { src: 'assets/sig/e3-05.jpg', w: 1035, h: 1600, cap: b("Density of personal injuries per hectare", "Densidad de lesiones personales por hectárea") },
        { src: 'assets/sig/e3-06.jpg', w: 1036, h: 1600, cap: b("Density of homicides per hectare", "Densidad de homicidios por hectárea") },
        { src: 'assets/sig/e3-07.jpg', w: 1035, h: 1600, cap: b("Phone-theft density with TransMilenio trunk lines", "Densidad de hurtos de celulares junto a las troncales de TransMilenio") },
        { src: 'assets/sig/e3-08.jpg', w: 1035, h: 1600, cap: b("Personal injuries and homicides density together", "Densidad de lesiones personales junto a la de homicidios") },
        { src: 'assets/sig/e3-09.jpg', w: 1035, h: 1600, cap: b("Weighted total of critical zones (6–30)", "Ponderado total de zonas críticas (6–30)") },
        { src: 'assets/sig/e3-10.jpg', w: 1036, h: 1600, cap: b("Critical zones of Bogotá", "Zonas críticas de Bogotá") },
        { src: 'assets/sig/e3-11.jpg', w: 1036, h: 1600, cap: b("Critical zones with TransMilenio trunk lines", "Zonas críticas junto a las troncales de TransMilenio") }
      ] },
      { id: 'ex4', authors: b("Ibarra Cuellar, J. A.", "Ibarra Cuellar, J. A."), ctx: b("Individual coursework, GIS course (Sistemas de Información Geográfica), Universidad de los Andes.", "Trabajo individual del curso de SIG (Sistemas de Información Geográfica), Universidad de los Andes."), reflect: b("Land value rose sharply in the central areas and spread northwards between 2012 and 2019, a sign of gentrification. Comparing it with social housing (VIS) through Moran clusters and a GWR model was a way to test whether affordable housing is being built where land is being revalued.", "El valor del suelo aumentó con fuerza en las zonas centrales y se extendió hacia el norte entre 2012 y 2019, señal de gentrificación. Compararlo con la VIS mediante clústeres de Moran y un modelo GWR fue una forma de probar si la vivienda asequible se construye donde el suelo se valoriza."), when: b("Oct 2023", "Oct 2023"), title: b("Social housing (VIS) and land value", "Vivienda de interés social (VIS) y valor del suelo"), text: b("How land value changed between 2012 and 2019 and how it relates to social-interest housing projects, using Moran clusters and a geographically weighted regression (GWR).", "Cómo cambió el valor del suelo entre 2012 y 2019 y su relación con los proyectos de vivienda de interés social, con clusters de Moran y una regresión geográficamente ponderada (GWR)."), maps: [
        { src: 'assets/sig/e4-01.jpg', w: 1036, h: 1600, cap: b("Land value in Bogotá, 2012", "Valor del suelo en Bogotá en 2012") },
        { src: 'assets/sig/e4-02.jpg', w: 1036, h: 1600, cap: b("Land value in Bogotá, 2019", "Valor del suelo en Bogotá en 2019") },
        { src: 'assets/sig/e4-03.jpg', w: 1036, h: 1600, cap: b("Change in land value between 2012 and 2019", "Cambio del valor del suelo entre 2012 y 2019") },
        { src: 'assets/sig/e4-04.jpg', w: 1036, h: 1600, cap: b("VIS projects by UPZ", "Proyectos de VIS por UPZ") },
        { src: 'assets/sig/e4-05.jpg', w: 1036, h: 1600, cap: b("Difference in land value change by UPZ", "Diferencia del cambio del valor del suelo por UPZ") },
        { src: 'assets/sig/e4-06.jpg', w: 1036, h: 1600, cap: b("Clusters of land value change", "Clusters de cambio de valor del suelo") },
        { src: 'assets/sig/e4-07.jpg', w: 1036, h: 1600, cap: b("Clusters of VIS projects in Bogotá", "Clusters de VIS en Bogotá") },
        { src: 'assets/sig/e4-08.jpg', w: 1036, h: 1600, cap: b("Prediction model for new VIS projects in Bogotá (GWR)", "Modelo de predicción de nuevos proyectos VIS en Bogotá (GWR)") }
      ] },
      { id: 'ex5', authors: b("Ibarra Cuellar, J. A.", "Ibarra Cuellar, J. A."), ctx: b("Individual coursework, GIS course (Sistemas de Información Geográfica), Universidad de los Andes.", "Trabajo individual del curso de SIG (Sistemas de Información Geográfica), Universidad de los Andes."), reflect: b("Georeferencing aerial images from 1939 to 2014 showed 1981 as a turning point in the urbanization of the CAN, and georeferencing the renewal plan made it possible to assess its viability against that history.", "Georreferenciar imágenes aéreas de 1939 a 2014 mostró 1981 como un punto de inflexión en la urbanización del CAN, y georreferenciar el plan de renovación permitió evaluar su viabilidad frente a esa historia."), when: b("10 Nov 2023", "10 Nov 2023"), tool: "ArcGIS Pro", title: b("Georeferencing the CAN in Bogotá", "Georreferenciación del CAN en Bogotá"), text: b("Historical aerial images (1939–2014) georeferenced in ArcGIS Pro to follow the evolution of the Centro Administrativo Nacional, plus the renewal master plan and the El Campín stadium.", "Imágenes aéreas históricas (1939–2014) georreferenciadas en ArcGIS Pro para seguir la evolución del Centro Administrativo Nacional, más el plan parcial de renovación y el estadio El Campín."), maps: [
        { src: 'assets/sig/e5-01.jpg', w: 1070, h: 551, cap: b("Georeferenced image of the CAN, 1939", "Imagen del CAN georreferenciada, 1939") },
        { src: 'assets/sig/e5-02.jpg', w: 1070, h: 551, cap: b("Georeferenced image of the CAN, 1948", "Imagen del CAN georreferenciada, 1948") },
        { src: 'assets/sig/e5-03.jpg', w: 1070, h: 551, cap: b("Georeferenced image of the CAN, 1969", "Imagen del CAN georreferenciada, 1969") },
        { src: 'assets/sig/e5-04.jpg', w: 1070, h: 551, cap: b("Georeferenced image of the CAN, 1981", "Imagen del CAN georreferenciada, 1981") },
        { src: 'assets/sig/e5-05.jpg', w: 1070, h: 551, cap: b("Georeferenced image of the CAN, 1991", "Imagen del CAN georreferenciada, 1991") },
        { src: 'assets/sig/e5-06.jpg', w: 1070, h: 551, cap: b("Georeferenced image of the CAN, 1998", "Imagen del CAN georreferenciada, 1998") },
        { src: 'assets/sig/e5-07.jpg', w: 1070, h: 551, cap: b("Georeferenced image of the CAN, 2004", "Imagen del CAN georreferenciada, 2004") },
        { src: 'assets/sig/e5-08.jpg', w: 1070, h: 551, cap: b("Georeferenced image of the CAN, 2014", "Imagen del CAN georreferenciada, 2014") },
        { src: 'assets/sig/e5-09.jpg', w: 1070, h: 551, cap: b("Georeferenced CAN renewal master plan", "Plan parcial de renovación del CAN georreferenciado") },
        { src: 'assets/sig/e5-10.jpg', w: 1073, h: 549, cap: b("Georeferenced image of El Campín", "Imagen de El Campín georreferenciada") },
        { src: 'assets/sig/e5-11.jpg', w: 1070, h: 551, cap: b("El Campín georeferenced image with transparency", "Imagen de El Campín georreferenciada con transparencia") }
      ] },
      { id: 'ex6', authors: b("Ibarra Cuellar, J. A.", "Ibarra Cuellar, J. A."), ctx: b("Individual coursework, GIS course (Sistemas de Información Geográfica), Universidad de los Andes.", "Trabajo individual del curso de SIG (Sistemas de Información Geográfica), Universidad de los Andes."), reflect: b("Cloud cover in one of the images added uncertainty to the supervised classification, a reminder that atmospheric conditions limit how precisely urban change can be read from satellite imagery.", "La nubosidad en una de las imágenes añadió incertidumbre a la clasificación supervisada, un recordatorio de que las condiciones atmosféricas limitan la precisión con que se lee el cambio urbano en imágenes satelitales."), when: b("2023", "2023"), tool: "Landsat 8/9 · USGS", title: b("Urban footprint of Tuluá", "Huella urbana de Tuluá"), text: b("Supervised classification of Landsat 8 and 9 images (2013 vs 2023) to detect changes in the urban footprint of Tuluá, Valle del Cauca.", "Clasificación supervisada de imágenes Landsat 8 y 9 (2013 vs 2023) para detectar cambios en la huella urbana de Tuluá, Valle del Cauca."), maps: [
        { src: 'assets/sig/e6-01.jpg', w: 1299, h: 840, cap: b("Raster of the Tuluá area", "Raster de la zona de Tuluá") },
        { src: 'assets/sig/e6-02.jpg', w: 1299, h: 840, cap: b("Close-up of the urban area of Tuluá", "Acercamiento al casco urbano de Tuluá") },
        { src: 'assets/sig/e6-03.jpg', w: 1299, h: 840, cap: b("Supervised classification, Tuluá 2013", "Clasificación supervisada, Tuluá 2013") },
        { src: 'assets/sig/e6-04.jpg', w: 1299, h: 840, cap: b("Supervised classification, Tuluá 2023", "Clasificación supervisada, Tuluá 2023") }
      ] },
      { id: 'ex7', authors: b("Ibarra Cuellar, J. A.", "Ibarra Cuellar, J. A."), ctx: b("Individual coursework, GIS course (Sistemas de Información Geográfica), Universidad de los Andes.", "Trabajo individual del curso de SIG (Sistemas de Información Geográfica), Universidad de los Andes."), reflect: b("Hospitals are lacking in Puente Aranda and in the north of the city, which leaves some people without direct access to public health. The analysis shows why equity should guide where facilities are located.", "Faltan hospitales en Puente Aranda y en el norte de la ciudad, lo que deja a algunas personas sin acceso directo a la salud pública. El análisis muestra por qué la equidad debería guiar dónde se ubican los servicios."), when: b("20 Nov 2023", "20 Nov 2023"), title: b("Accessibility analysis in Bogotá", "Análisis de accesibilidad en Bogotá"), text: b("Network-based accessibility to education, transport and health using the pedestrian network and population by block: which schools to prioritize and who each service reaches.", "Accesibilidad con redes a educación, transporte y salud usando la red peatonal y la población por manzanas: qué colegios priorizar y a quién llega cada servicio."), maps: [
        { src: 'assets/sig/e7-01.jpg', w: 1011, h: 1563, cap: b("Schools with a construction index below 1 where most people would benefit", "Colegios con un índice de construcción menor a 1 donde más personas se beneficiarían") },
        { src: 'assets/sig/e7-02.jpg', w: 1036, h: 1600, cap: b("Zoom on the selected schools, mostly in Bosa and Kennedy", "Zoom a la ubicación de los colegios, la mayoría en Bosa y Kennedy") },
        { src: 'assets/sig/e7-03.jpg', w: 1036, h: 1600, cap: b("Euclidean and non-Euclidean location of population groups served by TransMilenio stations", "Ubicación euclidiana y no euclidiana de grupos poblacionales donde las estaciones de TransMilenio son relevantes") },
        { src: 'assets/sig/e7-04.jpg', w: 1036, h: 1600, cap: b("Manhattan-distance location of population groups served by TransMilenio stations", "Ubicación Manhattan de grupos poblacionales donde las estaciones de TransMilenio son relevantes") },
        { src: 'assets/sig/e7-05.jpg', w: 1035, h: 1600, cap: b("Euclidean-distance location of population groups served by TransMilenio stations", "Ubicación euclidiana de grupos poblacionales donde las estaciones de TransMilenio son relevantes") },
        { src: 'assets/sig/e7-06.jpg', w: 1036, h: 1600, cap: b("Public-health catchment areas at 5, 10 and 15 minutes with population served", "Área de influencia de salud pública a 5, 10 y 15 minutos, con población atendida") }
      ] },
      { id: 'ex8', authors: b("Ibarra Cuellar, J. A.", "Ibarra Cuellar, J. A."), ctx: b("Individual coursework, GIS course (Sistemas de Información Geográfica), Universidad de los Andes.", "Trabajo individual del curso de SIG (Sistemas de Información Geográfica), Universidad de los Andes."), reflect: b("Accessibility is unequal between the centre and the periphery, and the gap is even clearer for cultural services than for health, which points to where supply should be improved.", "La accesibilidad es desigual entre el centro y la periferia, y la brecha es aún más clara en los servicios culturales que en salud, lo que señala dónde conviene mejorar la oferta."), when: b("20 Nov 2023", "20 Nov 2023"), title: b("Accessibility indices with origin–destination matrices", "Índices de accesibilidad con matrices origen-destino"), text: b("Accessibility of Bogotá’s neighbourhoods to health (15 min by road) and cultural services (30 min by public transport), weighting supply, people and travel time.", "Accesibilidad de los barrios de Bogotá a servicios de salud (15 min por vía) y culturales (30 min en transporte público), ponderando oferta, personas y tiempo de viaje."), maps: [
        { src: 'assets/sig/e8-01.jpg', w: 1033, h: 1600, cap: b("Accessibility index to culture for Bogotá’s neighbourhoods", "Índice de accesibilidad a cultura para los barrios de Bogotá") },
        { src: 'assets/sig/e8-02.jpg', w: 1036, h: 1600, cap: b("Accessibility index to health for Bogotá’s neighbourhoods", "Índice de accesibilidad a salud para los barrios de Bogotá") }
      ] },
      { id: 'ex9', authors: b("Ibarra Cuellar, J. A.", "Ibarra Cuellar, J. A."), ctx: b("Individual coursework, GIS course (Sistemas de Información Geográfica), Universidad de los Andes.", "Trabajo individual del curso de SIG (Sistemas de Información Geográfica), Universidad de los Andes."), reflect: b("Kernel density showed poverty concentrated in places like Buenaventura. Adding urban data did not work well because of how dense the data are in town centres, but the zoomed view shows Cali and Buenaventura as the most affected municipalities.", "La densidad kernel mostró la pobreza concentrada en lugares como Buenaventura. Añadir los datos urbanos no funcionó bien por la densidad de datos en los centros poblados, pero el acercamiento muestra a Cali y Buenaventura como los municipios más afectados."), when: b("11 Dec 2023", "11 Dic 2023"), tool: "ArcGIS Pro · Kernel Density", title: b("Multidimensional poverty analysis", "Análisis de pobreza multidimensional"), text: b("Kernel density of multidimensional poverty (DANE, 2018) in Valle del Cauca, first for rural areas and then adding urban data, to see where the poverty is concentrated.", "Densidad kernel de la pobreza multidimensional (DANE, 2018) en el Valle del Cauca, primero en zonas rurales y luego sumando datos urbanos, para ver dónde se concentra."), maps: [
        { src: 'assets/sig/e9-01.jpg', w: 1035, h: 1600, cap: b("Multidimensional Poverty Index by rural area in Valle del Cauca", "Índice de pobreza multidimensional por zona rural en el Valle del Cauca") },
        { src: 'assets/sig/e9-02.jpg', w: 1036, h: 1600, cap: b("Density points of multidimensional poverty in rural areas", "Puntos de densidad de la pobreza multidimensional en zonas rurales") },
        { src: 'assets/sig/e9-03.jpg', w: 1036, h: 1600, cap: b("Density points of multidimensional poverty in rural and urban areas", "Puntos de densidad de la pobreza multidimensional en zonas rurales y urbanas") },
        { src: 'assets/sig/e9-04.jpg', w: 1036, h: 1600, cap: b("Close-up of areas of interest of poverty density points, rural and urban", "Acercamiento a zonas de interés de los puntos de densidad de pobreza, rural y urbana") }
      ] },
      { id: 'rs1', authors: b("Ibarra Cuellar, J. A.", "Ibarra Cuellar, J. A."), ctx: b("Individual coursework, Advanced Remote Sensing, University of Salzburg (lecturer: Dirk Tiede).", "Trabajo individual del curso Advanced Remote Sensing, Universidad de Salzburgo (docente: Dirk Tiede)."), reflect: b("Both methods gave good results: multiresolution segmentation in eCognition separated parcels slightly better, while Mean Shift in ArcGIS Pro gave a cleaner lake, probably because it used only bands B8, B4 and B2. For further work I would choose eCognition for its flexibility.", "Ambos métodos dieron buenos resultados: la segmentación multirresolución de eCognition separó algo mejor las parcelas, mientras que Mean Shift en ArcGIS Pro dio un lago más limpio, probablemente porque usó solo las bandas B8, B4 y B2. Para trabajos futuros elegiría eCognition por su flexibilidad."), head: { title: b("Advanced Remote Sensing", "Teledetección avanzada"), intro: b("Two assignments from the Advanced Remote Sensing course, University of Salzburg (Geoinformatics Department, 2026): image segmentation and Sentinel-1 radar flood mapping.", "Dos trabajos del curso Advanced Remote Sensing, Universidad de Salzburgo (Departamento de Geoinformática, 2026): segmentación de imágenes y cartografía de inundaciones con radar Sentinel-1.") }, when: b("2026", "2026"), tool: "eCognition · ArcGIS Pro · Sentinel-2", title: b("Image segmentation: eCognition vs. ArcGIS Pro", "Segmentación de imágenes: eCognition vs. ArcGIS Pro"), text: b("Visual comparison of Multiresolution Segmentation (eCognition) and Segment Mean Shift (ArcGIS Pro) on a Sentinel-2 scene: parcels, urban areas and a lake.", "Comparación visual de Multiresolution Segmentation (eCognition) y Segment Mean Shift (ArcGIS Pro) sobre una escena Sentinel-2: parcelas, zonas urbanas y un lago."), maps: [
        { src: 'assets/sig/r1-01.jpg', w: 1181, h: 664, cap: b("Multiresolution Segmentation in eCognition over a Sentinel-2 colour-infrared composite, with three areas of interest", "Multiresolution Segmentation en eCognition sobre una composición infrarrojo color de Sentinel-2, con tres zonas de interés") },
        { src: 'assets/sig/r1-02.jpg', w: 1163, h: 704, cap: b("Segment Mean Shift in ArcGIS Pro over the same Sentinel-2 composite, with the same three areas of interest", "Segment Mean Shift en ArcGIS Pro sobre la misma composición Sentinel-2, con las mismas tres zonas de interés") }
      ] },
      { id: 'rs2', authors: b("Ibarra Cuellar, J. A.", "Ibarra Cuellar, J. A."), ctx: b("Individual coursework, Advanced Remote Sensing, University of Salzburg (lecturer: Zahra Dabiri).", "Trabajo individual del curso Advanced Remote Sensing, Universidad de Salzburgo (docente: Zahra Dabiri)."), reflect: b("The VV polarization made the flood easy to recognize, and the before/after ratio showed an area of influence much larger than the river channel. The flooding was spread along the whole channel rather than in one hotspot, and dense vegetation probably caused salt-and-pepper noise that remained after the median filter.", "La polarización VV hizo fácil reconocer la inundación, y la razón antes/después mostró un área de influencia mucho mayor que el cauce. La inundación se distribuyó a lo largo de todo el cauce y no en un solo foco, y la vegetación densa probablemente causó ruido sal y pimienta que persistió tras el filtro de mediana."), when: b("2026", "2026"), tool: "SNAP · ArcGIS Pro · Sentinel-1", title: b("Flood mapping with Sentinel-1 radar, Córdoba", "Mapeo de inundaciones con radar Sentinel-1, Córdoba"), text: b("Pre- and post-event Sentinel-1 GRD images (21 Jan and 2 Feb 2026) processed in SNAP and mapped in ArcGIS Pro: Sigma0 backscatter, before/after ratio and a water mask for the Sinú River floods.", "Imágenes Sentinel-1 GRD antes y después del evento (21 ene y 2 feb 2026) procesadas en SNAP y cartografiadas en ArcGIS Pro: retrodispersión Sigma0, razón antes/después y máscara de agua de las inundaciones del río Sinú."), maps: [
        { src: 'assets/sig/r2-01.jpg', w: 1299, h: 919, cap: b("Context map of the study area: the Sinú River in Córdoba, Colombia", "Mapa de contexto de la zona de estudio: río Sinú en Córdoba, Colombia") },
        { src: 'assets/sig/r2-02.jpg', w: 1367, h: 882, cap: b("Area of interest (green) over the full Sentinel-1 image", "Área de interés (verde) sobre la imagen completa de Sentinel-1") },
        { src: 'assets/sig/r2-03.jpg', w: 548, h: 775, cap: b("Sigma0 VH, 21/01/2026 (pre-event)", "Sigma0 VH, 21/01/2026 (antes del evento)") },
        { src: 'assets/sig/r2-04.jpg', w: 553, h: 782, cap: b("Sigma0 VH, 02/02/2026 (post-event)", "Sigma0 VH, 02/02/2026 (después del evento)") },
        { src: 'assets/sig/r2-05.jpg', w: 562, h: 795, cap: b("Sigma0 VV, 21/01/2026 (pre-event)", "Sigma0 VV, 21/01/2026 (antes del evento)") },
        { src: 'assets/sig/r2-06.jpg', w: 564, h: 799, cap: b("Sigma0 VV, 02/02/2026 (post-event)", "Sigma0 VV, 02/02/2026 (después del evento)") },
        { src: 'assets/sig/r2-07.jpg', w: 922, h: 1014, cap: b("Colour ramp of the VV ratio between pre- and post-event images", "Rampa de color de la razón VV entre las imágenes previa y posterior al evento") },
        { src: 'assets/sig/r2-08.jpg', w: 913, h: 1004, cap: b("Flooded areas on 02/02/2026 (ratio threshold 0.47)", "Áreas inundadas el 02/02/2026 (umbral de razón 0.47)") }
      ] }
      ]
    },
    reflection: {
      paras: [
        b('I came into geospatial work from the geosciences, and most of the questions I cared about turned out to be spatial. At Esri Colombia, supporting clients on ArcGIS taught me to diagnose problems and explain tools clearly; at HappyRobot, building voice and text automation workflows taught me to deliver data and logic reliably.',
          'Llegué a lo geoespacial desde las geociencias, y la mayoría de las preguntas que me interesaban resultaron ser espaciales. En Esri Colombia, apoyar a clientes en ArcGIS me enseñó a diagnosticar problemas y explicar herramientas con claridad; en HappyRobot, construir flujos de voz y texto me enseñó a entregar datos y lógica de forma fiable.'),
        b('Critically, my experience is stronger in applying and supporting platforms than in developing models from scratch. The Copernicus Master in Digital Earth is where I am closing that gap, combining Earth observation, machine learning and AI, and the projects on this site show that progression.',
          'De forma crítica, mi experiencia es más sólida aplicando y apoyando plataformas que desarrollando modelos desde cero. La Copernicus Master in Digital Earth es donde estoy cerrando esa brecha, combinando observación de la Tierra, aprendizaje automático e IA, y los proyectos de este sitio muestran esa progresión.')
      ],
      short: b('Complete the first year in Salzburg and add Earth-observation and GeoAI projects to this portfolio, each with its own reflection.', 'Completar el primer año en Salzburgo y añadir a este portafolio proyectos de observación de la Tierra y GeoAI, cada uno con su reflexión.'),
      long: b('Finish the second year at Université Bretagne Sud (GeoData Science, AI focus) and work as a Geospatial Data Scientist (GeoAI).', 'Terminar el segundo año en la Université Bretagne Sud (GeoData Science, enfoque en IA) y trabajar como Geospatial Data Scientist (GeoAI).')
    },

    funding: {
      text: b('Co-funded by the European Union. Erasmus Mundus Joint Master (EMJM) “Copernicus Master in Digital Earth”. Views and opinions expressed are those of the author only and do not necessarily reflect those of the European Union or the European Education and Culture Executive Agency (EACEA); neither can be held responsible for them.',
              'Cofinanciado por la Unión Europea. Erasmus Mundus Joint Master (EMJM) “Copernicus Master in Digital Earth”. Las opiniones expresadas son solo las del autor y no reflejan necesariamente las de la Unión Europea ni las de la Agencia Ejecutiva Europea de Educación y Cultura (EACEA); ninguna de ellas puede ser considerada responsable.'),
      url: 'https://www.master-cde.eu',
      partners: ['University of Salzburg (Department of Geoinformatics)', 'Université Bretagne Sud (Computer Science Department)', 'Palacký University Olomouc (Department of Geoinformatics)'],
      credits: b("Institution logos belong to their owners and are shown only to identify them. Maps, texts and graphics are my own work or co-authored as indicated in each entry, unless a source is given. Talk summaries are my own words; any third-party material is excerpted and cited.",
                 "Los logotipos de las instituciones pertenecen a sus titulares y se muestran solo para identificarlas. Los mapas, textos y gráficos son de mi autoría o de coautoría, según se indica en cada ficha, salvo que se cite una fuente. Los resúmenes de las charlas están en mis propias palabras; todo material de terceros se extracta y se cita.")
    },

    skills: {
      know: [
        { t: b('Geospatial', 'Geoespacial'), items: [b('GIS', 'SIG'), b('Cartography', 'Cartografía'), b('Surveying methods', 'Métodos de topografía'), b('Spatial planning', 'Ordenamiento territorial'), b('Data models', 'Modelos de datos')] },
        { t: b('Earth sciences', 'Ciencias de la Tierra'), items: [b('Geology', 'Geología'), b('Geological mapping', 'Mapeo geológico')] },
        { t: b('Data & AI', 'Datos e IA'), items: [b('Data science', 'Ciencia de datos'), b('Statistics', 'Estadística'), b('Image recognition', 'Reconocimiento de imágenes'), b('Information extraction', 'Extracción de información'), b('Computer simulation', 'Simulación computacional'), b('Scientific computing', 'Computación científica'), b('Query languages', 'Lenguajes de consulta')] },
        { t: b('Communication & research', 'Comunicación e investigación'), items: [b('Data visualization software', 'Software de visualización de datos'), b('Visual presentation techniques', 'Técnicas de presentación visual'), b('Multidisciplinary research', 'Investigación multidisciplinaria')] }
      ],
      tech: [
        { t: b('GIS & mapping', 'SIG y cartografía'), items: [b('Use GIS', 'Uso de SIG'), b('Compile GIS data', 'Compilación de datos SIG'), b('GIS reports', 'Informes SIG'), b('Digital & thematic mapping', 'Mapeo digital y temático'), b('GPS data collection', 'Recolección de datos con GPS')] },
        { t: b('Data', 'Datos'), items: [b('Use databases', 'Uso de bases de datos'), b('Design database schemas', 'Diseño de esquemas de bases de datos'), b('Data processing', 'Procesamiento de datos'), b('Manage research data', 'Gestión de datos de investigación'), b('Store digital data and systems', 'Almacenamiento de datos y sistemas digitales')] },
        { t: b('Analysis', 'Análisis'), items: [b('Statistical analysis', 'Análisis estadístico'), b('Mathematical calculations', 'Cálculos matemáticos'), b('Interpret geophysical data', 'Interpretación de datos geofísicos'), b('Data-driven decisions', 'Decisiones basadas en datos')] },
        { t: b('Communication', 'Comunicación'), items: [b('Visual data presentation', 'Presentación visual de datos'), b('Prepare visual data', 'Preparación de datos visuales'), b('Communicate with non-scientific audiences', 'Comunicación con públicos no científicos')] }
      ],
      trans: [
        { t: b('Thinking', 'Pensamiento'), items: [b('Analytical', 'Analítico'), b('Critical', 'Crítico'), b('Creative', 'Creativo'), b('Problem solving', 'Resolución de problemas'), b('Attention to detail', 'Atención al detalle'), b('Quality management', 'Gestión de calidad')] },
        { t: b('Attitude', 'Actitud'), items: [b('Initiative', 'Iniciativa'), b('Adaptability', 'Adaptabilidad'), b('Curiosity', 'Curiosidad'), b('Willingness to learn', 'Ganas de aprender'), b('Positive approach', 'Enfoque positivo')] },
        { t: b('Social', 'Social'), items: [b('Teamwork', 'Trabajo en equipo'), b('Networking', 'Networking'), b('Empathy', 'Empatía'), b('Intercultural competence', 'Competencia intercultural'), b('Advising others', 'Asesorar a otros')] },
        { t: b('Digital & language', 'Digital e idiomas'), items: [b('Basic programming', 'Programación básica'), b('Digital content', 'Contenido digital'), b('Spanish', 'Español'), b('English', 'Inglés')] }
      ]
    },

    toolkit: [
      { t: b('GIS & Remote Sensing', 'SIG y Percepción Remota'), main: true, items: [ { n: 'ArcGIS Pro', logo: 'https://www.arcgis.com/itemdata/92d347a7683b26a11dab76ccf9a5cac2/ab9bcb8eb2394b61a12d6dc6c4cc6590/ArcGIS_Pro.png' }, { n: 'ArcGIS Online', logo: 'https://www.aeroterra.com/content/dam/esrisites/en-us/arcgis/products/arcgis-online/assets/arcgis-online-product-logo-icon.png' }, { n: 'ArcGIS Enterprise', logo: 'https://www.esri.com/content/dam/esrisites/en-us/common/icons/product-logos/ArcGIS-Enterprise.png' }, { n: 'ArcGIS Dashboards', logo: 'https://www.esri.com/content/dam/esrisites/en-us/common/icons/product-logos/arcgis-dashboards.png' }, { n: 'Experience Builder', logo: 'https://www.arcgis.com/itemdata/92d347a7683b26a11dab76ccf9a5cac2/19005ab44c2543a09d965a786be6094d/exb-logo.png' }, { n: 'Survey123', logo: 'https://survey123.arcgis.com/assets/img/arcgis-survey123-256-3675a60c.png' }, { n: 'Field Maps', logo: 'https://www.esri.com/content/dam/esrisites/en-us/common/icons/product-logos/arcgis-field-maps-220.png' }, { n: 'ArcGIS API for Python', logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIGMpT7d40R1902ZSikLT_z1Q9Rox7KSdSEZ6VpVEQhc6k1graPppx5iN-&s=10' }, { n: 'QGIS', logo: 'assets/toolkit/qgis.svg' }, { n: 'SNAP', logo: 'https://forum.step.esa.int/uploads/default/original/3X/e/0/e06161197d402dd0c4e6a975a5ec3675e7fbebd9.jpeg' }, { n: 'Google Earth Engine', logo: 'assets/toolkit/google-earth-engine.svg' }, { n: 'PostGIS', logo: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Logo_square_postgis.png' } ] },
      { t: b('Data & code', 'Datos y código'), items: [{ n: 'Python', logo: 'assets/toolkit/python.svg' }, { n: 'SQL', logo: 'https://upload.wikimedia.org/wikipedia/commons/8/87/Sql_data_base_with_logo.png' }, { n: 'Arcade', logo: 'https://us.v-cdn.net/6038851/uploads/groups/arcgis-arcade.jpg' }, { n: 'Linux', logo: 'assets/toolkit/linux.svg' }, { n: 'HTML · CSS · JS', logos: ['assets/toolkit/html5.svg', 'assets/toolkit/css.svg', 'assets/toolkit/javascript.svg'] }] },
      { t: b('Geophysics', 'Geofísica'), items: ['SEISAN', 'Seismic Unix', { n: 'Oasis Montaj', logo: 'https://help.seequent.com/Oasismontaj/2026.1/Content/Resources/Images/Branding/Oasis-montaj-RGB.png' }, 'Ftectonics', { n: 'tNavigator', logo: 'https://rfdyn.com/wp-content/uploads/2025/04/tNav-Brand-Logo.png' }] },
      { t: b('Other', 'Otras'), items: [{ n: 'Excel', logo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Microsoft_Office_Excel_%282019%E2%80%932025%29.svg/960px-Microsoft_Office_Excel_%282019%E2%80%932025%29.svg.png' }, { n: 'Salesforce', logo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Salesforce.com_logo.svg/3840px-Salesforce.com_logo.svg.png' }, { n: 'Adobe Creative Suite', logo: 'https://static.vecteezy.com/system/resources/thumbnails/046/861/637/small/adobe-creative-cloud-logo-free-png.png' }] }
    ],

  tags: {
    rs:   { en: 'Remote Sensing', es: 'Percepción Remota' },
    seis: { en: 'Seismology', es: 'Sismología' },
    gis:  { en: 'GIS & Data', es: 'SIG y Datos' },
    out:  { en: 'Outreach', es: 'Divulgación' },
    dev:  { en: 'Under development', es: 'En desarrollo' }
  },

  projects: [
    {
      id: 'ginebra-hidrogeno', tag: 'rs', year: 'Nov 2024',
      authors: b("Ibarra Cuellar, J. A., Ramos Juliao, M. A., & Delgado Guerrero, M. J.", "Ibarra Cuellar, J. A., Ramos Juliao, M. A. y Delgado Guerrero, M. J."), ctx: b("Geosciences students, Universidad de los Andes; the work was carried out jointly.", "Estudiantes de Geociencias, Universidad de los Andes; el trabajo se realizó de forma conjunta."),
      reflect: b("White hydrogen is a new topic in the energy transition, and this was an interesting first approach to exploring it with remote sensing. The results can still be improved with better code or Deep Learning.", "El hidrógeno blanco es una novedad en la transición energética, y fue interesante hacer un primer acercamiento a su exploración con sensores remotos. Los resultados aún pueden mejorar con mejores códigos o Deep Learning."),
      title: { en: 'Remote Sensing using ArcGIS for White Hydrogen Reservoir Detection: Case Study of the Ginebra Ophiolitic Complex', es: 'Remote Sensing using ArcGIS for White Hydrogen Reservoir Detection: Case Study of the Ginebra Ophiolitic Complex' },
      venue: { en: 'UNAL Energetic Transition Week · EAGE GET 2024', es: 'Semana de la Transición Energética UNAL · EAGE GET 2024' },
      blurb: {
        en: 'Identifies areas with potential for hydrogen accumulation in the Ginebra Ophiolitic Complex by integrating ultramafic-rock processes (radiolysis, serpentinization, martitization) with remote sensing. DEM and hillshade maps defined structural boundaries and tectonic lineaments; field measurements confirming hydrogen in hornblende gabbro were combined with Sentinel-2 analysis (10 vegetation indices such as NDVI, GNDVI, SAVI, OSAVI and RDVI) to flag disturbed soils and degraded vegetation. Three priority areas were selected for future exploration.',
        es: 'Identifica zonas con potencial de acumulación de hidrógeno en el Complejo Ofiolítico de Ginebra integrando procesos de rocas ultramáficas (radiólisis, serpentinización, martitización) con percepción remota. Mapas DEM y de sombreado definieron límites estructurales y lineamientos tectónicos; las mediciones de campo que confirman hidrógeno en gabro hornbléndico se combinaron con análisis Sentinel-2 (10 índices de vegetación como NDVI, GNDVI, SAVI, OSAVI y RDVI) para señalar suelos alterados y vegetación degradada. Se seleccionaron tres áreas prioritarias para exploración futura.'
      },
      featured: true,
      embed: { url: 'https://geoapps.esri.co/portal/apps/storymaps/stories/a8d1235af2ce41c7a073a6324b96a4cf', title: 'White hydrogen story map' }
    },
    {
      id: 'soc-dona-juana', cover: 'assets/sig/soc-1.jpg', tag: 'rs', year: 'May 2024',
      authors: b("Ibarra Cuellar, J. A., Pardo, N., & González, C.", "Ibarra Cuellar, J. A., Pardo, N. y González, C."), ctx: b("Undergraduate thesis, Universidad de los Andes. Director: Natalia Pardo, PhD; co-director: Catalina González.", "Trabajo de grado, Universidad de los Andes. Directora: Natalia Pardo, PhD; codirectora: Catalina González."),
      reflect: b("I applied Random Forest not only to classify images but also to estimate a continuous variable, the amount of carbon in the soil, from several indices. Since starting the CDE I have learned tools and methods that would have improved these results.", "Implementé Random Forest no solo para clasificar imágenes, sino también para estimar una variable continua, la cantidad de carbono en el suelo, a partir de distintos índices. Desde que estoy en el CDE he aprendido herramientas y metodologías que habrían mejorado los resultados."),
      title: { en: 'Evaluation of the Use of Remote Sensing and Machine Learning in the Estimation of Soil Organic Carbon in the Doña Juana Volcanic Complex', es: 'Evaluation of the Use of Remote Sensing and Machine Learning in the Estimation of Soil Organic Carbon in the Doña Juana Volcanic Complex' },
      venue: { en: 'Geosciences undergraduate thesis · Universidad de los Andes', es: 'Tesis de pregrado en Geociencias · Universidad de los Andes' },
      blurb: {
        en: 'Establishes a baseline for the distribution of Soil Organic Carbon in the influence area of the Doña Juana Volcanic Complex (Nariño, Colombia) using machine learning on remote sensing imagery. Vegetation indices (NDVI, EVI, TVI, SAVI, SATVI) were integrated with a DEM as inputs for predictive modeling and spatial interpolation to reveal SOC spatial patterns across the volcanic landscape.',
        es: 'Establece una línea base de la distribución del carbono orgánico del suelo en el área de influencia del Complejo Volcánico Doña Juana (Nariño, Colombia) con machine learning sobre imágenes de percepción remota. Índices de vegetación (NDVI, EVI, TVI, SAVI, SATVI) se integraron con un DEM como variables de entrada para modelado predictivo e interpolación espacial.'
      },
      link: { url: 'https://repositorio.uniandes.edu.co/entities/publication/55386fa2-6e2c-45a9-a184-c25669739efc', label: { en: 'Read the thesis', es: 'Leer la tesis' } }
    },
    {
      id: 'espesor-cortical', tag: 'seis', year: 'Aug 2024',
      authors: b("Ibarra Cuellar, J. A., Jiménez-Vergara, J., Ballen, E., Guatibonza, C., Pérez, V., Pérez, A., Devia, Á., Gómez, J., Perlaza, H., & Poveda, E.", "Ibarra Cuellar, J. A., Jiménez-Vergara, J., Ballen, E., Guatibonza, C., Pérez, V., Pérez, A., Devia, Á., Gómez, J., Perlaza, H. y Poveda, E."), ctx: b("Poster by members of the SINERGIA SEISMOS seedbed, Universidad de los Andes.", "Póster de los miembros del semillero SINERGIA SEISMOS, Universidad de los Andes."),
      reflect: b("I learned the potential of teleseisms for mapping and understanding what does not outcrop at the surface, such as the Earth's crust. Exploring different 3D visualization tools gave me insights into how to communicate this kind of information.", "Aprendí sobre el potencial de los telesismos para el mapeo y la comprensión de aquello que no aflora a la superficie, como la corteza terrestre. Explorar distintas herramientas de visualización 3D me dio ideas sobre cómo divulgar este tipo de información."),
      title: { en: 'Estimation of Crustal Thickness and Anisotropy in the Colombian Andes using Receiver Function', es: 'Estimation of Crustal Thickness and Anisotropy in the Colombian Andes using Receiver Function' },
      venue: { en: 'SINERGIA SEISMOS · XVI Technical Week of Geology, Universidad de los Andes', es: 'SINERGIA SEISMOS · XVI Semana Técnica de Geología, Universidad de los Andes' },
      blurb: {
        en: 'Colombia sits where the Nazca, Caribbean and South American plates converge. Using teleseismic data from the Colombian Seismological Network (Servicio Geológico Colombiano), the receiver function technique updates crustal thickness values and estimates seismic anisotropy at stations across the country, adding data in previously unstudied areas.',
        es: 'Colombia se ubica en la convergencia de las placas Nazca, Caribe y Suramericana. Con datos telesísmicos de la Red Sismológica Nacional (Servicio Geológico Colombiano), la técnica de funciones del receptor actualiza los espesores corticales y estima la anisotropía sísmica en estaciones del país, aportando datos en zonas antes no estudiadas.'
      }
    },
    {
      id: 'estructura-cortical', tag: 'seis', year: 'Nov 2023',
      authors: b("Ibarra Cuellar, J. A., Sánchez, L. M., Pérez, L. V., Novoa, D. A., Gómez, J. E., Ballén, J. E., Jiménez, J. M., Jaimes, R. L., & Poveda, E.", "Ibarra Cuellar, J. A., Sánchez, L. M., Pérez, L. V., Novoa, D. A., Gómez, J. E., Ballén, J. E., Jiménez, J. M., Jaimes, R. L. y Poveda, E."), ctx: b("Poster by members of the SINERGIA SEISMOS seedbed, Universidad de los Andes.", "Póster de los miembros del semillero SINERGIA SEISMOS, Universidad de los Andes."),
      reflect: b("I learned about the great potential of using earthquake energy to map the Earth's crust.", "Aprendí sobre el gran potencial de mapear la corteza usando la energía de los sismos."),
      title: { en: 'Exploration of the Crustal Structure in Colombia: Application of Passive Seismic Techniques in the Colombian Territory', es: 'Exploration of the Crustal Structure in Colombia: Application of Passive Seismic Techniques in the Colombian Territory' },
      venue: { en: 'SINERGIA SEISMOS · XVI Technical Week of Geology, Universidad de los Andes', es: 'SINERGIA SEISMOS · XVI Semana Técnica de Geología, Universidad de los Andes' },
      blurb: {
        en: 'Autocorrelation and receiver functions both recover 1D crustal structure from a single station. Receiver functions have mapped the Moho in Colombia, but autocorrelation has barely been used here; this work runs autocorrelations across the national seismic network to compare both methods and refine crustal thickness.',
        es: 'La autocorrelación y las funciones del receptor recuperan la estructura cortical 1D con una sola estación. Las funciones del receptor ya han cartografiado el Moho en Colombia, pero la autocorrelación casi no se ha usado; este trabajo la aplica a toda la red sísmica nacional para comparar ambos métodos y refinar el espesor cortical.'
      }
    },
    {
      id: 'experience-builder-ai', tag: 'gis', year: 'Oct 2024',
      authors: b("Galindo Cano, C. Y., Ibarra Cuellar, J. A., & GEOGEEKS", "Galindo Cano, C. Y., Ibarra Cuellar, J. A. y GEOGEEKS"), ctx: b("Product of the Geographic Innovation Seedbed (GEOGEEKS), Esri Colombia; made for CUE Esri Colombia 2024.", "Producto del Semillero de Innovación Geográfica (GEOGEEKS), Esri Colombia; realizado para la CUE Esri Colombia 2024."),
      reflect: b("This was the first time I used generative AI for digital experiences on maps, and I saw great potential. With today’s more powerful models, much greater accessibility possibilities can now be explored.", "Fue la primera vez que usé IA generativa para experiencias digitales en mapas, y vi un gran potencial. Con los modelos más potentes de hoy se pueden explorar posibilidades de accesibilidad mucho mayores."),
      title: { en: 'ArcGIS Experience Builder for Developers: Creating AI Widgets', es: 'ArcGIS Experience Builder for Developers: Creating AI Widgets' },
      venue: { en: 'CUE Esri Colombia 2024', es: 'CUE Esri Colombia 2024' },
      embed: { url: 'https://geoapps.esri.co/GeminiAI/', title: 'AI widget' },
      blurb: {
        en: "An AI-powered widget was designed in ArcGIS Experience Builder to filter and manage layers using natural language, showing how geospatial applications can integrate artificial intelligence for richer interactivity.",
        es: "Se diseñó un widget con IA en ArcGIS Experience Builder para filtrar y gestionar capas mediante lenguaje natural, mostrando cómo las aplicaciones geoespaciales pueden integrar inteligencia artificial para una interactividad más rica."
      }
    },
    {
      id: 'delfos', tag: 'gis', year: '2024',
      authors: b("González Díaz, A., Rodríguez Pinzón, D., López, A., Rodríguez, D. F., Ramos, M., Rico, A., Padilla, C., Torres, H. D., Ibarra Cuellar, J. A., & GEOGEEKS", "González Díaz, A., Rodríguez Pinzón, D., López, A., Rodríguez, D. F., Ramos, M., Rico, A., Padilla, C., Torres, H. D., Ibarra Cuellar, J. A. y GEOGEEKS"), ctx: b("GEOGEEKS seedbed research team, Esri Colombia (lead: Andrés López; coordinator: Duvan Felipe Rodríguez), worked throughout 2024. Based on the report of the Centro de Paz y Seguridad, Universidad Externado de Colombia.", "Equipo de investigación del semillero GEOGEEKS, Esri Colombia (líder: Andrés López; coordinador: Duvan Felipe Rodríguez), durante todo 2024. Basado en el informe del Centro de Paz y Seguridad, Universidad Externado de Colombia."),
      reflect: b("Maps are not only about layers but also about statistics, and any kind of phenomenon can be shown on a map. That adds a further dimension to understanding the different causes of a phenomenon.", "Los mapas no son solo sobre las capas, también sobre las estadísticas, y todo tipo de fenómeno puede plasmarse en un mapa. Eso añade una dimensión adicional al entendimiento de las distintas causas de un fenómeno."),
      title: { en: 'Delfos – Data Analyst Center', es: 'Delfos – Centro de Análisis de Datos' },
      venue: { en: 'Data analysis center \u00b7 Spatial analysis', es: 'Centro de an\u00e1lisis de datos \u00b7 An\u00e1lisis espacial' },
      blurb: {
        en: "The work at the data analysis center focused on the spatial analysis of Colombian National Police data to understand the dynamics of the armed conflict in terms of homicides and other high-impact crimes.",
        es: "El trabajo en el centro de análisis de datos se centró en el análisis espacial de datos de la Policía Nacional de Colombia para comprender las dinámicas del conflicto armado en términos de homicidios y otros delitos de alto impacto."
      },
      link: { url: 'https://www.uexternado.edu.co/wp-content/uploads/2024/12/El-BOOM-de-la-delincuencia-organizada-y-de-los-grupos-armados-tras-de-las-economi%CC%81as-ili%CC%81citas-ha-mantenido-niveles-extremos-de-violencia-y-de-violacion-de-derechos-humanos-en-el-2024.-2.pdf', label: { en: 'View 2024 report', es: 'Ver informe 2024' } },
      embed: { url: 'https://uecinvestigacion.maps.arcgis.com/apps/dashboards/390bbab0018540ea9b5e485e3fc4c541', title: 'Delfos dashboard' }
    },
    {
      id: 'nara-fuentes', tag: 'gis', year: '2024',
      authors: b("Fuentes, N., Ibarra Cuellar, J. A., & GEOGEEKS", "Fuentes, N., Ibarra Cuellar, J. A. y GEOGEEKS"), ctx: b("I helped create the maps within the GEOGEEKS seedbed (Esri Colombia).", "Ayudé a crear los mapas dentro del semillero GEOGEEKS (Esri Colombia)."),
      reflect: b("I explored different tools for presenting and working with digital maps: not everything is about printed maps.", "Exploré distintas herramientas para presentar y trabajar con mapas digitales: no todo es sobre mapas impresos."),
      title: { en: 'Nara Fuentes – Historic Cartography', es: 'Nara Fuentes – Cartografía Histórica' },
      venue: { en: 'Digital cartography · ArcGIS', es: 'Cartografía digital · ArcGIS' },
      blurb: {
        en: "Transforming historical maps into digital cartography using only ArcGIS tools: preserving and georeferencing historic maps so they can feed new spatial analyses and interactive platforms. The project also included a workshop on digitalizing and georeferencing historic maps and integrating them into modern spatial databases. Some of the maps in the StoryMap were designed within this project, which is still under development by the Esri Colombia Geographic Innovation Seedbed (GEOGEEKS); any newer changes were made by other people.",
        es: "Transformación de mapas históricos en cartografía digital usando únicamente herramientas de ArcGIS: conservación y georreferenciación de mapas históricos para que alimenten nuevos análisis espaciales y plataformas interactivas. El proyecto incluyó además un taller sobre digitalización y georreferenciación de mapas históricos y su integración en bases de datos espaciales modernas. Algunos de los mapas del StoryMap se diseñaron en el marco de este proyecto, que sigue en desarrollo por parte del Semillero de Innovación Geográfica de Esri Colombia (GEOGEEKS); los cambios más recientes fueron hechos por otras personas."
      },
      embed: { url: 'https://geoapps.esri.co/portal/apps/storymaps/stories/4771487372e843f0842f4c7e57098512', title: 'Nara Fuentes – Historic Cartography' }
    },
    {
      id: 'comision-corografica', tag: 'gis', year: 'Apr–Aug 2024',
      authors: b("Gallini, S., GEOGEEKS, & Ibarra Cuellar, J. A.", "Gallini, S., GEOGEEKS y Ibarra Cuellar, J. A."), ctx: b("GEOGEEKS seedbed and Esri Colombia, with Prof. Stefania Gallini’s team. I helped create the maps from April to August 2024, the month before and during the exhibition.", "Semillero GEOGEEKS y Esri Colombia, con el equipo de la profesora Stefania Gallini. Ayudé a crear los mapas de abril a agosto de 2024, el mes previo y durante la exposición."),
      reflect: b("I explored different tools for presenting and working with digital maps: not everything is about printed maps.", "Exploré distintas herramientas para presentar y trabajar con mapas digitales: no todo es sobre mapas impresos."),
      title: { en: "Comisión Corográfica Routes – Interactive App", es: "Rutas de la Comisión Corográfica – Aplicativo interactivo" },
      venue: { en: "GEOGEEKS Geographic Innovation Seedbed · ArcGIS Experience Builder", es: "Semillero de Innovación Geográfica GEOGEEKS · ArcGIS Experience Builder" },
      blurb: {
        en: "An interactive application was designed within the Geographic Innovation Seedbed (GEOGEEKS) to explore the routes of the Chorographic Commission (1850–1859), based on the Agustín Codazzi documentary collection. It lets users see the origin and destination of each route and distinguish its relevant points. It was developed with Esri Colombia and Prof. Stefania Gallini’s team, and shown in the exhibition “CODAZZI, cartographies of a global archive” (Universidad Nacional de Colombia, 2024).",
        es: "Se diseñó una aplicación interactiva en el marco del Semillero de Innovación Geográfica (GEOGEEKS) para explorar las rutas de la Comisión Corográfica (1850–1859), a partir del acervo documental de Agustín Codazzi. Permite ver el origen y el destino de cada ruta y distinguir sus puntos relevantes. Se desarrolló con Esri Colombia y el equipo de la profesora Stefania Gallini, y se mostró en la exposición «CODAZZI, cartografías de un archivo global» (Universidad Nacional de Colombia, 2024)."
      },
      embed: { url: 'https://geoapps.esri.co/portal/apps/experiencebuilder/experience/?id=9b9edc3bf6524ec8a770cbd9fcbb2557', title: "Comisión Corográfica Routes – Interactive App" }
    },
    {
      id: 'rio-san-francisco', tag: 'out', year: '2023–Jun 2024',
      reflect: b("It was my first time making science-communication products for everyday people, and it was an interesting experience. And a thought that stays with me: is a soundscape a map? Maybe it is. It charts a place not with lines but with sound, and lets you walk a river you cannot see, still flowing beneath the city.", "Fue la primera vez que generé productos de divulgación para personas del común, y fue una experiencia interesante. Y me queda una pregunta: ¿un paisaje sonoro es un mapa? Quizás sí. Traza un lugar no con líneas sino con sonido, y te deja caminar un río que no ves, aún corriendo bajo la ciudad."),
      title: { en: 'San Francisco River – Spotify Science-Communication Project', es: 'Río San Francisco – Proyecto de divulgación en Spotify' },
      venue: { en: 'Minor in Scientific Narrative · Universidad de los Andes', es: 'Minor en Narrativa Científica · Universidad de los Andes' },
      authors: b("Ibarra Cuellar, J. A., De Beauvoir, C., & Source to Sink Seedbed", "Ibarra Cuellar, J. A., De Beauvoir, C. y Semillero Source to Sink"), ctx: b("Soundscape with Charlotte De Beauvoir. Shortcast edited by me, with the support of the Source to Sink seedbed, Universidad de los Andes.", "Paisaje sonoro junto a Charlotte De Beauvoir. Shortcast editado por mí, con el apoyo del semillero Source to Sink, Universidad de los Andes."),
      blurb: {
        en: "Final project of the Minor in Scientific Narrative, with two audio products. First, a soundscape that asks how a buried river sounds: it tells how the San Francisco River went from supplying colonial Bogotá to being channelled in 1915, draws on the Source to Sink seedbed’s social and geological characterization of its basin (landslides, large erratic blocks, deformed Thalassinoides traces, fractured sandstones) and uses field recordings of the high-Andean forest. Second, Shortcast #1, a short interview with a tourist guide of the river about its historical and environmental processes.",
        es: "Proyecto final del Minor en Narrativa Científica, con dos productos de audio. El primero es un paisaje sonoro que pregunta cómo se escucha un río enterrado: cuenta cómo el río San Francisco pasó de abastecer a la Bogotá colonial a ser canalizado en 1915, parte de la caracterización social y geológica de su cuenca hecha con el semillero Source to Sink (deslizamientos, bloques errantes de gran tamaño, trazas de Thalassinoides deformadas, areniscas fracturadas) y usa grabaciones de campo del bosque altoandino. El segundo es el Shortcast #1, una entrevista breve a una guía turística del río sobre sus procesos históricos y ambientales."
      },
      link: { url: 'https://open.spotify.com/show/3N7Cjv4DAF8ht6m9iAs9BT?si=4c85d22de96840c4&nd=1&dlsi=9274c22c29d74245', label: { en: 'Listen on Spotify', es: 'Escuchar en Spotify' } }
    },
    {
      id: 'balanze', tag: 'dev', year: '2026', dev: true,
      authors: b("Ibarra Cuellar, J. A.", "Ibarra Cuellar, J. A."), ctx: b("Developed with Claude Code (generative AI).", "Desarrollado con Claude Code (IA generativa)."),
      reflect: b("Generative AI has great potential for developing this kind of tool, yet the creativity of the prompts and the testing remain essential to produce a quality product.", "La IA generativa tiene un gran potencial en el desarrollo de este tipo de herramientas; aun así, la creatividad de los prompts y las pruebas siguen siendo esenciales para generar un producto de calidad."),
      title: { en: 'Balanze', es: 'Balanze' },
      venue: { en: '', es: '' },
      blurb: {
        en: "A productivity app focused on building healthy habits. Created as my first experiment in mobile development together with generative AI tools.",
        es: "Una app de productividad enfocada en el desarrollo de hábitos saludables. Creada como mi primer experimento en explorar el desarrollo móvil junto con herramientas de IA generativa."
      }
    }
  ],

  /* kind: poster | talk | workshop */
  talks: [
    {
      id: 'xix-congreso-geologia', project: 'rio-san-francisco',
      text: { en: "Participation in the XIX Colombian Geology Congress: the first pedagogical workshop “Art and Geodiversity” and a poster on the San Francisco River hidden beneath Bogotá, developed with the Source to Sink research group. Attendance at the ACGGP student leaders’ meeting and volunteering at the event, with the support of the Colombian Geological Society.", es: "Participación en el XIX Congreso Colombiano de Geología: primer taller pedagógico «Arte y Geodiversidad» y un póster sobre el río San Francisco oculto bajo Bogotá, desarrollado con el semillero Source to Sink. Asistencia al encuentro de líderes estudiantiles de la ACGGP y voluntariado en el evento, con el apoyo de la Sociedad Geológica Colombiana." },
      event: { en: 'XIX Congreso Colombiano de Geología', es: 'XIX Congreso Colombiano de Geología' },
      items: [
        { kind: 'poster', title: { en: 'The River Hidden Beneath Bogotá: Physical and Social Recognition of the San Francisco River Environment', es: 'El río oculto bajo Bogotá: reconocimiento físico y social del entorno del río San Francisco' } },
        { kind: 'workshop', title: { en: 'Art and Geodiversity', es: 'Arte y Geodiversidad' } }
      ],
      link: 'https://www.linkedin.com/posts/johan-alejandro-ibarra-cuellar-5105481a8_un-poco-de-mi-participaci%C3%B3n-en-el-xix-congreso-activity-7101659249117646848-dqkQ'
    },
    {
      id: 'planeta-esri-barranquilla', authors: b("Ibarra Cuellar, J. A., & GEOGEEKS", "Ibarra Cuellar, J. A. y GEOGEEKS"), ctx: b("Presentation at Planeta Esri Barranquilla, Universidad de la Costa (CUC).", "Presentación en Planeta Esri Barranquilla, Universidad de la Costa (CUC)."),
      text: { en: "Talk at Universidad de la Costa (CUC), with the GEOGEEKS Geographic Innovation Seedbed of Esri Colombia, on how ArcGIS can support climate-change work around carbon sequestration. It was an initial presentation of the Random Forest methodology for classification.", es: "Charla en la Universidad de la Costa (CUC), con el Semillero de Innovación Geográfica GEOGEEKS de Esri Colombia, sobre cómo ArcGIS puede apoyar el trabajo en cambio climático en torno al secuestro de carbono. Fue una presentación inicial de la metodología Random Forest para clasificación." },
      event: { en: 'Planeta Esri Barranquilla', es: 'Planeta Esri Barranquilla' },
      items: [
        { kind: 'talk', title: { en: 'ArcGIS for Climate Change: Enhancing Carbon Sequestration', es: 'ArcGIS para el cambio climático: potenciando la captura de carbono' } },
        { kind: 'workshop', title: { en: 'Introduction to ArcGIS Experience Builder', es: 'Introducción a ArcGIS Experience Builder' } }
      ],
      link: 'https://www.linkedin.com/posts/johan-alejandro-ibarra-cuellar-5105481a8_planetaesri-arcgis-cambioclimatico-activity-7184978977688555521-M1En'
    },
    {
      id: 'xvi-semana-tecnica', project: 'espesor-cortical',
      text: { en: 'Poster from the SEISMOS research group of the SINERGIA student chapter at Uniandes: estimating crustal thickness from teleseismic events using Python and GIS tools.', es: 'Póster del semillero SEISMOS del capítulo estudiantil SINERGIA de la Uniandes: estimación del espesor cortical a partir de telesismos con Python y herramientas SIG.' },
      event: { en: 'XVI Semana Técnica de Geología, Geociencias e Ingeniería Geológica', es: 'XVI Semana Técnica de Geología, Geociencias e Ingeniería Geológica' },
      items: [
        { kind: 'poster', title: { en: 'Estimation of Crustal Thickness and Anisotropy in the Colombian Andes using Receiver Function', es: 'Estimación de espesor cortical y anisotropía en los Andes colombianos mediante funciones del receptor' } }
      ],
      link: 'https://www.linkedin.com/posts/johan-alejandro-ibarra-cuellar-5105481a8_un-poco-de-mi-participaci%C3%B3n-en-la-xvi-semana-activity-7233830444079722497-VcXc'
    },
    {
      id: 'planeta-esri-bogota', project: 'espesor-cortical', authors: b("Ibarra Cuellar, J. A., & Sánchez, M. P.", "Ibarra Cuellar, J. A. y Sánchez, M. P."), ctx: b("Presentation given with María Paula Sánchez at Planeta Esri Bogotá.", "Presentación realizada junto a María Paula Sánchez en Planeta Esri Bogotá."),
      text: { en: "Talk, with GEOGEEKS, on the seismological analysis and teleseismic data used to build a 3D model of the crust along the Colombian Andes in ArcGIS.", es: "Charla, con GEOGEEKS, sobre el análisis sismológico y los datos telesísmicos usados para construir en ArcGIS un modelo 3D de la corteza a lo largo de los Andes colombianos." },
      event: { en: 'Planeta Esri Bogotá', es: 'Planeta Esri Bogotá' },
      items: [
        { kind: 'talk', title: { en: 'Mapping the Invisible: Crustal Thickness Estimation and 3D Mapping with ArcGIS', es: 'Mapeando lo invisible: estimación del espesor cortical y mapeo 3D con ArcGIS' } }
      ],
      link: 'https://www.linkedin.com/posts/johan-alejandro-ibarra-cuellar-5105481a8_planetaesri-activity-7249990887424819200-6a60'
    },
    {
      id: 'cue-esri-colombia', project: 'experience-builder-ai',
      text: { en: 'With Christian Yesid Galindo Cano, I showed a Gemini-powered widget for ArcGIS Experience Builder that lets people query a map of earthquake information in natural language, making maps easier to use for non-specialist users. GEOGEEKS also ran the “teatrino” at the event.', es: 'Junto a Christian Yesid Galindo Cano presenté un widget con Gemini para ArcGIS Experience Builder que permite consultar en lenguaje natural un mapa con información sísmica, facilitando su uso a personas sin experiencia con mapas. GEOGEEKS también estuvo a cargo del “teatrino” del evento.' },
      event: { en: 'CUE Esri Colombia', es: 'CUE Esri Colombia' },
      items: [
        { kind: 'talk', title: { en: 'ArcGIS Experience Builder for Developers – Creating AI Widgets', es: 'ArcGIS Experience Builder for Developers – Creación de widgets con IA' } }
      ],
      link: 'https://www.linkedin.com/posts/johan-alejandro-ibarra-cuellar-5105481a8_esricue-activity-7250490369107267585-qWFt'
    },
    {
      id: 'eage-get-2024', project: 'ginebra-hidrogeno',
      text: { en: 'Poster session at the EAGE Fifth Global Energy Transition Conference & Exhibition in Rotterdam, with Marlon Andrés Ramos Juliao and Maria Jose Delgado Guerrero. Attendance was supported by EAGE and the EAGE Pace Support programme.', es: 'Sesión de pósters en la Quinta Conferencia y Exhibición Global Energy Transition de la EAGE en Róterdam, junto a Marlon Andrés Ramos Juliao y Maria Jose Delgado Guerrero. La asistencia contó con el apoyo de la EAGE y su programa Pace Support.' },
      event: { en: 'EAGE GET (Global Energy Transition) Conference & Exhibition 2024', es: 'EAGE GET (Global Energy Transition) Conference & Exhibition 2024' },
      items: [
        { kind: 'poster', title: { en: 'Remote Sensing using ArcGIS for White Hydrogen Reservoir Detection: Case Study of the Ginebra Ophiolitic Complex', es: 'Remote Sensing using ArcGIS for White Hydrogen Reservoir Detection: Case Study of the Ginebra Ophiolitic Complex' } }
      ],
      link: 'https://www.linkedin.com/posts/johan-alejandro-ibarra-cuellar-5105481a8_get2024-remotesensing-whitehydrogen-activity-7260960870325710848-Ybob'
    },
    {
      id: 'energetic-transition-week', project: 'ginebra-hidrogeno',
      text: { en: 'The same study, presented at the Universidad Nacional Energetic Transition Week; the full work is available as an ArcGIS StoryMap in the Projects section.', es: 'El mismo estudio, presentado en la Semana de la Transición Energética de la Universidad Nacional; el trabajo completo está disponible como StoryMap de ArcGIS en la sección Proyectos.' },
      event: { en: 'Energetic Transition Week', es: 'Semana de la Transición Energética' },
      items: [
        { kind: 'talk', title: { en: 'Remote Sensing using ArcGIS for White Hydrogen Reservoir Detection: Case Study of the Ginebra Ophiolitic Complex', es: 'Remote Sensing using ArcGIS for White Hydrogen Reservoir Detection: Case Study of the Ginebra Ophiolitic Complex' } }
      ],
      link: 'https://www.linkedin.com/posts/johan-alejandro-ibarra-cuellar-5105481a8_get2024-remotesensing-whitehydrogen-activity-7260960870325710848-Ybob'
    }
  ]
  };
})();
