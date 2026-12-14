/* cauce34 — idiomas del sitio (español / inglés / portugués).
   Elige solo: ?lang=… en la dirección → lo que eligió antes el visitante → idioma del navegador → zona horaria. */
'use strict';
(function () {
  const SUP = ['es', 'en', 'pt'];
  const ES_TZ = /^(America\/(Argentina|Buenos_Aires|Montevideo|Santiago|Asuncion|La_Paz|Lima|Bogota|Caracas|Mexico|Guatemala|Costa_Rica|Panama|Havana|Santo_Domingo|Guayaquil|El_Salvador|Tegucigalpa|Managua)|Europe\/Madrid|Atlantic\/Canary)/;
  function detect() {
    const q = new URLSearchParams(location.search).get('lang');
    if (SUP.includes(q)) return q;
    try { const s = localStorage.getItem('tydra.lang'); if (SUP.includes(s)) return s; } catch (e) { /* sin almacenamiento */ }
    for (const l of navigator.languages || [navigator.language || '']) {
      const c = String(l).slice(0, 2).toLowerCase();
      if (c === 'es') return 'es';
      if (c === 'en') return 'en';
      if (c === 'pt') return 'pt';
    }
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (/^America\/(Sao_Paulo|Bahia|Fortaleza|Recife|Belem|Manaus|Cuiaba|Campo_Grande|Porto_Velho|Boa_Vista|Rio_Branco|Maceio|Araguaina|Santarem|Noronha)|^Europe\/Lisbon|^Atlantic\/(Azores|Madeira)/.test(tz)) return 'pt';
      if (ES_TZ.test(tz)) return 'es';
    } catch (e) { /* nada */ }
    return 'en';
  }
  window.LANG = detect();

  const T = {
    'nav.apps': ['Apps', 'Apps', 'Apps'], 'nav.how': ['Cómo trabajo', 'How I work', 'Como trabalho'], 'nav.about': ['Sobre mí', 'About', 'Sobre mim'], 'nav.contact': ['Contacto', 'Contact', 'Contato'],
    'nav.back': ['← Todas las apps', '← All apps', '← Todos os apps'], 'skip': ['Saltar a las apps', 'Skip to the apps', 'Pular para os apps'],
    'hero.badge': ['Apps web y Android · desde Buenos Aires', 'Web and Android apps · from Buenos Aires', 'Apps web e Android · de Buenos Aires'],
    'hero.t1': ['Apps simples para problemas ', 'Simple apps for ', 'Apps simples para problemas '], 'hero.hl': ['de verdad', 'real problems', 'de verdade'],
    'hero.lead': ['Apps chicas, útiles y bien terminadas, para el teléfono y la web. De la idea a la tienda, hechas en Buenos Aires.',
      'Small, useful, well-finished apps for your phone and the web. From idea to app store, made in Buenos Aires.', 'Apps pequenos, úteis e bem acabados, para o celular e a web. Da ideia à loja, feitos em Buenos Aires.'],
    'hero.see': ['Ver las apps', 'See the apps', 'Ver os apps'], 'hero.idea': ['Tengo una idea', 'I have an idea', 'Tenho uma ideia'],
    'band.aria': ['Qué garantizan las apps', 'What the apps guarantee', 'O que os apps garantem'],
    'band.1t': ['Funcionan de verdad', 'They really work', 'Funcionam de verdade'], 'band.1d': ['Todas las apps de acá están publicadas o en prueba con usuarios reales.', 'Every app here is live or being tested by real users.', 'Todos os apps daqui estão publicados ou em teste com usuários reais.'],
    'band.2t': ['Web y Android', 'Web and Android', 'Web e Android'], 'band.2d': ['Se instalan desde el navegador o desde Google Play.', 'Install them from the browser or from Google Play.', 'Instalam-se pelo navegador ou pelo Google Play.'],
    'band.3t': ['Código abierto', 'Open source', 'Código aberto'], 'band.3d': ['El código está en GitHub, a la vista de cualquiera.', 'The code is on GitHub for anyone to see.', 'O código está no GitHub, à vista de qualquer um.'],
    'band.4t': ['En varios idiomas', 'In several languages', 'Em vários idiomas'], 'band.4d': ['Hasta seis idiomas, según dónde se use la app.', 'Up to six languages, depending on where the app is used.', 'Até seis idiomas, conforme onde o app é usado.'],
    'apps.eyebrow': ['Portfolio', 'Portfolio', 'Portfólio'], 'apps.title': ['Las apps', 'The apps', 'Os apps'],
    'apps.search': ['Buscar una app', 'Search for an app', 'Buscar um app'], 'apps.filter': ['Filtrar por categoría', 'Filter by category', 'Filtrar por categoria'],
    'apps.all': ['Todas', 'All', 'Todos'], 'apps.none': ['No hay apps con esa búsqueda.', 'No apps match that search.', 'Nenhum app com essa busca.'],
    'how.eyebrow': ['Proceso', 'Process', 'Processo'], 'how.title': ['Cómo trabajo', 'How I work', 'Como trabalho'],
    'how.1t': ['Entender el problema', 'Understand the problem', 'Entender o problema'],
    'how.1d': ['Antes de programar, escucho a quien lo va a usar y dibujo las pantallas. Se aprueba el diseño y recién ahí se construye.',
      'Before coding, I listen to the people who will use it and sketch the screens. Only once the design is approved does building start.', 'Antes de programar, escuto quem vai usar e desenho as telas. O design é aprovado e só então se constrói.'],
    'how.2t': ['Probar rápido y con gente real', 'Test early, with real people', 'Testar cedo, com gente real'],
    'how.2d': ['Versiones chicas, publicadas temprano, que se prueban en el teléfono y se ajustan con lo que pasa en la calle.',
      'Small versions, released early, tested on the phone and adjusted to what happens out on the street.', 'Versões pequenas, publicadas cedo, testadas no celular e ajustadas com o que acontece na rua.'],
    'how.3t': ['Terminar bien', 'Finish properly', 'Terminar bem'],
    'how.3d': ['Datos ordenados, actualizaciones automáticas, idiomas y una política de privacidad clara. Lo aburrido también se hace.',
      'Tidy data, automatic updates, languages and a clear privacy policy. The boring parts get done too.', 'Dados organizados, atualizações automáticas, idiomas e uma política de privacidade clara. O chato também se faz.'],
    'about.eyebrow': ['Sobre mí · Leonardo Dente', 'About · Leonardo Dente', 'Sobre mim · Leonardo Dente'],
    'about.title': ['De diseñar procesos para empresas a diseñar apps.', 'From designing business processes to designing apps.', 'De desenhar processos para empresas a desenhar apps.'],
    'about.p1': ['Trabajé 35 años en sistemas y llegué a puestos de gerencia: SAP, reportes en Power BI y automatización de procesos. Lo que mejor sé hacer es entender qué necesita la gente y traducirlo a algo que funcione.',
      'I spent 35 years in IT and reached management roles: SAP, Power BI reporting and process automation. What I do best is understand what people need and turn it into something that works.', 'Trabalhei 35 anos em sistemas e cheguei a cargos de gerência: SAP, relatórios em Power BI e automação de processos. O que melhor sei fazer é entender o que as pessoas precisam e transformar isso em algo que funcione.'],
    'about.p2': ['Hoy uso eso para hacer apps: algunas para mí, otras para conocidos que tienen un negocio o un oficio. Programo con herramientas de inteligencia artificial y reviso cada detalle.',
      'Today I use that to make apps: some for myself, others for people I know who run a business or a trade. I build with AI tools and check every detail.', 'Hoje uso isso para fazer apps: alguns para mim, outros para conhecidos que têm um negócio ou um ofício. Programo com ferramentas de inteligência artificial e reviso cada detalhe.'],
    'about.s1': ['Apps web (PWA)', 'Web apps (PWA)', 'Apps web (PWA)'], 'about.s4': ['Automatización', 'Automation', 'Automação'],
    'contact.title': ['¿Tenés una idea para una app?', 'Got an idea for an app?', 'Tem uma ideia para um app?'],
    'contact.lead': ['Contame qué problema querés resolver. Respondo en uno o dos días.', 'Tell me what problem you want to solve. I reply within a day or two.', 'Conte qual problema você quer resolver. Respondo em um ou dois dias.'],
    'form.name': ['Nombre', 'Name', 'Nome'], 'form.email': ['Correo', 'Email', 'E-mail'], 'form.idea': ['Tu idea', 'Your idea', 'Sua ideia'], 'form.send': ['Enviar', 'Send', 'Enviar'],
    'form.note': ['Te respondo por correo en uno o dos días.', 'I’ll reply by email within a day or two.', 'Respondo por e-mail em um ou dois dias.'],
    'form.sending': ['Enviando…', 'Sending…', 'Enviando…'],
    'form.ok': ['¡Gracias! Recibí tu mensaje y te respondo en uno o dos días.', 'Thanks! I got your message and will reply within a day or two.', 'Obrigado! Recebi sua mensagem e respondo em um ou dois dias.'],
    'form.err': ['No se pudo enviar. Probá de nuevo o escribime a', 'It couldn’t be sent. Try again or write to', 'Não foi possível enviar. Tente de novo ou escreva para'],
    'form.subject': ['Idea para una app', 'An idea for an app', 'Ideia para um app'],
    'foot.privacy': ['Privacidad de Mi Consumo', 'Mi Consumo privacy', 'Privacidade do Mi Consumo'], 'foot.contact': ['Contacto', 'Contact', 'Contato'],
    'app.what': ['Qué hace', 'What it does', 'O que faz'], 'app.how': ['Cómo está hecha', 'How it’s built', 'Como é feito'], 'app.privacy': ['Privacidad', 'Privacy', 'Privacidade'],
    'app.policy': ['Política completa', 'Full policy', 'Política completa'], 'app.notfound': ['No encontramos esa app.', 'We couldn’t find that app.', 'Não encontramos esse app.'], 'app.seeall': ['Ver todas', 'See all', 'Ver todos'],
    'lang.label': ['Idioma', 'Language', 'Idioma']
  };
  window.t = (k) => { const v = T[k]; return v ? (v[{ es: 0, en: 1, pt: 2 }[window.LANG] || 0] || v[0]) : k; };

  function apply() {
    document.documentElement.lang = window.LANG;
    document.querySelectorAll('[data-t]').forEach((el) => { el.textContent = window.t(el.dataset.t); });
    document.querySelectorAll('[data-t-ph]').forEach((el) => { el.placeholder = window.t(el.dataset.tPh); });
    document.querySelectorAll('[data-t-aria]').forEach((el) => { el.setAttribute('aria-label', window.t(el.dataset.tAria)); });
    document.querySelectorAll('[data-lang]').forEach((el) => { el.hidden = el.dataset.lang !== window.LANG; });
    document.querySelectorAll('.lang-switch button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.l === window.LANG)));
    if (typeof window.onLang === 'function') window.onLang();
  }
  window.setLang = (l) => {
    window.LANG = l; try { localStorage.setItem('tydra.lang', l); } catch (e) { /* nada */ }
    const u = new URL(location.href); u.searchParams.delete('lang'); history.replaceState(null, '', u);
    apply();
  };
  // Selector ES | EN en la barra
  document.addEventListener('DOMContentLoaded', () => {
    const nav = document.querySelector('.nav');
    if (nav) {
      const sw = document.createElement('div');
      sw.className = 'lang-switch'; sw.setAttribute('role', 'group'); sw.setAttribute('aria-label', window.t('lang.label'));
      sw.innerHTML = '<button type="button" data-l="es" lang="es">ES</button><button type="button" data-l="en" lang="en">EN</button><button type="button" data-l="pt" lang="pt">PT</button>';
      sw.querySelectorAll('button').forEach((b) => b.onclick = () => window.setLang(b.dataset.l));
      nav.appendChild(sw);
    }
    apply();
  });
})();
