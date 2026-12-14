/* cauce34 — productos y proyectos.
   Para sumar una app nueva: agregá un bloque a APPS (y sus capturas en img/). El sitio arma solo
   la tarjeta, el filtro por categoría y su página propia (app.html?id=...). */
'use strict';

const CATEGORIES = {
  movilidad: { es: 'Movilidad', en: 'Mobility', pt: 'Mobilidade' },
  arte: { es: 'Arte y cultura', en: 'Art & culture', pt: 'Arte e cultura' },
  negocios: { es: 'Negocios', en: 'Business', pt: 'Negócios' },
  finanzas: { es: 'Finanzas y datos', en: 'Finance & data', pt: 'Finanças e dados' }
};

// Estado de cada producto (se muestra en la tarjeta y en su página)
const STATUS = {
  disponible: { label: { es: 'Disponible', en: 'Available', pt: 'Disponível' }, cls: 'st-ok' },
  beta: { label: { es: 'Beta', en: 'Beta', pt: 'Beta' }, cls: 'st-beta' },
  desarrollo: { label: { es: 'En desarrollo', en: 'In development', pt: 'Em desenvolvimento' }, cls: 'st-dev' },
  experimental: { label: { es: 'Experimental', en: 'Experimental', pt: 'Experimental' }, cls: 'st-exp' }
};

// Naturaleza: producto propio o desarrollo a medida para un cliente
const KINDS = {
  producto: { es: 'Productos', en: 'Products', pt: 'Produtos' },
  medida: { es: 'Desarrollos a medida', en: 'Custom builds', pt: 'Desenvolvimentos sob medida' }
};

const APPS = [
  {
    id: 'consumo',
    name: 'Mi Consumo',
    category: 'movilidad',
    status: 'disponible',
    kind: 'producto',
    openSource: true,
    platforms: ['Web', { es: 'Android (beta)', en: 'Android (beta)', pt: 'Android (beta)' }],
    color: '#0B6E5A',
    icon: 'fuel',
    tagline: { es: 'Cuánto rinde tu auto, carga a carga.', en: 'How far your car goes, refuel by refuel.', pt: 'Quanto seu carro rende, abastecimento a abastecimento.' },
    summary: { es: 'Registrá cada carga de combustible y mirá cuánto rinde tu auto. Encuentra la estación por GPS y analiza tus viajes.', en: 'Log every refuel and see your car’s real mileage. It finds the station by GPS and analyses your trips.', pt: 'Registre cada abastecimento e veja quanto seu carro rende. Encontra o posto pelo GPS e analisa suas viagens.' },
    intro: { es: '¿Cuánto rinde tu auto de verdad? Registrá cada carga en tres pasos y la app calcula el consumo, el costo por kilómetro y cómo manejás.', en: 'How far does your car really go? Log each refuel in three steps and the app works out consumption, cost per kilometre and how you drive.', pt: 'Quanto seu carro rende de verdade? Registre cada abastecimento em três passos e o app calcula o consumo, o custo por quilômetro e como você dirige.' },
    tags: ['Web', { es: 'Android · pronto', en: 'Android · soon', pt: 'Android · em breve' }, 'ES · EN · PT · FR · IT · DE'],
    chips: [{ es: 'Argentina · España · Brasil', en: 'Argentina · Spain · Brazil', pt: 'Argentina · Espanha · Brasil' }, 'Español · English · Português · Français · Italiano · Deutsch', { es: 'Gratis', en: 'Free', pt: 'Grátis' }],
    links: [
      { label: { es: 'Abrir la app web', en: 'Open the web app', pt: 'Abrir o app web' }, href: 'https://tydra-hq.github.io/consumo/', kind: 'primary' },
      { label: { es: 'Google Play · pronto', en: 'Google Play · soon', pt: 'Google Play · em breve' }, href: null, kind: 'dark' },
      { label: { es: 'Ver el código', en: 'View the code', pt: 'Ver o código' }, href: 'https://github.com/Tydra-HQ/consumo', kind: 'light' }
    ],
    shots: [
      { src: 'img/consumo-inicio.png', alt: { es: 'Pantalla de inicio de Mi Consumo con el consumo del último tanque', en: 'Mi Consumo home screen showing the last tank’s mileage', pt: 'Tela inicial do Mi Consumo com o consumo do último tanque' } },
      { src: 'img/consumo-carga.png', alt: { es: 'Paso 2 de una carga: combustible, litros y total pagado', en: 'Step 2 of a refuel: fuel type, litres and total paid', pt: 'Passo 2 de um abastecimento: combustível, litros e total pago' } },
      { src: 'img/consumo-historial.png', alt: { es: 'Historial con gráficos de consumo y gasto por mes', en: 'History with mileage and monthly spending charts', pt: 'Histórico com gráficos de consumo e gasto por mês' } }
    ],
    features: [
      [{ es: 'Encuentra la estación sola', en: 'Finds the station by itself', pt: 'Encontra o posto sozinho' }, { es: 'Con el GPS reconoce dónde estás cargando entre miles de estaciones oficiales, con su logo y el precio del día donde está publicado.', en: 'Using GPS it recognises where you are refuelling among thousands of official stations, with their logo and today’s price where published.', pt: 'Pelo GPS reconhece onde você está abastecendo entre milhares de postos oficiais, com o logotipo e o preço do dia onde é publicado.' }],
      [{ es: 'Consumo de cada tanque', en: 'Mileage of every tank', pt: 'Consumo de cada tanque' }, { es: 'Método tanque lleno a tanque lleno, gráficos de consumo y gasto, y cuánto te cuesta cada kilómetro hoy.', en: 'Full-tank-to-full-tank method, mileage and spending charts, and what each kilometre costs you today.', pt: 'Método tanque cheio a tanque cheio, gráficos de consumo e gasto, e quanto custa cada quilômetro hoje.' }],
      [{ es: 'Cómo manejás', en: 'How you drive', pt: 'Como você dirige' }, { es: 'Registra tus viajes, muestra el recorrido coloreado según el consumo instantáneo y da consejos para gastar menos.', en: 'Records your trips, shows the route coloured by instant consumption and gives tips to spend less.', pt: 'Registra suas viagens, mostra o trajeto colorido conforme o consumo instantâneo e dá dicas para gastar menos.' }],
      [{ es: 'Varios autos y en familia', en: 'Several cars, family-friendly', pt: 'Vários carros, em família' }, { es: 'Tu auto, uno alquilado de viaje o uno compartido: cada uno con su historial, con copia opcional en la nube.', en: 'Your car, a rental on a trip or a shared one: each with its own history, with optional cloud backup.', pt: 'Seu carro, um alugado na viagem ou um compartilhado: cada um com seu histórico, com cópia opcional na nuvem.' }]
    ],
    how: { es: 'App web instalable (PWA) que funciona sin conexión. Las bases de estaciones se actualizan solas con datos oficiales.', en: 'Installable web app (PWA) that works offline. Station lists update themselves from official data.', pt: 'App web instalável (PWA) que funciona sem conexão. As bases de postos se atualizam sozinhas com dados oficiais.' },
    privacy: { es: 'Tus datos quedan en tu teléfono. La cuenta en la nube es opcional y el recorrido de los viajes no sale del teléfono.', en: 'Your data stays on your phone. The cloud account is optional and trip routes never leave the phone.', pt: 'Seus dados ficam no seu celular. A conta na nuvem é opcional e o trajeto das viagens não sai do celular.' },
    privacyPage: 'privacidad-consumo.html'
  },
  {
    id: 'caballete',
    name: 'Caballete',
    category: 'arte',
    status: 'beta',
    kind: 'producto',
    openSource: true,
    platforms: ['Web'],
    color: '#8E5BD6',
    icon: 'easel',
    tagline: { es: 'Galería online para pintores.', en: 'Online gallery for painters.', pt: 'Galeria online para pintores.' },
    summary: { es: 'Galería online para pintores: cada artista muestra sus obras en un catálogo propio y recibe consultas.', en: 'Online gallery for painters: each artist shows their work in their own catalogue and receives enquiries.', pt: 'Galeria online para pintores: cada artista mostra suas obras em um catálogo próprio e recebe consultas.' },
    intro: { es: 'Una galería online donde cada artista tiene su catálogo y los visitantes pueden consultar por una obra.', en: 'An online gallery where each artist has a catalogue and visitors can ask about a painting.', pt: 'Uma galeria online onde cada artista tem seu catálogo e os visitantes podem perguntar por uma obra.' },
    tags: ['Web', 'caballete.com.ar'],
    chips: [{ es: 'Pintura', en: 'Painting', pt: 'Pintura' }, { es: 'Consultas por correo', en: 'Enquiries by email', pt: 'Consultas por e-mail' }],
    links: [
      { label: { es: 'Visitar Caballete', en: 'Visit Caballete', pt: 'Visitar Caballete' }, href: 'https://tydra-hq.github.io/caballete/', kind: 'primary' },
      { label: { es: 'Ver el código', en: 'View the code', pt: 'Ver o código' }, href: 'https://github.com/Tydra-HQ/caballete', kind: 'light' }
    ],
    shots: [],
    features: [
      [{ es: 'Una obra por artista en la portada', en: 'One work per artist on the home page', pt: 'Uma obra por artista na página inicial' }, { es: 'Cada visita muestra una obra al azar de cada artista, en orden distinto.', en: 'Every visit shows a random work by each artist, in a different order.', pt: 'Cada visita mostra uma obra aleatória de cada artista, em ordem diferente.' }],
      [{ es: 'Catálogo propio', en: 'Own catalogue', pt: 'Catálogo próprio' }, { es: 'Al elegir una obra se abre el catálogo completo de su artista.', en: 'Choosing a work opens its artist’s full catalogue.', pt: 'Ao escolher uma obra, abre-se o catálogo completo do artista.' }],
      [{ es: 'Consultas', en: 'Enquiries', pt: 'Consultas' }, { es: 'Los visitantes escriben por una obra y el artista recibe el aviso por correo.', en: 'Visitors write about a work and the artist gets an email.', pt: 'Os visitantes perguntam por uma obra e o artista recebe o aviso por e-mail.' }]
    ],
    how: { es: 'Sitio web con base de datos en la nube y fotos administradas por los propios artistas.', en: 'Website with a cloud database and photos managed by the artists themselves.', pt: 'Site com banco de dados na nuvem e fotos administradas pelos próprios artistas.' },
    privacy: { es: 'Solo se guardan los datos que deja quien hace una consulta, para responderle.', en: 'Only the details left by someone making an enquiry are stored, to reply to them.', pt: 'Só são guardados os dados de quem faz uma consulta, para responder.' }
  },
  {
    id: 'amr-paisajismo',
    name: 'AMR Paisajismo',
    category: 'negocios',
    status: 'disponible',
    kind: 'medida',
    openSource: true,
    platforms: [{ es: 'Sitio web', en: 'Website', pt: 'Site' }],
    color: '#3E8E4B',
    icon: 'leaf',
    tagline: { es: 'Sitio para un paisajista en Brasil.', en: 'Website for a landscaper in Brazil.', pt: 'Site para um paisagista no Brasil.' },
    summary: { es: 'Sitio para un paisajista de Ibiúna, Brasil: jardines terminados y cómo trabaja, en tres idiomas.', en: 'Website for a landscaper in Ibiúna, Brazil: finished gardens and how he works, in three languages.', pt: 'Site para um paisagista de Ibiúna, Brasil: jardins prontos e como ele trabalha, em três idiomas.' },
    intro: { es: 'Sitio de presentación para un paisajista de Ibiúna (Brasil), con fotos de jardines terminados y su forma de trabajar.', en: 'Showcase website for a landscaper in Ibiúna (Brazil), with photos of finished gardens and how he works.', pt: 'Site de apresentação para um paisagista de Ibiúna (Brasil), com fotos de jardins prontos e sua forma de trabalhar.' },
    tags: [{ es: 'Sitio web', en: 'Website', pt: 'Site' }, 'PT · ES · EN'],
    chips: ['Português · Español · English'],
    links: [
      { label: { es: 'Visitar el sitio', en: 'Visit the site', pt: 'Visitar o site' }, href: 'https://tydra-hq.github.io/amr-paisajismo/', kind: 'primary' },
      { label: { es: 'Ver el código', en: 'View the code', pt: 'Ver o código' }, href: 'https://github.com/Tydra-HQ/amr-paisajismo', kind: 'light' }
    ],
    shots: [],
    features: [
      [{ es: 'Trabajos terminados', en: 'Finished work', pt: 'Trabalhos prontos' }, { es: 'Galería de jardines hechos en el barrio y alrededores.', en: 'Gallery of gardens made in the area.', pt: 'Galeria de jardins feitos no condomínio e arredores.' }],
      [{ es: 'Cómo trabaja', en: 'How he works', pt: 'Como ele trabalha' }, { es: 'Una sección con su método, contado por él.', en: 'A section on his method, in his own words.', pt: 'Uma seção com seu método, contado por ele.' }],
      [{ es: 'Tres idiomas', en: 'Three languages', pt: 'Três idiomas' }, { es: 'En portugués por defecto, con español e inglés.', en: 'Portuguese by default, with Spanish and English.', pt: 'Em português por padrão, com espanhol e inglês.' }]
    ],
    how: { es: 'Sitio estático, rápido y sin costos de mantenimiento.', en: 'Static website: fast, with no running costs.', pt: 'Site estático, rápido e sem custos de manutenção.' },
    privacy: { es: 'No guarda datos de los visitantes.', en: 'Stores no visitor data.', pt: 'Não guarda dados dos visitantes.' }
  },
  {
    id: 'balances',
    name: 'Balances',
    category: 'finanzas',
    status: 'desarrollo',
    kind: 'producto',
    openSource: true,
    platforms: ['Web'],
    color: '#15202B',
    icon: 'chart',
    tagline: { es: 'Reportes de empresas que cotizan.', en: 'Reports on listed companies.', pt: 'Relatórios de empresas listadas em bolsa.' },
    summary: { es: 'Elegí una empresa que cotiza en bolsa y la app arma reportes de gestión con gráficos a partir de sus números publicados.', en: 'Pick a listed company and the app builds management-style reports with charts from its published figures.', pt: 'Escolha uma empresa listada em bolsa e o app monta relatórios gerenciais com gráficos a partir dos números publicados.' },
    intro: { es: 'Elegí una empresa que cotiza en bolsa y la app arma reportes de gestión con gráficos a partir de sus números publicados.', en: 'Pick a listed company and the app builds management-style reports with charts from its published figures.', pt: 'Escolha uma empresa listada em bolsa e o app monta relatórios gerenciais com gráficos a partir dos números publicados.' },
    tags: ['Web', 'ES · EN'],
    chips: [{ es: 'Empresas españolas primero', en: 'Spanish companies first', pt: 'Empresas espanholas primeiro' }],
    links: [
      { label: { es: 'Ver el código', en: 'View the code', pt: 'Ver o código' }, href: 'https://github.com/Tydra-HQ/balances', kind: 'light' }
    ],
    shots: [],
    features: [
      [{ es: 'Cinco años de números', en: 'Five years of figures', pt: 'Cinco anos de números' }, { es: 'Tendencias de ventas, márgenes y resultados con datos reales publicados.', en: 'Trends in sales, margins and results from real published data.', pt: 'Tendências de vendas, margens e resultados com dados reais publicados.' }],
      [{ es: 'Estilo reporte de gestión', en: 'Management-report style', pt: 'Estilo relatório gerencial' }, { es: 'Gráficos y comentarios como los de un informe interno.', en: 'Charts and comments like an internal report.', pt: 'Gráficos e comentários como os de um relatório interno.' }]
    ],
    how: { es: 'Los datos se actualizan solos con tareas programadas.', en: 'Data updates itself with scheduled jobs.', pt: 'Os dados se atualizam sozinhos com tarefas programadas.' },
    privacy: { es: 'No guarda datos de los visitantes.', en: 'Stores no visitor data.', pt: 'Não guarda dados dos visitantes.' }
  }
];

// Íconos de las apps (líneas simples, en blanco)
const ICONS = {
  fuel: '<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16"/><path d="M3 21h13M6 8h7"/><path d="M15 9h2a2 2 0 0 1 2 2v6a1.5 1.5 0 0 0 3 0V8l-3-3"/>',
  easel: '<path d="M12 3l-7 18M12 3l7 18M8 14h8"/>',
  leaf: '<path d="M12 21V11M12 11c0-4 3-7 7-7 0 4-3 7-7 7zM12 14c0-3-2.5-5.5-6-5.5 0 3 2.5 5.5 6 5.5z"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'
};
const iconSvg = (name, size, stroke) =>
  `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${stroke || '#fff'}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] || ''}</svg>`;
// Textos en dos idiomas: { es, en } → el del idioma actual
const L = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? (v[window.LANG] || v.es) : v);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
