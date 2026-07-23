(() => {
  document.documentElement.classList.add("enhanced");

  const I18N = {
    en: {
      "nav.about": "About",
      "nav.projects": "Projects",
      "nav.experience": "Experience",
      "nav.contact": "Contact",
      "hero.line": "I build software that earns trust in production — and teams that deliver on time.",
      "hero.ctaProjects": "View projects",
      "hero.ctaContact": "Let's talk",
      "about.label": "Who I am",
      "about.title": "Code that supports the business",
      "about.p1": "I'm a Mid / Semi-Sr Tech Lead with 4+ years building enterprise systems with .NET, C#, Azure, and SQL Server. I work where code meets business: architecture, estimation, CI/CD, and hands-on implementation.",
      "about.p2": "I care about clean architecture, honest estimates, and software that earns trust in production — not just in demos.",
      "about.k1": "Delivery",
      "about.v1": "Scope, timelines, testing, and go-live with enterprise clients.",
      "about.k2": "Architecture",
      "about.v2": "APIs, EF Core, Blazor Server, and SQL models that scale.",
      "about.v3": "Azure, Container Apps, Key Vault, Azure DevOps, and Docker.",
      "about.k4": "Leadership",
      "about.v4": "Technical supervision, estimation, and client relationships.",
      "projects.label": "Projects",
      "projects.title": "Work already running in production",
      "projects.intro": "A selection of real initiatives I've worked on: from .NET platforms on Azure to mobile apps and operational automation.",
      "p1.title": "Enterprise .NET / Blazor platforms",
      "p1.desc": "Design and development of systems for enterprise clients with ASP.NET Core, Entity Framework Core, REST APIs, and Blazor Server: architecture, SQL Server evolution, and production releases.",
      "p2.title": "CI/CD and Azure deployments",
      "p2.desc": "Pipeline definition, cloud deployments, and continuous delivery practices (Azure DevOps, Docker, Container Apps, Key Vault) to speed up releases and stabilize environments.",
      "p3.title": "BI dashboard for expenses & purchasing",
      "p3.desc": "BI dashboard on SAP HANA for expenses and purchasing, with live filters for category, dates, price, currency (USD/CRC), service type, and provider.",
      "preview.hint": "View preview",
      "demo.open": "Try interactive demo",
      "p4.title": "Warehouse release request workflow",
      "p4.desc": "Digital warehouse release ticket: the employee requests equipment or materials, the manager approves, and the warehouse dispatches with end-to-end traceability.",
      "p5.title": "Warehouse inventory Android app (Kotlin)",
      "p5.desc": "Mobile inventory manager for warehouse entries and exits: barcode scans are stored in a local queue and then processed into the central system — fewer data-entry errors (~60%) and full traceability.",
      "p6.title": "BI and dynamic operational reporting",
      "p6.desc": "Mix of BI dashboards with dynamic multi-filters and a drag-and-drop report builder: pick the fields you want, load live SQL data, then print or export.",
      "tag.automation": "Automation",
      "tag.realtime": "Real-time",
      "tag.reports": "Reports",
      "tag.export": "Print / Export",
      "plat.web": "Web",
      "plat.mobile": "Mobile",
      "plat.desktop": "Desktop",
      "plat.hybrid": "Hybrid",
      "plat.webDesktop": "Web / Desktop",
      "p8.title": "Payroll management with time-clock integration",
      "p8.desc": "System that pulls punches from the time clock, calculates pay based on configurable shifts and hourly rate bands — including statutory holidays and days off — and connects to the company ERP to execute payroll payments.",
      "tag.payroll": "Payroll",
      "tag.timeclock": "Time clock",
      "tag.payments": "Payments",
      "p9.title": "Fuel control and asset maintenance",
      "p9.desc": "Fuel requests with ERP-loaded fuel types per asset, supervisor approval, and dispatch records with mileage/hours that auto-create preventive work orders by usage. Corrective WOs track man-hours and purchase-order parts — full visibility of fuel and maintenance costs per asset and department.",
      "tag.fuel": "Fuel",
      "tag.maintenance": "Maintenance",
      "tag.workorders": "Work orders",
      "p7.title": "Production-line quality app (Java)",
      "p7.desc": "Android app for line supervisors: build the day's team in working order, review each worker's output, and log minor or serious defects — with a per-worker traffic light and alerts after repeated serious errors.",
      "tag.quality": "Quality",
      "tag.performance": "Performance",
      "tag.inventory": "Inventory",
      "tag.traceability": "Traceability",
      "exp.label": "Career",
      "exp.title": "Work experience",
      "e1.date": "Jul 2025 — Present",
      "badge.current": "Current",
      "e1.b1": "I lead estimation and planning for enterprise clients.",
      "e1.b2": "I supervise the development team: tasks, follow-up, and quality.",
      "e1.b3": "I define architecture, CI/CD, and deployments on Azure + SQL Server.",
      "e1.b4": "I build with .NET, EF Core, REST APIs, and Blazor Server.",
      "e2.title": "IT Supervisor",
      "e2.b1": "Supervised the IT department and technology projects.",
      "e2.b2": "KPI dashboards + ERP: purchasing decisions improved ~40%.",
      "e2.b3": "Workflow automation: −30% management time.",
      "e3.date": "Sep 2022 — Dec 2024",
      "badge.promotion": "Promotion",
      "e3.title": "Software Analyst",
      "e3.b1": "Solutions in Java, .NET, and Kotlin with Oracle and SQL Server.",
      "e3.b2": "+30% operational efficiency · +50% data volume without degradation.",
      "e3.b3": "SQL reports: −50% reporting time.",
      "e4.date": "Feb 2022 — Aug 2022",
      "e4.title": "Software Developer",
      "e4.b1": "Process automation: −40% execution time.",
      "e4.b2": "Quality Android app (Kotlin): −60% data-entry errors.",
      "e4.b3": "Critical SQL reports for daily operations.",
      "stack.label": "Technologies",
      "stack.title": "My stack",
      "stack.intro": "Technologies I master, with proven production experience — ready to implement them where they're still missing.",
      "stack.g2": "Data",
      "stack.g4": "Leadership & method",
      "tech.modeling": "Data modeling",
      "tech.migrations": "Migrations",
      "tech.estimation": "Estimation",
      "tech.docs": "Documentation",
      "tech.clients": "Clients",
      "tech.architecture": "Architecture",
      "impact.l1": "years building software",
      "impact.l2": "enterprise projects delivered",
      "impact.l3": "industries: software, agro & manufacturing",
      "impact.l4": "% less time on key reports",
      "contact.label": "Contact",
      "contact.title": "Shall we build something solid?",
      "contact.copy": "Have a system to improve, a process to automate, or a product to build? Let's talk — reviews, delivery, modernization, and tech leadership.",
      "contact.email": "E-mail",
      "contact.whatsapp": "WhatsApp",
      "footer.top": "Back to top",
    },
    es: {
      "nav.about": "Sobre mí",
      "nav.projects": "Proyectos",
      "nav.experience": "Experiencia",
      "nav.contact": "Contacto",
      "hero.line": "Construyo software que se gana la confianza en producción — y equipos que entregan a tiempo.",
      "hero.ctaProjects": "Ver proyectos",
      "hero.ctaContact": "Hablemos",
      "about.label": "Quién soy",
      "about.title": "Código que sostiene el negocio",
      "about.p1": "Soy Tech Lead Mid / Semi-Sr con más de 4 años construyendo sistemas empresariales con .NET, C#, Azure y SQL Server. Trabajo donde el código se encuentra con el negocio: arquitectura, estimación, CI/CD e implementación directa.",
      "about.p2": "Me importan la arquitectura limpia, las estimaciones honestas y el software que se gana la confianza en producción — no solo en demos.",
      "about.k1": "Entrega",
      "about.v1": "Alcance, cronogramas, pruebas y salidas a producción con clientes empresariales.",
      "about.k2": "Arquitectura",
      "about.v2": "APIs, EF Core, Blazor Server y modelos SQL que escalan.",
      "about.v3": "Azure, Container Apps, Key Vault, Azure DevOps y Docker.",
      "about.k4": "Liderazgo",
      "about.v4": "Supervisión técnica, estimación y relación con clientes.",
      "projects.label": "Proyectos",
      "projects.title": "Trabajo que ya corre en producción",
      "projects.intro": "Una selección de iniciativas reales en las que he trabajado: desde plataformas .NET en Azure hasta apps móviles y automatización operativa.",
      "p1.title": "Plataformas empresariales .NET / Blazor",
      "p1.desc": "Diseño y desarrollo de sistemas para clientes empresariales con ASP.NET Core, Entity Framework Core, APIs REST y Blazor Server: arquitectura, evolución de SQL Server y salidas a producción.",
      "p2.title": "CI/CD y despliegues en Azure",
      "p2.desc": "Definición de pipelines, despliegues en la nube y prácticas de entrega continua (Azure DevOps, Docker, Container Apps, Key Vault) para acelerar releases y estabilizar ambientes.",
      "p3.title": "Dashboard BI de gastos y compras",
      "p3.desc": "Dashboard BI sobre SAP HANA para gastos y compras, con filtros en vivo por categoría, fechas, precio, moneda (USD/CRC), tipo de servicio y proveedor.",
      "preview.hint": "Ver preview",
      "demo.open": "Probar demo interactiva",
      "p4.title": "Flujo de solicitudes de salida de bodega",
      "p4.desc": "Boleta digital de salida: el colaborador solicita equipo o material, la jefatura aprueba y bodega despacha con trazabilidad de punta a punta.",
      "p5.title": "App Android de inventario de bodega (Kotlin)",
      "p5.desc": "Gestor móvil de inventario para ingresos y salidas de bodega: las lecturas de códigos de barras se guardan en una cola local y luego se procesan hacia el sistema central — menos errores de digitación (~60%) y trazabilidad completa.",
      "p6.title": "BI y reportería operativa dinámica",
      "p6.desc": "Mezcla de dashboards BI con filtros dinámicos y un constructor de reportes por arrastre: eliges los campos, cargas la información en vivo desde SQL y luego imprimes o exportas.",
      "tag.automation": "Automatización",
      "tag.realtime": "Tiempo real",
      "tag.reports": "Reportes",
      "tag.export": "Impresión / Exportación",
      "plat.web": "Web",
      "plat.mobile": "Móvil",
      "plat.desktop": "Escritorio",
      "plat.hybrid": "Híbrido",
      "plat.webDesktop": "Web / Escritorio",
      "p8.title": "Gestión de nóminas con integración de reloj de marcas",
      "p8.desc": "Sistema que jala las marcas del reloj, calcula el pago según jornadas y franjas horarias configurables — incluyendo feriados y libres de ley — y se conecta al ERP de la empresa para ejecutar los pagos de nómina.",
      "tag.payroll": "Nómina",
      "tag.timeclock": "Reloj de marcas",
      "tag.payments": "Pagos",
      "p9.title": "Control de combustible y mantenimiento de activos",
      "p9.desc": "Solicitudes de combustible con el tipo precargado por activo desde el ERP, aprobación de jefatura y registro de despacho con kilometraje/horas que crea órdenes de trabajo preventivas automáticas por uso. Las OT correctivas registran horas hombre y repuestos de órdenes de compra — visibilidad total del costo de combustible y mantenimiento por activo y departamento.",
      "tag.fuel": "Combustible",
      "tag.maintenance": "Mantenimiento",
      "tag.workorders": "Órdenes de trabajo",
      "p7.title": "App de calidad en línea de producción (Java)",
      "p7.desc": "App Android para jefaturas de línea: arma el equipo del día en orden de trabajo, revisa el producto de cada colaborador y registra errores menores o graves — con semáforo por colaborador y alertas al acumular errores graves.",
      "tag.quality": "Calidad",
      "tag.performance": "Desempeño",
      "tag.inventory": "Inventario",
      "tag.traceability": "Trazabilidad",
      "exp.label": "Trayectoria",
      "exp.title": "Experiencia laboral",
      "e1.date": "Jul 2025 — Actualidad",
      "badge.current": "Actual",
      "e1.b1": "Lidero estimación y planificación para clientes empresariales.",
      "e1.b2": "Superviso al equipo de desarrollo: tareas, seguimiento y calidad.",
      "e1.b3": "Defino arquitectura, CI/CD y despliegues en Azure + SQL Server.",
      "e1.b4": "Construyo con .NET, EF Core, APIs REST y Blazor Server.",
      "e2.title": "Supervisor de TI",
      "e2.b1": "Supervisé el departamento de TI y los proyectos de tecnología.",
      "e2.b2": "Dashboards de KPIs + ERP: decisiones de compra mejoraron ~40%.",
      "e2.b3": "Automatización de flujos: −30% de tiempo de gestión.",
      "e3.date": "Sep 2022 — Dic 2024",
      "badge.promotion": "Promoción",
      "e3.title": "Analista de Software",
      "e3.b1": "Soluciones en Java, .NET y Kotlin con Oracle y SQL Server.",
      "e3.b2": "+30% de eficiencia operativa · +50% de volumen de datos sin degradación.",
      "e3.b3": "Reportes SQL: −50% de tiempo de reportería.",
      "e4.date": "Feb 2022 — Ago 2022",
      "e4.title": "Desarrollador de Software",
      "e4.b1": "Automatización de procesos: −40% de tiempo de ejecución.",
      "e4.b2": "App Android de calidad (Kotlin): −60% de errores de digitación.",
      "e4.b3": "Reportes SQL críticos para la operación diaria.",
      "stack.label": "Tecnologías",
      "stack.title": "Mi stack",
      "stack.intro": "Tecnologías que domino, con experiencia demostrable en producción. Si el proyecto aún no las tiene, puedo implementarlas.",
      "stack.g2": "Datos",
      "stack.g4": "Liderazgo y método",
      "tech.modeling": "Modelado de datos",
      "tech.migrations": "Migraciones",
      "tech.estimation": "Estimación",
      "tech.docs": "Documentación",
      "tech.clients": "Clientes",
      "tech.architecture": "Arquitectura",
      "impact.l1": "años construyendo software",
      "impact.l2": "proyectos empresariales entregados",
      "impact.l3": "industrias: software, agro y manufactura",
      "impact.l4": "% menos tiempo en reportes clave",
      "contact.label": "Contacto",
      "contact.title": "¿Construimos algo sólido?",
      "contact.copy": "¿Tienes un sistema que mejorar, un proceso que automatizar o un producto por construir? Hablemos: revisiones técnicas, implementación, modernización y liderazgo.",
      "contact.email": "E-mail",
      "contact.whatsapp": "WhatsApp",
      "footer.top": "Volver arriba",
    },
    pt: {
      "nav.about": "Sobre mim",
      "nav.projects": "Projetos",
      "nav.experience": "Experiência",
      "nav.contact": "Contato",
      "hero.line": "Construo software que conquista confiança em produção — e equipes que entregam no prazo.",
      "hero.ctaProjects": "Ver projetos",
      "hero.ctaContact": "Vamos conversar",
      "about.label": "Quem sou",
      "about.title": "Código que sustenta o negócio",
      "about.p1": "Sou Tech Lead Mid / Semi-Sr com mais de 4 anos construindo sistemas corporativos com .NET, C#, Azure e SQL Server. Trabalho onde o código encontra o negócio: arquitetura, estimativa, CI/CD e implementação prática.",
      "about.p2": "Me importo com arquitetura limpa, estimativas honestas e software que conquista confiança em produção — não só em demos.",
      "about.k1": "Entrega",
      "about.v1": "Escopo, cronogramas, testes e go-live com clientes corporativos.",
      "about.k2": "Arquitetura",
      "about.v2": "APIs, EF Core, Blazor Server e modelos SQL que escalam.",
      "about.v3": "Azure, Container Apps, Key Vault, Azure DevOps e Docker.",
      "about.k4": "Liderança",
      "about.v4": "Supervisão técnica, estimativa e relacionamento com clientes.",
      "projects.label": "Projetos",
      "projects.title": "Trabalho que já roda em produção",
      "projects.intro": "Uma seleção de iniciativas reais em que trabalhei: de plataformas .NET no Azure a apps móveis e automação operacional.",
      "p1.title": "Plataformas corporativas .NET / Blazor",
      "p1.desc": "Design e desenvolvimento de sistemas para clientes corporativos com ASP.NET Core, Entity Framework Core, APIs REST e Blazor Server: arquitetura, evolução do SQL Server e lançamentos em produção.",
      "p2.title": "CI/CD e deploys no Azure",
      "p2.desc": "Definição de pipelines, deploys na nuvem e práticas de entrega contínua (Azure DevOps, Docker, Container Apps, Key Vault) para acelerar releases e estabilizar ambientes.",
      "p3.title": "Dashboard BI de gastos e compras",
      "p3.desc": "Dashboard BI sobre SAP HANA para gastos e compras, com filtros ao vivo por categoria, datas, preço, moeda (USD/CRC), tipo de serviço e fornecedor.",
      "preview.hint": "Ver preview",
      "demo.open": "Testar demo interativa",
      "p4.title": "Fluxo de solicitações de saída do armazém",
      "p4.desc": "Formulário digital de saída: o colaborador solicita equipamento ou material, a chefia aprova e o armazém despacha com rastreabilidade de ponta a ponta.",
      "p5.title": "App Android de inventário de armazém (Kotlin)",
      "p5.desc": "Gestor móvel de inventário para entradas e saídas do armazém: as leituras de código de barras ficam em uma fila local e depois são processadas no sistema central — menos erros de digitação (~60%) e rastreabilidade completa.",
      "p6.title": "BI e relatórios operacionais dinâmicos",
      "p6.desc": "Mistura de dashboards BI com filtros dinâmicos e um construtor de relatórios por arraste: escolha os campos, carregue a informação ao vivo do SQL e depois imprima ou exporte.",
      "tag.automation": "Automação",
      "tag.realtime": "Tempo real",
      "tag.reports": "Relatórios",
      "tag.export": "Impressão / Exportação",
      "plat.web": "Web",
      "plat.mobile": "Mobile",
      "plat.desktop": "Desktop",
      "plat.hybrid": "Híbrido",
      "plat.webDesktop": "Web / Desktop",
      "p8.title": "Gestão de folha de pagamento com integração de relógio de ponto",
      "p8.desc": "Sistema que importa as marcações do relógio de ponto, calcula o pagamento com jornadas e faixas horárias configuráveis — incluindo feriados e folgas legais — e se conecta ao ERP da empresa para executar os pagamentos da folha.",
      "tag.payroll": "Folha de pagamento",
      "tag.timeclock": "Relógio de ponto",
      "tag.payments": "Pagamentos",
      "p9.title": "Controle de combustível e manutenção de ativos",
      "p9.desc": "Solicitações de combustível com o tipo pré-carregado por ativo desde o ERP, aprovação da chefia e registro de abastecimento com quilometragem/horas que cria ordens de serviço preventivas automáticas por uso. As OS corretivas registram horas-homem e peças de ordens de compra — visibilidade total do custo de combustível e manutenção por ativo e departamento.",
      "tag.fuel": "Combustível",
      "tag.maintenance": "Manutenção",
      "tag.workorders": "Ordens de serviço",
      "p7.title": "App de qualidade na linha de produção (Java)",
      "p7.desc": "App Android para supervisores de linha: monte a equipe do dia na ordem de trabalho, revise o produto de cada colaborador e registre erros menores ou graves — com semáforo por colaborador e alertas ao acumular erros graves.",
      "tag.quality": "Qualidade",
      "tag.performance": "Desempenho",
      "tag.inventory": "Inventário",
      "tag.traceability": "Rastreabilidade",
      "exp.label": "Trajetória",
      "exp.title": "Experiência profissional",
      "e1.date": "Jul 2025 — Atual",
      "badge.current": "Atual",
      "e1.b1": "Lidero estimativa e planejamento para clientes corporativos.",
      "e1.b2": "Superviso a equipe de desenvolvimento: tarefas, acompanhamento e qualidade.",
      "e1.b3": "Defino arquitetura, CI/CD e deploys no Azure + SQL Server.",
      "e1.b4": "Construo com .NET, EF Core, APIs REST e Blazor Server.",
      "e2.title": "Supervisor de TI",
      "e2.b1": "Supervisionei o departamento de TI e os projetos de tecnologia.",
      "e2.b2": "Dashboards de KPIs + ERP: decisões de compra melhoraram ~40%.",
      "e2.b3": "Automação de fluxos: −30% de tempo de gestão.",
      "e3.date": "Set 2022 — Dez 2024",
      "badge.promotion": "Promoção",
      "e3.title": "Analista de Software",
      "e3.b1": "Soluções em Java, .NET e Kotlin com Oracle e SQL Server.",
      "e3.b2": "+30% de eficiência operacional · +50% de volume de dados sem degradação.",
      "e3.b3": "Relatórios SQL: −50% de tempo de geração.",
      "e4.date": "Fev 2022 — Ago 2022",
      "e4.title": "Desenvolvedor de Software",
      "e4.b1": "Automação de processos: −40% de tempo de execução.",
      "e4.b2": "App Android de qualidade (Kotlin): −60% de erros de digitação.",
      "e4.b3": "Relatórios SQL críticos para a operação diária.",
      "stack.label": "Tecnologias",
      "stack.title": "Meu stack",
      "stack.intro": "Tecnologias que domino, com experiência comprovada em produção. Se o projeto ainda não as tem, posso implementá-las.",
      "stack.g2": "Dados",
      "stack.g4": "Liderança e método",
      "tech.modeling": "Modelagem de dados",
      "tech.migrations": "Migrações",
      "tech.estimation": "Estimativa",
      "tech.docs": "Documentação",
      "tech.clients": "Clientes",
      "tech.architecture": "Arquitetura",
      "impact.l1": "anos construindo software",
      "impact.l2": "projetos corporativos entregues",
      "impact.l3": "indústrias: software, agro e manufatura",
      "impact.l4": "% menos tempo em relatórios-chave",
      "contact.label": "Contato",
      "contact.title": "Vamos construir algo sólido?",
      "contact.copy": "Tem um sistema para melhorar, um processo para automatizar ou um produto para construir? Vamos conversar: revisões técnicas, implementação, modernização e liderança.",
      "contact.email": "E-mail",
      "contact.whatsapp": "WhatsApp",
      "footer.top": "Voltar ao topo",
    },
  };

  const LANG_KEY = "portal-lang";
  const LANG_FLAGS = {
    en: "https://flagcdn.com/w40/gb.png",
    es: "https://flagcdn.com/w40/es.png",
    pt: "https://flagcdn.com/w40/br.png",
  };
  const langMenu = document.querySelector(".lang-menu");
  const langBtn = document.querySelector(".lang-btn");
  const langCurrent = document.querySelector(".lang-current");
  const langFlagCurrent = document.querySelector(".lang-flag-current");
  const langOptions = document.querySelectorAll(".lang-list [data-lang]");

  const applyLang = (lang) => {
    const dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const value = dict[el.dataset.i18n];
      if (value) el.textContent = value;
    });

    if (langCurrent) langCurrent.textContent = lang.toUpperCase();
    if (langFlagCurrent && LANG_FLAGS[lang]) langFlagCurrent.src = LANG_FLAGS[lang];
    langOptions.forEach((opt) => {
      opt.setAttribute("aria-selected", String(opt.dataset.lang === lang));
    });

    localStorage.setItem(LANG_KEY, lang);
  };

  const closeLangMenu = () => {
    if (!langMenu) return;
    langMenu.classList.remove("is-open");
    langBtn?.setAttribute("aria-expanded", "false");
  };

  if (langMenu && langBtn) {
    langBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = langMenu.classList.toggle("is-open");
      langBtn.setAttribute("aria-expanded", String(open));
    });

    langOptions.forEach((opt) => {
      opt.addEventListener("click", () => {
        applyLang(opt.dataset.lang);
        closeLangMenu();
      });
    });

    document.addEventListener("click", (e) => {
      if (!langMenu.contains(e.target)) closeLangMenu();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLangMenu();
    });
  }

  applyLang(localStorage.getItem(LANG_KEY) || "en");

  const header = document.querySelector(".site-bar");
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav");
  const year = document.querySelector("#year");
  const reveals = document.querySelectorAll(".reveal");
  const counters = document.querySelectorAll("[data-count]");

  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  const onScrollHeader = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  };

  window.addEventListener("scroll", onScrollHeader, { passive: true });
  onScrollHeader();

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll('a[href="#top"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      if (history.replaceState) {
        history.replaceState(null, "", "#top");
      } else {
        location.hash = "top";
      }
    });
  });

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
      });
    });
  }

  if (!reduceMotion && "IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -8% 0px" }
    );

    reveals.forEach((el, index) => {
      el.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
      revealObserver.observe(el);
    });

    // Failsafe: si un bloqueador/interferencia evita el observer, no dejar todo en opacity 0
    window.setTimeout(() => {
      reveals.forEach((el) => el.classList.add("is-visible"));
    }, 2500);

    const animateCount = (el) => {
      const target = Number(el.dataset.count || "0");
      const duration = 1100;
      const start = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = String(Math.round(target * eased));
        if (progress < 1) requestAnimationFrame(tick);
      };

      requestAnimationFrame(tick);
    };

    const countObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animateCount(entry.target);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach((el) => countObserver.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
    counters.forEach((el) => {
      el.textContent = el.dataset.count || "0";
    });
  }

  // Suave parallax del fondo del hero
  const heroBg = document.querySelector(".hero-bg");
  if (heroBg && !reduceMotion) {
    window.addEventListener(
      "scroll",
      () => {
        const y = Math.min(window.scrollY, 420);
        heroBg.style.transform = `translateY(${y * 0.18}px)`;
      },
      { passive: true }
    );
  }

  const lightbox = document.querySelector("#lightbox");
  const lightboxImg = document.querySelector(".lightbox-img");
  const lightboxClose = document.querySelector(".lightbox-close");

  const openLightbox = (src, alt) => {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = alt || "";
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    if (!lightbox || !lightboxImg) return;
    lightbox.hidden = true;
    lightboxImg.removeAttribute("src");
    document.body.style.overflow = "";
  };

  document.querySelectorAll("[data-lightbox]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const img = btn.querySelector("img");
      openLightbox(btn.dataset.lightbox, img?.alt);
    });
  });

  lightboxClose?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });
})();
