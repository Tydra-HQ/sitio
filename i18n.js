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
    'nav.home': ['Inicio', 'Home', 'Início'], 'nav.products': ['Productos', 'Products', 'Produtos'], 'nav.solutions': ['Soluciones', 'Solutions', 'Soluções'],
    'nav.about': ['Sobre cauce34', 'About cauce34', 'Sobre a cauce34'], 'nav.contact': ['Contacto', 'Contact', 'Contato'], 'nav.menu': ['Menú', 'Menu', 'Menu'],
    'nav.back': ['← Todos los productos', '← All products', '← Todos os produtos'], 'skip': ['Saltar al contenido', 'Skip to content', 'Pular para o conteúdo'],
    'hero.title': ['Tecnología para resolver problemas reales.', 'Technology to solve real problems.', 'Tecnologia para resolver problemas reais.'],
    'hero.lead': ['Desarrollamos productos digitales y soluciones tecnológicas que transforman necesidades concretas en herramientas útiles, funcionales y fáciles de utilizar.',
      'We build digital products and technology solutions that turn concrete needs into useful, functional and easy-to-use tools.',
      'Desenvolvemos produtos digitais e soluções tecnológicas que transformam necessidades concretas em ferramentas úteis, funcionais e fáceis de usar.'],
    'hero.explore': ['Explorar proyectos', 'Explore projects', 'Explorar projetos'], 'hero.contact': ['Contacto', 'Contact', 'Contato'],
    'areas.eyebrow': ['Qué hacemos', 'What we do', 'O que fazemos'], 'areas.title': ['Áreas de trabajo', 'Areas of work', 'Áreas de atuação'],
    'areas.1t': ['Productos digitales', 'Digital products', 'Produtos digitais'],
    'areas.1d': ['Aplicaciones web y móviles diseñadas para resolver necesidades concretas de personas y organizaciones.', 'Web and mobile apps designed to meet the concrete needs of people and organisations.', 'Aplicativos web e móveis pensados para resolver necessidades concretas de pessoas e organizações.'],
    'areas.2t': ['Soluciones empresariales', 'Business solutions', 'Soluções empresariais'],
    'areas.2d': ['Herramientas tecnológicas adaptadas a procesos de negocio, gestión e integración de información.', 'Technology tools adapted to business processes, management and information integration.', 'Ferramentas tecnológicas adaptadas a processos de negócio, gestão e integração de informações.'],
    'areas.3t': ['Datos y análisis', 'Data and analytics', 'Dados e análise'],
    'areas.3d': ['Transformación de datos en información útil mediante herramientas de análisis, visualización e integración.', 'Turning data into useful information through analysis, visualisation and integration tools.', 'Transformação de dados em informação útil com ferramentas de análise, visualização e integração.'],
    'areas.4t': ['Laboratorio', 'Lab', 'Laboratório'],
    'areas.4d': ['Exploración de nuevas tecnologías, desarrollo de prototipos y experimentación con nuevos productos digitales.', 'Exploring new technologies, building prototypes and experimenting with new digital products.', 'Exploração de novas tecnologias, desenvolvimento de protótipos e experimentação com novos produtos digitais.'],
    'prod.eyebrow': ['Productos y proyectos', 'Products and projects', 'Produtos e projetos'], 'prod.title': ['Lo que construimos', 'What we build', 'O que construímos'],
    'prod.lead': ['Productos propios y desarrollos a medida, con su plataforma y su estado actual.', 'Our own products and custom builds, with their platform and current status.', 'Produtos próprios e desenvolvimentos sob medida, com sua plataforma e seu estado atual.'],
    'prod.more': ['Ver más', 'Learn more', 'Ver mais'], 'prod.oss': ['Código abierto', 'Open source', 'Código aberto'],
    'sol.eyebrow': ['Soluciones', 'Solutions', 'Soluções'], 'sol.title': ['Soluciones empresariales', 'Business solutions', 'Soluções empresariais'],
    'sol.lead': ['Herramientas pensadas para el funcionamiento real de una organización: su gestión, su información y sus procesos.', 'Tools designed around how an organisation really works: its management, its information and its processes.', 'Ferramentas pensadas para o funcionamento real de uma organização: sua gestão, suas informações e seus processos.'],
    'sol.1t': ['Herramientas a medida', 'Custom tools', 'Ferramentas sob medida'], 'sol.1d': ['Aplicaciones diseñadas para una necesidad específica, cuando una solución estándar no alcanza.', 'Applications designed for a specific need, when an off-the-shelf solution falls short.', 'Aplicativos pensados para uma necessidade específica, quando uma solução padrão não basta.'],
    'sol.2t': ['Aplicaciones de gestión', 'Management applications', 'Aplicativos de gestão'], 'sol.2d': ['Registro, seguimiento y control de la información del día a día.', 'Recording, tracking and controlling day-to-day information.', 'Registro, acompanhamento e controle das informações do dia a dia.'],
    'sol.3t': ['Integración de sistemas e información', 'Systems and data integration', 'Integração de sistemas e informações'], 'sol.3d': ['Conectar sistemas y fuentes de datos para que la información circule sin cargas manuales repetidas.', 'Connecting systems and data sources so information flows without repeated manual entry.', 'Conectar sistemas e fontes de dados para que a informação circule sem digitação manual repetida.'],
    'sol.4t': ['Business Intelligence', 'Business Intelligence', 'Business Intelligence'], 'sol.4d': ['Tableros e informes para seguir indicadores y tomar decisiones con datos.', 'Dashboards and reports to track indicators and make data-based decisions.', 'Painéis e relatórios para acompanhar indicadores e decidir com base em dados.'],
    'sol.5t': ['Optimización de procesos', 'Process improvement', 'Otimização de processos'], 'sol.5d': ['Revisar cómo se trabaja hoy y simplificar o automatizar los pasos que lo justifican.', 'Reviewing how work is done today and simplifying or automating the steps that warrant it.', 'Revisar como se trabalha hoje e simplificar ou automatizar as etapas que justificam.'],
    'sol.6t': ['Inteligencia artificial, cuando suma', 'AI, where it helps', 'Inteligência artificial, quando agrega'], 'sol.6d': ['Incorporarla como herramienta donde aporta valor concreto, no como fin en sí mismo.', 'Using it as a tool where it adds concrete value, not as an end in itself.', 'Incorporá-la como ferramenta onde agrega valor concreto, não como um fim em si.'],
    'sol.cta': ['Contanos tu caso', 'Tell us about your case', 'Conte-nos o seu caso'],
    'how.eyebrow': ['Método', 'Method', 'Método'], 'how.title': ['Cómo trabajamos', 'How we work', 'Como trabalhamos'],
    'how.1t': ['Entender', 'Understand', 'Entender'], 'how.1d': ['Comprender la necesidad y el contexto en el que debe funcionar la solución.', 'Understanding the need and the context the solution has to work in.', 'Compreender a necessidade e o contexto em que a solução deve funcionar.'],
    'how.2t': ['Diseñar', 'Design', 'Projetar'], 'how.2d': ['Identificar una solución funcional, simple y adecuada al problema.', 'Finding a functional, simple solution that fits the problem.', 'Identificar uma solução funcional, simples e adequada ao problema.'],
    'how.3t': ['Construir', 'Build', 'Construir'], 'how.3d': ['Desarrollar y validar la solución mediante un proceso iterativo.', 'Developing and validating the solution through an iterative process.', 'Desenvolver e validar a solução por meio de um processo iterativo.'],
    'how.4t': ['Evolucionar', 'Evolve', 'Evoluir'], 'how.4d': ['Mejorar el producto a partir de su utilización y de las necesidades que surjan.', 'Improving the product based on how it is used and on new needs as they arise.', 'Melhorar o produto a partir do uso e das necessidades que surgirem.'],
    'about.eyebrow': ['Sobre cauce34', 'About cauce34', 'Sobre a cauce34'], 'about.title': ['Un estudio tecnológico.', 'A technology studio.', 'Um estúdio de tecnologia.'],
    'about.p1': ['Cauce34 es un estudio tecnológico dedicado al desarrollo de productos digitales y soluciones empresariales.', 'Cauce34 is a technology studio dedicated to building digital products and business solutions.', 'A Cauce34 é um estúdio de tecnologia dedicado ao desenvolvimento de produtos digitais e soluções empresariais.'],
    'about.p2': ['Combina experiencia en gestión empresarial y tecnología con herramientas de desarrollo, análisis de datos e inteligencia artificial para transformar necesidades concretas en soluciones funcionales.', 'It combines experience in business management and technology with development, data analysis and AI tools to turn concrete needs into working solutions.', 'Combina experiência em gestão empresarial e tecnologia com ferramentas de desenvolvimento, análise de dados e inteligência artificial para transformar necessidades concretas em soluções funcionais.'],
    'about.p3': ['Su enfoque parte de comprender los problemas, identificar oportunidades de mejora y construir herramientas que aporten valor a quienes las utilizan.', 'Its approach starts with understanding problems, spotting room for improvement and building tools that bring value to the people who use them.', 'Sua abordagem parte de compreender os problemas, identificar oportunidades de melhoria e construir ferramentas que gerem valor para quem as utiliza.'],
    'about.name': ['El nombre', 'The name', 'O nome'],
    'about.namep': ['Un cauce es el camino por donde fluye el agua. El 34 es el paralelo sur sobre el que está Buenos Aires, donde nace el estudio.', 'A cauce is the channel water flows through. 34 is the southern parallel Buenos Aires sits on, where the studio was born.', 'Cauce é o leito por onde a água corre. O 34 é o paralelo sul sobre o qual fica Buenos Aires, onde o estúdio nasceu.'],
    'contact.title': ['Hablemos de tu proyecto.', 'Let’s talk about your project.', 'Vamos falar do seu projeto.'],
    'contact.lead': ['Si tenés una necesidad concreta, una idea para desarrollar o un proceso que podría funcionar mejor, podemos explorar posibles soluciones.', 'If you have a concrete need, an idea to develop or a process that could work better, we can explore possible solutions.', 'Se você tem uma necessidade concreta, uma ideia para desenvolver ou um processo que poderia funcionar melhor, podemos explorar possíveis soluções.'],
    'form.name': ['Nombre', 'Name', 'Nome'], 'form.email': ['Correo', 'Email', 'E-mail'], 'form.idea': ['Contanos qué necesitás', 'Tell us what you need', 'Conte o que você precisa'], 'form.send': ['Enviar', 'Send', 'Enviar'],
    'form.note': ['Te respondemos por correo.', 'We’ll reply by email.', 'Respondemos por e-mail.'],
    'form.sending': ['Enviando…', 'Sending…', 'Enviando…'],
    'form.ok': ['¡Gracias! Recibimos tu mensaje y te vamos a responder por correo.', 'Thanks! We got your message and will reply by email.', 'Obrigado! Recebemos sua mensagem e vamos responder por e-mail.'],
    'form.err': ['No se pudo enviar. Probá de nuevo o escribinos a', 'It couldn’t be sent. Try again or write to us at', 'Não foi possível enviar. Tente de novo ou escreva para'],
    'form.subject': ['Consulta desde el sitio', 'Enquiry from the website', 'Consulta pelo site'],
    'foot.tag': ['Digital products & solutions', 'Digital products & solutions', 'Digital products & solutions'], 'foot.nav': ['Navegación', 'Navigation', 'Navegação'],
    'foot.legal': ['Legal', 'Legal', 'Legal'], 'foot.privacy': ['Privacidad de Mi Consumo', 'Mi Consumo privacy', 'Privacidade do Mi Consumo'], 'foot.contact': ['Contacto', 'Contact', 'Contato'],
    'app.what': ['Qué hace', 'What it does', 'O que faz'], 'app.how': ['Cómo está hecha', 'How it’s built', 'Como é feito'], 'app.privacy': ['Privacidad', 'Privacy', 'Privacidade'],
    'app.policy': ['Política completa', 'Full policy', 'Política completa'], 'app.notfound': ['No encontramos ese producto.', 'We couldn’t find that product.', 'Não encontramos esse produto.'], 'app.seeall': ['Ver todos', 'See all', 'Ver todos'],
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
    const nav = document.querySelector('.nav-tools') || document.querySelector('.nav');
    if (nav) {
      const sw = document.createElement('div');
      sw.className = 'lang-switch'; sw.setAttribute('role', 'group'); sw.setAttribute('aria-label', window.t('lang.label'));
      sw.innerHTML = '<button type="button" data-l="es" lang="es">ES</button><button type="button" data-l="en" lang="en">EN</button><button type="button" data-l="pt" lang="pt">PT</button>';
      sw.querySelectorAll('button').forEach((b) => b.onclick = () => window.setLang(b.dataset.l));
      if (nav.classList.contains('nav-tools')) nav.insertBefore(sw, nav.firstChild); else nav.appendChild(sw);
    }
    apply();
  });
})();
