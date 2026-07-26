(() => {
  document.documentElement.classList.add("enhanced");

  const I18N = {
    en: {
      "nav.about": "About",
      "nav.projects": "Projects",
      "nav.experience": "Industries",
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
      "p1.title": "Large-scale operations efficiency platform",
      "p1.desc": "Enterprise platform to measure and improve operational efficiency: architecture, delivery, and production rollout with .NET, APIs, and cloud-ready services.",
      "p2.title": "Code review & CI/CD automation",
      "p2.desc": "Automation of code review gates and CI/CD pipelines (Azure DevOps, Docker, Container Apps, Key Vault) to speed releases and harden quality.",
      "p14.title": "Enterprise business management platform",
      "p14.desc": "Multi-module business management platform for an enterprise client: workflows, production support, and delivery leadership across estimation and architecture.",
      "p15.title": "Test plan & QA estimation control",
      "p15.desc": "System to control and estimate test plans and QA effort — visibility of coverage, load, and delivery risk before go-live.",
      "p16.title": "Bugs & issues control with CI/CD",
      "p16.desc": "Bug and issue management integrated with CI/CD: track defects from discovery to release gates with clearer ownership and fewer escapes.",
      "p17.title": "Microservices & cloud infrastructure",
      "p17.desc": "Microservices design and cloud infrastructure on Azure: scalable services, secure configuration, and production-ready environments.",
      "tag.ops": "Operations",
      "tag.enterprise": "Enterprise",
      "tag.codereview": "Code review",
      "tag.testplan": "Test plan",
      "tag.bugs": "Bugs",
      "tag.issues": "Issues",
      "tag.microservices": "Microservices",
      "p3.title": "BI for purchasing decisions on implements",
      "p3.desc": "Data-analysis BI on SAP HANA for purchasing decisions on implements and expenses, with live filters for category, dates, price, currency (USD/CRC), service type, and provider.",
      "preview.hint": "View preview",
      "demo.open": "Try interactive demo",
      "p4.title": "Faster warehouse exit tickets",
      "p4.desc": "Digital workflow to speed up article exit tickets: the employee requests equipment or materials, the manager approves, and the warehouse dispatches with end-to-end traceability.",
      "p5.title": "Warehouse inventory Android app (Kotlin)",
      "p5.desc": "Mobile inventory manager for warehouse entries and exits: barcode scans are stored in a local queue and then processed into the central system — fewer data-entry errors (~60%) and full traceability.",
      "p6.title": "Live income & expense control dashboard",
      "p6.desc": "Live-view dashboard for income and expense control, plus dynamic multi-filter BI and a drag-and-drop report builder fed by live SQL — print or export when needed.",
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
      "p10.title": "Medical appointments & clinical follow-up",
      "p10.desc": "Scheduling and medical follow-up for employees: appointments, visit history, and clinical tracking tied to the plant workforce.",
      "p11.title": "Purchase orders & work orders",
      "p11.desc": "End-to-end management of purchase orders and work orders: request, approval, execution, and cost visibility for plant operations.",
      "tag.healthcare": "Healthcare",
      "tag.scheduling": "Scheduling",
      "tag.followup": "Follow-up",
      "tag.purchasing": "Purchasing",
      "p12.title": "Security & perimeter management",
      "p12.desc": "System to manage site security and perimeter controls: access, incidents, and operational visibility for plant protection.",
      "p13.title": "Email automation & digital invoices",
      "p13.desc": "Automation of transactional emails and digital invoice delivery — less manual work, fewer delays, and a clearer paper trail.",
      "tag.security": "Security",
      "tag.perimeter": "Perimeter",
      "tag.access": "Access",
      "tag.email": "E-mail",
      "tag.invoices": "Invoices",
      "p7.title": "Production-line quality app (Java)",
      "p7.desc": "Android app for line supervisors: build the day's team in working order, review each worker's output, and log minor or serious defects — with a per-worker traffic light and alerts after repeated serious errors.",
      "tag.quality": "Quality",
      "tag.performance": "Performance",
      "tag.inventory": "Inventory",
      "tag.traceability": "Traceability",
      "exp.label": "Industries",
      "exp.title": "What I've owned by industry",
      "exp.intro": "Years in each domain and the responsibilities I carried — so you can see the kind of problems I already know how to solve.",
      "ind.years": "years",
      "ind.year": "year",
      "ind.food": "Food manufacturing · aquaculture",
      "ind.software": "Software · enterprise solutions",
      "ind.agro": "Agro-industry · manufacturing",
      "ind.sw.role": "As Mid / Semi-Sr Tech Lead",
      "ind.food.role": "From Software Developer to Software Analyst",
      "ind.agro.role": "As IT Supervisor",
      "ind.projects": "projects delivered",
      "ind.sw.b1": "Lead large-scale operations platforms and enterprise business management delivery.",
      "ind.sw.b2": "Automate code review gates and CI/CD pipelines for faster, safer releases.",
      "ind.sw.b3": "Control test-plan / QA estimation and bugs-issues flow integrated with CI/CD.",
      "ind.sw.b4": "Design microservices and cloud infrastructure on Azure for production scale.",
      "ind.food.b1": "Two Android apps: warehouse inventory and production-line quality.",
      "ind.food.b2": "Fuel management, purchase/work orders, and payroll with ERP integration.",
      "ind.food.b3": "Medical appointments and clinical follow-up for the workforce.",
      "ind.food.b4": "Live income & expense control dashboard with SQL-backed BI and reports.",
      "ind.food.b5": "Measurable impact: ~50% less report time · ~60% fewer data-entry errors · ~30% more ops efficiency.",
      "ind.agro.b1": "Security and perimeter management for the plant site.",
      "ind.agro.b2": "Faster digital exit tickets for articles leaving the warehouse.",
      "ind.agro.b3": "Automated e-mails and digital invoice delivery.",
      "ind.agro.b4": "Purchasing BI for implements that improved decisions ~40%.",
      "ind.agro.b5": "Four production projects in under a year — density over tenure.",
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
      "metric.l1": "years building software",
      "metric.l2": "enterprise projects delivered",
      "metric.l3": "industries: software, agro & manufacturing",
      "metric.l4": "% less time on key reports",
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
      "nav.experience": "Industrias",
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
      "p1.title": "Plataforma de eficiencia operativa a gran escala",
      "p1.desc": "Plataforma empresarial para medir y mejorar la eficiencia operativa: arquitectura, entrega y salida a producción con .NET, APIs y servicios listos para la nube.",
      "p2.title": "Automatización de code review y CI/CD",
      "p2.desc": "Automatización de gates de code review y pipelines CI/CD (Azure DevOps, Docker, Container Apps, Key Vault) para acelerar releases y endurecer la calidad.",
      "p14.title": "Plataforma de gestión empresarial",
      "p14.desc": "Plataforma multi-módulo de gestión de negocio para un cliente empresarial: flujos, soporte en producción y liderazgo de entrega en estimación y arquitectura.",
      "p15.title": "Control y estimación de test plan y QA",
      "p15.desc": "Sistema para controlar y estimar planes de prueba y esfuerzo de QA — visibilidad de cobertura, carga y riesgo de entrega antes del go-live.",
      "p16.title": "Control de bugs e issues con CI/CD",
      "p16.desc": "Gestión de bugs e issues integrada con CI/CD: seguimiento de defectos desde el hallazgo hasta los gates de release, con mejor ownership y menos escapes.",
      "p17.title": "Microservicios e infraestructura en la nube",
      "p17.desc": "Diseño de microservicios e infraestructura cloud en Azure: servicios escalables, configuración segura y ambientes listos para producción.",
      "tag.ops": "Operaciones",
      "tag.enterprise": "Empresarial",
      "tag.codereview": "Code review",
      "tag.testplan": "Test plan",
      "tag.bugs": "Bugs",
      "tag.issues": "Issues",
      "tag.microservices": "Microservicios",
      "p3.title": "BI para decisiones de compra de implementos",
      "p3.desc": "BI de análisis de datos sobre SAP HANA para decisiones de compra de implementos y gastos, con filtros en vivo por categoría, fechas, precio, moneda (USD/CRC), tipo de servicio y proveedor.",
      "preview.hint": "Ver preview",
      "demo.open": "Probar demo interactiva",
      "p4.title": "Agilización de boletas de salida de artículos",
      "p4.desc": "Flujo digital para agilizar boletas de salida de artículos: el colaborador solicita equipo o material, la jefatura aprueba y bodega despacha con trazabilidad de punta a punta.",
      "p5.title": "App Android de inventario de bodega (Kotlin)",
      "p5.desc": "Gestor móvil de inventario para ingresos y salidas de bodega: las lecturas de códigos de barras se guardan en una cola local y luego se procesan hacia el sistema central — menos errores de digitación (~60%) y trazabilidad completa.",
      "p6.title": "Dashboard live de control de ingresos y egresos",
      "p6.desc": "Dashboard en vivo para control de ingresos y egresos, más BI con multifiltros y un constructor de reportes por arrastre alimentado por SQL en vivo — impresión o exportación cuando haga falta.",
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
      "p10.title": "Citas médicas y seguimiento clínico",
      "p10.desc": "Agenda y seguimiento médico de colaboradores: citas, historial de visitas y control clínico ligado a la plantilla de la planta.",
      "p11.title": "Órdenes de compra y órdenes de trabajo",
      "p11.desc": "Gestión de punta a punta de órdenes de compra y órdenes de trabajo: solicitud, aprobación, ejecución y visibilidad de costos para la operación de planta.",
      "tag.healthcare": "Salud",
      "tag.scheduling": "Citas",
      "tag.followup": "Seguimiento",
      "tag.purchasing": "Compras",
      "p12.title": "Gestión de seguridad y perímetro",
      "p12.desc": "Sistema para gestionar la seguridad del sitio y el control perimetral: accesos, incidentes y visibilidad operativa para proteger la planta.",
      "p13.title": "Automatización de correos y facturas digitales",
      "p13.desc": "Automatización de correos transaccionales y entrega de facturas digitales — menos trabajo manual, menos demoras y mejor trazabilidad.",
      "tag.security": "Seguridad",
      "tag.perimeter": "Perímetro",
      "tag.access": "Accesos",
      "tag.email": "Correo",
      "tag.invoices": "Facturas",
      "p7.title": "App de calidad en línea de producción (Java)",
      "p7.desc": "App Android para jefaturas de línea: arma el equipo del día en orden de trabajo, revisa el producto de cada colaborador y registra errores menores o graves — con semáforo por colaborador y alertas al acumular errores graves.",
      "tag.quality": "Calidad",
      "tag.performance": "Desempeño",
      "tag.inventory": "Inventario",
      "tag.traceability": "Trazabilidad",
      "exp.label": "Industrias",
      "exp.title": "Lo que he asumido por industria",
      "exp.intro": "Años en cada dominio y las responsabilidades que cargué — para que veas el tipo de problemas que ya sé resolver.",
      "ind.years": "años",
      "ind.year": "año",
      "ind.food": "Manufactura alimentaria · acuicultura",
      "ind.software": "Software · soluciones empresariales",
      "ind.agro": "Agroindustria · manufactura",
      "ind.sw.role": "Como Mid / Semi-Sr Tech Lead",
      "ind.food.role": "De Desarrollador de Software a Analista de Software",
      "ind.agro.role": "Como Supervisor de TI",
      "ind.projects": "proyectos entregados",
      "ind.sw.b1": "Lidero plataformas de operaciones a gran escala y gestión empresarial.",
      "ind.sw.b2": "Automatizo gates de code review y pipelines CI/CD para releases más rápidos y seguros.",
      "ind.sw.b3": "Controlo estimación de test plan / QA y el flujo de bugs-issues integrado con CI/CD.",
      "ind.sw.b4": "Diseño microservicios e infraestructura cloud en Azure a escala de producción.",
      "ind.food.b1": "Dos apps Android: inventario de bodega y calidad en línea de producción.",
      "ind.food.b2": "Gestión de combustible, órdenes de compra/trabajo y nómina con integración ERP.",
      "ind.food.b3": "Citas médicas y seguimiento clínico para la plantilla.",
      "ind.food.b4": "Dashboard live de ingresos y egresos con BI y reportes sobre SQL.",
      "ind.food.b5": "Impacto medible: ~50% menos tiempo en reportes · ~60% menos errores de digitación · ~30% más eficiencia operativa.",
      "ind.agro.b1": "Gestión de seguridad y perímetro de la planta.",
      "ind.agro.b2": "Agilización digital de boletas de salida de artículos de bodega.",
      "ind.agro.b3": "Automatización de correos electrónicos y facturas digitales.",
      "ind.agro.b4": "BI de compras de implementos que mejoró ~40% las decisiones.",
      "ind.agro.b5": "Cuatro proyectos en producción en menos de un año — densidad sobre antigüedad.",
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
      "metric.l1": "años construyendo software",
      "metric.l2": "proyectos empresariales entregados",
      "metric.l3": "industrias: software, agro y manufactura",
      "metric.l4": "% menos tiempo en reportes clave",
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
      "nav.experience": "Indústrias",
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
      "p1.title": "Plataforma de eficiência operacional em grande escala",
      "p1.desc": "Plataforma corporativa para medir e melhorar a eficiência operacional: arquitetura, entrega e go-live com .NET, APIs e serviços prontos para a nuvem.",
      "p2.title": "Automação de code review e CI/CD",
      "p2.desc": "Automação de gates de code review e pipelines CI/CD (Azure DevOps, Docker, Container Apps, Key Vault) para acelerar releases e reforçar a qualidade.",
      "p14.title": "Plataforma de gestão empresarial",
      "p14.desc": "Plataforma multi-módulo de gestão de negócio para um cliente corporativo: fluxos, suporte em produção e liderança de entrega em estimativa e arquitetura.",
      "p15.title": "Controle e estimativa de test plan e QA",
      "p15.desc": "Sistema para controlar e estimar planos de teste e esforço de QA — visibilidade de cobertura, carga e risco de entrega antes do go-live.",
      "p16.title": "Controle de bugs e issues com CI/CD",
      "p16.desc": "Gestão de bugs e issues integrada ao CI/CD: acompanhamento de defeitos da descoberta aos gates de release, com melhor ownership e menos escapes.",
      "p17.title": "Microsserviços e infraestrutura na nuvem",
      "p17.desc": "Design de microsserviços e infraestrutura cloud no Azure: serviços escaláveis, configuração segura e ambientes prontos para produção.",
      "tag.ops": "Operações",
      "tag.enterprise": "Corporativo",
      "tag.codereview": "Code review",
      "tag.testplan": "Test plan",
      "tag.bugs": "Bugs",
      "tag.issues": "Issues",
      "tag.microservices": "Microsserviços",
      "p3.title": "BI para decisões de compra de implementos",
      "p3.desc": "BI de análise de dados sobre SAP HANA para decisões de compra de implementos e gastos, com filtros ao vivo por categoria, datas, preço, moeda (USD/CRC), tipo de serviço e fornecedor.",
      "preview.hint": "Ver preview",
      "demo.open": "Testar demo interativa",
      "p4.title": "Agilização de boletas de saída de artigos",
      "p4.desc": "Fluxo digital para agilizar boletas de saída de artigos: o colaborador solicita equipamento ou material, a chefia aprova e o armazém despacha com rastreabilidade de ponta a ponta.",
      "p5.title": "App Android de inventário de armazém (Kotlin)",
      "p5.desc": "Gestor móvel de inventário para entradas e saídas do armazém: as leituras de código de barras ficam em uma fila local e depois são processadas no sistema central — menos erros de digitação (~60%) e rastreabilidade completa.",
      "p6.title": "Dashboard live de controle de receitas e despesas",
      "p6.desc": "Dashboard ao vivo para controle de receitas e despesas, mais BI com multifiltros e um construtor de relatórios por arraste alimentado por SQL ao vivo — impressão ou exportação quando precisar.",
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
      "p10.title": "Consultas médicas e acompanhamento clínico",
      "p10.desc": "Agendamento e acompanhamento médico de colaboradores: consultas, histórico de visitas e controle clínico ligado ao quadro da planta.",
      "p11.title": "Ordens de compra e ordens de serviço",
      "p11.desc": "Gestão de ponta a ponta de ordens de compra e ordens de serviço: solicitação, aprovação, execução e visibilidade de custos para a operação da planta.",
      "tag.healthcare": "Saúde",
      "tag.scheduling": "Agendamento",
      "tag.followup": "Acompanhamento",
      "tag.purchasing": "Compras",
      "p12.title": "Gestão de segurança e perímetro",
      "p12.desc": "Sistema para gerir a segurança do site e o controle perimetral: acessos, incidentes e visibilidade operacional para proteger a planta.",
      "p13.title": "Automação de e-mails e notas fiscais digitais",
      "p13.desc": "Automação de e-mails transacionais e entrega de notas fiscais digitais — menos trabalho manual, menos atrasos e melhor rastreabilidade.",
      "tag.security": "Segurança",
      "tag.perimeter": "Perímetro",
      "tag.access": "Acessos",
      "tag.email": "E-mail",
      "tag.invoices": "Notas fiscais",
      "p7.title": "App de qualidade na linha de produção (Java)",
      "p7.desc": "App Android para supervisores de linha: monte a equipe do dia na ordem de trabalho, revise o produto de cada colaborador e registre erros menores ou graves — com semáforo por colaborador e alertas ao acumular erros graves.",
      "tag.quality": "Qualidade",
      "tag.performance": "Desempenho",
      "tag.inventory": "Inventário",
      "tag.traceability": "Rastreabilidade",
      "exp.label": "Indústrias",
      "exp.title": "O que assumi por indústria",
      "exp.intro": "Anos em cada domínio e as responsabilidades que carreguei — para você ver o tipo de problema que já sei resolver.",
      "ind.years": "anos",
      "ind.year": "ano",
      "ind.food": "Manufatura alimentícia · aquicultura",
      "ind.software": "Software · soluções corporativas",
      "ind.agro": "Agroindústria · manufatura",
      "ind.sw.role": "Como Mid / Semi-Sr Tech Lead",
      "ind.food.role": "De Desenvolvedor de Software a Analista de Software",
      "ind.agro.role": "Como Supervisor de TI",
      "ind.projects": "projetos entregues",
      "ind.sw.b1": "Lidero plataformas de operações em grande escala e gestão empresarial.",
      "ind.sw.b2": "Automatizo gates de code review e pipelines CI/CD para releases mais rápidos e seguros.",
      "ind.sw.b3": "Controlo estimativa de test plan / QA e o fluxo de bugs-issues integrado ao CI/CD.",
      "ind.sw.b4": "Desenho microsserviços e infraestrutura cloud no Azure em escala de produção.",
      "ind.food.b1": "Dois apps Android: inventário de armazém e qualidade na linha de produção.",
      "ind.food.b2": "Gestão de combustível, ordens de compra/serviço e folha com integração ERP.",
      "ind.food.b3": "Consultas médicas e acompanhamento clínico para o quadro.",
      "ind.food.b4": "Dashboard live de receitas e despesas com BI e relatórios sobre SQL.",
      "ind.food.b5": "Impacto mensurável: ~50% menos tempo em relatórios · ~60% menos erros de digitação · ~30% mais eficiência operacional.",
      "ind.agro.b1": "Gestão de segurança e perímetro da planta.",
      "ind.agro.b2": "Agilização digital de boletas de saída de artigos do armazém.",
      "ind.agro.b3": "Automação de e-mails e entrega de notas fiscais digitais.",
      "ind.agro.b4": "BI de compras de implementos que melhorou ~40% as decisões.",
      "ind.agro.b5": "Quatro projetos em produção em menos de um ano — densidade acima de tempo de casa.",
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
      "metric.l1": "anos construindo software",
      "metric.l2": "projetos corporativos entregues",
      "metric.l3": "indústrias: software, agro e manufatura",
      "metric.l4": "% menos tempo em relatórios-chave",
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
  const counters = document.querySelectorAll("[data-metric]");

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

  const metricTarget = (el) => Number(el.dataset.metric || el.textContent || "0");

  const setMetricValue = (el) => {
    el.textContent = String(metricTarget(el));
    el.dataset.metricDone = "1";
  };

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

    const animateMetric = (el) => {
      if (el.dataset.metricDone === "1") return;
      el.dataset.metricDone = "1";

      const target = metricTarget(el);
      const duration = 1100;
      const start = performance.now();
      el.textContent = "0";

      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = String(Math.round(target * eased));
        if (progress < 1) requestAnimationFrame(tick);
      };

      requestAnimationFrame(tick);
    };

    const metricObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animateMetric(entry.target);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.2, rootMargin: "0px 0px -5% 0px" }
    );

    counters.forEach((el) => metricObserver.observe(el));

    // Failsafe: adblock / observer raro — mostrar valor final
    window.setTimeout(() => {
      counters.forEach((el) => {
        if (el.dataset.metricDone !== "1") setMetricValue(el);
      });
    }, 2200);
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
    counters.forEach(setMetricValue);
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
