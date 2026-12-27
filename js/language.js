/* =========================================================
   SISTEMA DE IDIOMAS
   PT-BR / EN / ES
   ========================================================= */

const translations = {

    /* =====================================================
       PORTUGUÊS
    ===================================================== */

    pt: {

       nav_about:
        "Sobre",

       nav_skills:
          "Competências",

       nav_career:
           "Carreira",

       nav_impact:
           "Impacto",

       nav_cases:
           "Cases",

        nav_education:
           "Formação",

        nav_projects:
           "Projetos",
       
        nav_contact:
            "Contato",

        hero_role:
            "Analista de Sistemas",

        hero_title:
            "Analista de Sistemas",

        hero_description:
            "Analista de Sistemas com experiência em ERP, SQL Server, análise e tratamento de dados e homologação, respaldado por mais de 20 anos em Suporte Técnico em TI, formado em Tecnologia em Processamento de Dados (2004) e pós-graduado em IA e Machine Learning (2026).",

       btn_contact:
            "Vamos conversar",

       profile_years:
            "Anos de experiência em TI",

       profile_erp:
            "Sistemas, dados e análise",

       profile_systems_title:
            "Sistemas",

       profile_systems_description:
            "Suporte técnico e evolução",

       about_label:
            "SOBRE",

       about_title:
            "Perfil Profissional",

       about_description_1:
            "Analista de Sistemas com 2 anos e 6 meses de experiência atuando com ERP, Microsoft SQL Server (SSMS), análise e tratamento de dados, homologação, documentação funcional e apoio ao desenvolvimento.",

       about_description_2:
            "Mais de 20 anos de experiência em TI, suporte técnico a ambientes corporativos, infraestrutura, sistemas de varejo/PDV/TEF (TOTVS, Linx, CliSiTef), gestão de chamados (Movidesk, Salesforce), Notion e ITIL.",

       about_description_3:
            "Pós-graduado em Inteligência Artificial e Machine Learning (2026), com base acadêmica em Java e estudos aplicados em Python, Git/GitHub e ferramentas de IA (ChatGPT, Microsoft Copilot, GitHub Copilot, Google Gemini e Google NotebookLM).",

        skills_label:
            "COMPETÊNCIAS",

        skills_title:
            "Conhecimentos e Tecnologias",

       career_label:
            "CARREIRA",

       career_title:
            "Trajetória Profissional",

        career_apolar_title:
            "Analista de Sistemas",

        career_apolar_enterprise:
            "Apolar Imóveis",

        career_apolar_description:
            "Atuação na análise e resolução de incidentes, homologação de sistemas, levantamento e tratamento de dados, desenvolvimento de consultas SQL, documentação funcional e apoio às equipes de desenvolvimento, além de suporte ao ERP (ApolarNet) com análise de inconsistências utilizando SQL Server para identificação de causas e definição de soluções.",

        career_boticario_title:
            "Analista de Suporte Técnico N1",

        career_boticario_enterprise:
            "Premier IT Global Services (Cliente: Grupo Boticário)",

        career_boticario_description:
            "Suporte remoto às lojas, análise e resolução de incidentes em sistemas de PDV, atendimento de chamados e suporte a sistemas e equipamentos relacionados à operação das lojas.",

        career_netnews_title:
            "Analista de Suporte Técnico N2",

        career_netnews_enterprise:
            "Netnews Serviços em Informática",

        career_netnews_description:
            "Diagnóstico e resolução de incidentes de hardware e software, manutenção de computadores e notebooks, instalação e configuração de Windows e aplicações corporativas.",

        career_brf_title:
            "Analista de Suporte Técnico N2",

        career_brf_enterprise:
            "Stefanini IT Solutions (Cliente: BRF S.A.)",

        career_brf_description:
            "Suporte N2 para estações de trabalho e sistemas corporativos, atendimento remoto, preparação de ambientes de testes, criação de imagens Windows, execução de testes e acompanhamento de implantação de softwares e equipamentos.",

        career_premier_title:
            "Analista de Suporte Técnico N3",

        career_premier_enterprise:
            "Premier IT Global Services",

        career_premier_description:
            "Suporte N3 em hardware, software e sistemas operacionais, administração de usuários e permissões no Active Directory, instalação e configuração de equipamentos e aplicações corporativas, além de apoio aos analistas N1 e N2.",

        impact_label:
            "IMPACTO",

        impact_title:
            "Experiência que gera valor",

        impact_experience:
            "Anos de experiência em TI",

        impact_companies:
            "Experiências profissionais",

        impact_erp:
            "Experiência com sistemas corporativos",

        impact_sql:
            "Consultas, análise e tratamento de dados",

        cases_label:
            "CASES",

        cases_title:
            "Cases de Destaque",


        case_incidents_category:
            "ERP (APOLARNET)",

        case_incidents_title:
            "Investigação de Incidentes",

        case_incidents_description:
            "Análise de inconsistências no ERP (ApolarNet) utilizando SQL Server para identificação de causas e definição de soluções.",


        case_data_category:
            "SQL & DADOS",

        case_data_title:
            "Dados para o Negócio",

        case_data_description:
            "Desenvolvimento de consultas e scripts SQL para extração, tratamento e análise de dados, apoiando relatórios e decisões.",


        case_testing_category:
            "HOMOLOGAÇÃO",

        case_testing_title:
            "Validação de Soluções",

        case_testing_description:
            "Preparação de cenários, execução de testes e homologação de correções e novas funcionalidades antes da publicação em produção.",


        case_requirements_category:
            "REQUISITOS",

        case_requirements_title:
            "Comunicação entre Negócio e Dev",

        case_requirements_description:
            "Levantamento de requisitos, registro de evidências e documentação funcional e técnica para direcionamento das demandas às equipes de desenvolvimento.",


        education_label:
            "FORMAÇÃO",

        education_title:
            "Formação e Certificações",

        education_degree:
            "Tecnologia em Processamento de Dados – Graduação",

        education_completion:
            "Conclusão em 2004",

        education_postgraduate:
            "Inteligência Artificial e Machine Learning – Pós-graduação",

        education_postgraduate_status:
            "Conclusão em 2026",

        course_python:
            "Python do Zero a Inteligência Artificial",

        course_sql:
            "SQL para Análise de Dados",

        course_java:
            "Java Completo: POO + Projetos",

       projects_label:
            "PROJETOS",

        projects_title:
            "Projetos Técnicos",

        project_ia_category:
            "PYTHON | SQL SERVER | IA",

        project_ia_title:
            "Analisador Inteligente de Chamados",

        project_ia_subtitle:
            "Projeto Pessoal | Protótipo Funcional",

        project_ia_description:
            "Desenvolvimento de protótipo funcional para análise e classificação inteligente de incidentes de TI, integrando SQL Server, dashboard interativo e Machine Learning.",

        project_ia_features:
            "Dashboard com indicadores operacionais, gráficos, filtros interativos e classificação automática de chamados utilizando Inteligência Artificial.",

        project_view_github:
            "Ver projeto no GitHub",

        project_xml_category:
            "PYTHON | SQL SERVER | AUTOMAÇÃO",

        project_xml_title:
            "Leitor Inteligente de XML Fiscal",

        project_xml_description:
            "Desenvolvimento de protótipo funcional para automação da leitura e análise de documentos XML fiscais, integrando SQL Server, dashboard interativo, identificação de inconsistências, classificação de risco por regras de negócio e geração de relatórios Excel.",

       project_xml_features:
           "Dashboard com indicadores, gráficos e filtros interativos, histórico de importações, análise automatizada de inconsistências e exportação de relatórios Excel.",
       
       contact_label:
            "CONTATO",

        contact_title:
            "Vamos conversar?",

        contact_description:
            "Estou aberto a novas oportunidades e desafios.",

        contact_location:
            "Localização",


        footer_rights:
            "Todos os direitos reservados.",

        footer_developed:
            "Desenvolvido com dedicação."

    },


    /* =====================================================
       INGLÊS
    ===================================================== */

    en: {

        nav_about:
            "About",

        nav_skills:
            "Skills",

        nav_career:
            "Career",

        nav_impact:
            "Impact",

        nav_cases:
            "Cases",

        nav_education:
            "Education",

       nav_projects:
            "Projects",

        nav_contact:
            "Contact",

        hero_role:
            "Systems Analyst",

        hero_title:
            "Systems Analyst",

        hero_description:
            "Systems Analyst with experience in ERP, SQL Server, data analysis and processing, and system testing/homologation, backed by over 20 years in IT Technical Support, holding a degree in Data Processing Technology (2004) and a postgraduate degree in AI and Machine Learning (2026).",

       btn_contact:
            "Let's talk",

       profile_years:
            "Years of IT Experience",

       profile_erp:
            "Systems, Data & Analysis",

       profile_systems_title:
            "Systems",

       profile_systems_description:
            "Technical Support & System Evolution",

       about_label:
            "ABOUT",

       about_title:
            "Professional Profile",

       about_description_1:
            "Systems Analyst with 2 years and 6 months of experience working with ERP, Microsoft SQL Server (SSMS), data analysis and processing, system testing/homologation, functional documentation, and development support.",

       about_description_2:
            "Over 20 years of experience in IT, technical support for corporate environments, infrastructure, retail/POS/EFT systems (TOTVS, Linx, CliSiTef), ticket management (Movidesk, Salesforce), Notion, and ITIL.",

       about_description_3:
            "Postgraduate degree in Artificial Intelligence and Machine Learning (2026), with an academic foundation in Java and applied studies in Python, Git/GitHub, and AI tools (ChatGPT, Microsoft Copilot, GitHub Copilot, Google Gemini, and Google NotebookLM).",

        skills_label:
            "SKILLS",

        skills_title:
            "Knowledge and Technologies",

       career_label:
            "CAREER",

       career_title:
            "Professional Journey",

        career_apolar_title:
            "Systems Analyst",
 
        career_apolar_enterprise:
            "Apolar Real Estate",

        career_apolar_description:
            "Incident analysis and resolution, system testing/homologation, data gathering and processing, SQL query development, functional documentation, and support to development teams, in addition to ERP (ApolarNet) support with inconsistency analysis using SQL Server to identify root causes and define solutions.",

        career_boticario_title:
            "L1 Technical Support Analyst",

        career_boticario_enterprise:
            "Premier IT Global Services (Client: Boticário Group)",

        career_boticario_description:
            "Provided remote support to stores, analyzing and resolving incidents in POS systems, handling support tickets, and providing support for systems and equipment related to store operations.",

        career_netnews_title:
            "L2 Technical Support Analyst",

        career_netnews_enterprise:
            "Netnews IT Services",

        career_netnews_description:
            "Diagnosed and resolved hardware and software incidents, performed computer and notebook maintenance, and installed and configured Windows and corporate applications.",

        career_brf_title:
            "L2 Technical Support Analyst",

        career_brf_enterprise:
            "Stefanini IT Solutions (Client: BRF S.A.)",

        career_brf_description:
            "Provided L2 support for workstations and corporate systems, remote support, test environment preparation, Windows image creation, test execution, and support during software and equipment deployments.",

        career_premier_title:
            "L3 Technical Support Analyst",

        career_premier_enterprise:
            "Premier IT Global Services",

        career_premier_description:
            "Provided L3 support for hardware, software, and operating systems; administered users and permissions in Active Directory; installed and configured corporate equipment and applications; and provided support to L1 and L2 analysts.",

        impact_label:
            "IMPACT",

        impact_title:
            "Experience that creates value",

        impact_experience:
            "Years of IT experience",

        impact_companies:
            "Professional experiences",

        impact_erp:
            "Experience with corporate systems",

        impact_sql:
            "Queries, data analysis and data processing",

        cases_label:
            "CASES",

        cases_title:
            "Featured Cases",


        case_incidents_category:
            "ERP (APOLARNET)",

        case_incidents_title:
            "Incident Investigation",

        case_incidents_description:
            "Analysis of inconsistencies in the ERP (ApolarNet) using SQL Server to identify root causes and define solutions.",


        case_data_category:
            "SQL & DATA",

        case_data_title:
            "Data for Business",

        case_data_description:
            "Development of SQL queries and scripts for data extraction, processing and analysis, supporting reports and business decisions.",


        case_testing_category:
            "SYSTEM VALIDATION",

        case_testing_title:
            "Solution Validation",

        case_testing_description:
            "Preparation of test scenarios, execution of tests, and validation of fixes and new features before production deployment.",


        case_requirements_category:
            "REQUIREMENTS",

        case_requirements_title:
            "Business and Development Communication",

        case_requirements_description:
            "Requirements gathering, evidence recording, and functional and technical documentation to properly direct demands to development teams.",


        education_label:
            "EDUCATION",

        education_title:
            "Education and Certifications",

        education_degree:
            "Data Processing Technology – Bachelor's Degree",

        education_completion:
            "Completed in 2004",

        education_postgraduate:
            "Artificial Intelligence and Machine Learning – Postgraduate Degree",

        education_postgraduate_status:
            "Completed in 2026",

        course_python:
            "Python from Zero to Artificial Intelligence",

        course_sql:
            "SQL for Data Analysis",

        course_java:
            "Complete Java: OOP + Projects",

        projects_label:
            "PROJECTS",

        projects_title:
            "Technical Projects",

        project_ia_category:
            "PYTHON | SQL SERVER | AI",

        project_ia_title:
            "Intelligent IT Ticket Analyzer",

        project_ia_subtitle:
            "Personal Project | Functional Prototype",

        project_ia_description:
            "Development of a functional prototype for intelligent IT incident analysis and classification, integrating SQL Server, an interactive dashboard, and Machine Learning.",

        project_ia_features:
            "Interactive dashboard featuring operational indicators, charts, filters, and automated ticket classification using Artificial Intelligence.",

        project_view_github:
            "View project on GitHub",
       
        project_xml_category:
            "PYTHON | SQL SERVER | AUTOMATION",

        project_xml_title:
            "Intelligent Fiscal XML Reader",

       project_xml_description:
            "Developed a functional prototype to automate the processing and analysis of fiscal XML documents, integrating SQL Server, an interactive dashboard, inconsistency detection, rule-based risk classification, and Excel report generation.",

       project_xml_features:
           "Interactive dashboard featuring indicators, charts, and filters, import history, automated inconsistency analysis, and Excel report export.",
       
       contact_label:
            "CONTACT",

       contact_title:
           "Let's talk?",

       contact_description:
           "I am open to new opportunities and challenges.",

       contact_location:
           "Location",


       footer_rights:
           "All rights reserved.",

       footer_developed:
           "Developed with dedication."

    },


    /* =====================================================
       ESPANHOL
    ===================================================== */

    es: {

        nav_about:
            "Sobre mí",

        nav_skills:
            "Competencias",

        nav_career:
            "Trayectoria",

        nav_impact:
            "Impacto",

        nav_cases:
            "Casos",

        nav_education:
            "Formación",

        nav_projects:
            "Proyectos",
       
        nav_contact:
            "Contacto",

        hero_role:
            "Analista de Sistemas",

        hero_title:
            "Analista de Sistemas",

        hero_description:
            "Analista de Sistemas con experiencia en ERP, SQL Server, análisis y tratamiento de datos y homologación, respaldado por más de 20 años en Soporte Técnico de TI, graduado en Tecnología en Procesamiento de Datos (2004) y posgrado en IA y Machine Learning (2026).",

       btn_contact:
            "Hablemos",

       profile_years:
            "Años de Experiencia en TI",

       profile_erp:
            "Sistemas, Datos y Análisis",

       profile_systems_title:
            "Sistemas",

       profile_systems_description:
            "Soporte Técnico y Evolución de Sistemas",

       about_label:
            "SOBRE MÍ",

       about_title:
            "Perfil Profesional",

       about_description_1:
            "Analista de Sistemas con 2 años y 6 meses de experiencia trabajando con ERP, Microsoft SQL Server (SSMS), análisis y tratamiento de datos, homologación de sistemas, documentación funcional y apoyo al desarrollo.",

       about_description_2:
            "Más de 20 años de experiencia en TI, soporte técnico a entornos corporativos, infraestructura, sistemas de retail/PDV/TEF (TOTVS, Linx, CliSiTef), gestión de tickets (Movidesk, Salesforce), Notion e ITIL.",

       about_description_3:
            "Posgrado en Inteligencia Artificial y Machine Learning (2026), con base académica en Java y estudios aplicados en Python, Git/GitHub y herramientas de IA (ChatGPT, Microsoft Copilot, GitHub Copilot, Google Gemini y Google NotebookLM).",

        skills_label:
            "COMPETENCIAS",

        skills_title:
            "Conocimientos y Tecnologías",

       career_label:
            "CARRERA",

       career_title:
            "Trayectoria Profesional",

        career_apolar_title:
            "Analista de Sistemas",
 
        career_apolar_enterprise:
            "Apolar Inmobiliaria",

        career_apolar_description:
            "Análisis y resolución de incidentes, homologación de sistemas, levantamiento y tratamiento de datos, desarrollo de consultas SQL, documentación funcional y apoyo a los equipos de desarrollo, además de soporte al ERP (ApolarNet) con análisis de inconsistencias utilizando SQL Server para identificar causas y definir soluciones.",

        career_boticario_title:
            "Analista de Soporte Técnico N1",

        career_boticario_enterprise:
            "Premier IT Global Services (Cliente: Grupo Boticário)",

        career_boticario_description:
            "Soporte remoto a las tiendas, análisis y resolución de incidentes en sistemas de TPV, gestión de tickets y soporte a sistemas y equipos relacionados con la operación de las tiendas.",

        career_netnews_title:
            "Analista de Soporte Técnico N2",

        career_netnews_enterprise:
            "Netnews Servicios Informáticos",

        career_netnews_description:
            "Diagnóstico y resolución de incidentes de hardware y software, mantenimiento de computadoras y notebooks, instalación y configuración de Windows y aplicaciones corporativas.",

        career_brf_title:
            "Analista de Soporte Técnico N2",

        career_brf_enterprise:
            "Stefanini IT Solutions (Cliente: BRF S.A.)",

        career_brf_description:
            "Soporte N2 para estaciones de trabajo y sistemas corporativos, atención remota, preparación de entornos de prueba, creación de imágenes de Windows, ejecución de pruebas y seguimiento de la implementación de software y equipos.",

        career_premier_title:
            "Analista de Soporte Técnico N3",

        career_premier_enterprise:
            "Premier IT Global Services",

        career_premier_description:
            "Soporte N3 en hardware, software y sistemas operativos, administración de usuarios y permisos en Active Directory, instalación y configuración de equipos y aplicaciones corporativas, además de apoyo a los analistas N1 y N2.",

        impact_label:
            "IMPACTO",

        impact_title:
            "Experiencia que genera valor",

        impact_experience:
            "Años de experiencia en TI",

        impact_companies:
            "Experiencias profesionales",

        impact_erp:
            "Experiencia con sistemas corporativos",

        impact_sql:
            "Consultas, análisis y tratamiento de datos",

        cases_label:
            "CASOS",

        cases_title:
            "Casos Destacados",


        case_incidents_category:
            "ERP (APOLARNET)",

        case_incidents_title:
            "Investigación de Incidentes",

        case_incidents_description:
            "Análisis de inconsistencias en el ERP (ApolarNet) utilizando SQL Server para identificar las causas y definir soluciones.",


        case_data_category:
            "SQL Y DATOS",

        case_data_title:
            "Datos para el Negocio",

        case_data_description:
            "Desarrollo de consultas y scripts SQL para extracción, tratamiento y análisis de datos, apoyando informes y decisiones de negocio.",


        case_testing_category:
            "HOMOLOGACIÓN",

        case_testing_title:
            "Validación de Soluciones",

        case_testing_description:
            "Preparación de escenarios, ejecución de pruebas y homologación de correcciones y nuevas funcionalidades antes de su publicación en producción.",


        case_requirements_category:
            "REQUISITOS",

        case_requirements_title:
            "Comunicación entre Negocio y Desarrollo",

        case_requirements_description:
            "Levantamiento de requisitos, registro de evidencias y documentación funcional y técnica para orientar las demandas a los equipos de desarrollo.",


        education_label:
            "FORMACIÓN",

        education_title:
            "Formación y Certificaciones",

        education_degree:
            "Tecnología en Procesamiento de Datos – Grado Universitario",

        education_completion:
            "Finalización en 2004",

        education_postgraduate:
            "Inteligencia Artificial y Machine Learning – Posgrado",

        education_postgraduate_status:
            "Finalización en 2026",
        course_python:
            "Python desde Cero hasta Inteligencia Artificial",

        course_sql:
            "SQL para Análisis de Datos",

        course_java:
            "Java Completo: POO + Proyectos",

        projects_label:
            "PROYECTOS",

        projects_title:
            "Proyectos Técnicos",

        project_ia_category:
            "PYTHON | SQL SERVER | IA",

        project_ia_title:
            "Analizador Inteligente de Incidencias",

        project_ia_subtitle:
            "Proyecto Personal | Prototipo Funcional",

        project_ia_description:
            "Desarrollo de un prototipo funcional para el análisis y la clasificación inteligente de incidencias de TI, integrando SQL Server, un dashboard interactivo y Machine Learning.",

        project_ia_features:
            "Dashboard con indicadores operativos, gráficos, filtros interactivos y clasificación automática de incidencias mediante Inteligencia Artificial.",

        project_view_github:
            "Ver proyecto en GitHub",    

        project_xml_category:
            "PYTHON | SQL SERVER | AUTOMATIZACIÓN",

        project_xml_title:
            "Lector Inteligente de XML Fiscal",

        project_xml_description: 
            "Desarrollo de un prototipo funcional para automatizar la lectura y el análisis de documentos XML fiscales, integrando SQL Server, un panel interactivo, detección de inconsistencias, clasificación de riesgos basada en reglas de negocio y generación de informes Excel.",

        project_xml_features:
            "Panel interactivo con indicadores, gráficos y filtros, historial de importaciones, análisis automatizado de inconsistencias y exportación de informes Excel.",
       
        contact_label:
             "CONTACTO",

        contact_title:
            "¿Hablamos?",

        contact_description:
            "Estoy abierto a nuevas oportunidades y desafíos.",

        contact_location:
            "Ubicación",


        footer_rights:
            "Todos los derechos reservados.",

        footer_developed:
            "Desarrollado con dedicación."

    }

};


/* =========================================================
   IDIOMA ATUAL
   ========================================================= */

let currentLanguage = "pt";


/* =========================================================
   APLICAR TRADUÇÃO
   ========================================================= */

function applyLanguage(language) {

    if (!translations[language]) {
        return;
    }


    currentLanguage = language;


    /*
     * Procura todos os elementos que possuem
     * data-i18n no HTML.
     */

    const elements =
        document.querySelectorAll("[data-i18n]");


    elements.forEach(element => {

        const key =
            element.getAttribute("data-i18n");


        if (
            translations[language][key] !== undefined
        ) {

            element.textContent =
                translations[language][key];

        }

    });


    /* =====================================================
       ATUALIZA BOTÕES DE IDIOMA
    ===================================================== */

    const languageButtons =
        document.querySelectorAll(
            ".language-button"
        );


    languageButtons.forEach(button => {

        const buttonLanguage =
            button.getAttribute("data-lang");


        button.classList.toggle(
            "active",
            buttonLanguage === language
        );

    });


    /* =====================================================
       ATUALIZA O ATRIBUTO LANG DO HTML
    ===================================================== */

    document.documentElement.lang =
        language === "pt"
            ? "pt-BR"
            : language;


    /*
     * Guarda o idioma escolhido.
     * Assim, se a página for atualizada,
     * podemos recuperar a escolha.
     */

    localStorage.setItem(
        "portfolioLanguage",
        language
    );

}


/* =========================================================
   EVENTOS DOS BOTÕES
   ========================================================= */

function setupLanguageSelector() {

    const languageButtons =
        document.querySelectorAll(
            ".language-button"
        );


    languageButtons.forEach(button => {

        button.addEventListener(
            "click",
            () => {

                const language =
                    button.getAttribute("data-lang");


                applyLanguage(language);

            }
        );

    });

}


/* =========================================================
   INICIALIZAÇÃO
   ========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        setupLanguageSelector();


        /*
         * Recupera o idioma salvo.
         * Se não existir, usa português.
         */

        const savedLanguage =
            localStorage.getItem(
                "portfolioLanguage"
            );


        if (
            savedLanguage &&
            translations[savedLanguage]
        ) {

            applyLanguage(savedLanguage);

        } else {

            applyLanguage("pt");

        }

    }
);
