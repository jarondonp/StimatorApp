export type Language = 'en' | 'es' | 'pt';

export interface Dictionary {
    nav: {
        projects: string;
        catalog: string;
        estimations: string;
        settings: string;
        logout: string;
        help: string;
    };
    dashboard: {
        title: string;
        welcome: string;
        subtitle: string;
        stats: {
            activeProjects: string;
            topActivitiesTitle: string;
            topActivitiesEmpty: string;
            uses: string;
            fpTotal: string;
            emptySubtitle: string;
            totalEffort: string;
            totalSize: string;
            avgProjectSize: string;
            effortDistribution: string;
            projectSizing: string;
        };
        newProject: string;
    };
    estimations: {
        title: string;
        subtitle: string;
        newProject: string;
        estimateBtn: string;
        loading: string;
        table: {
            code: string;
            name: string;
            client: string;
            updated: string;
            actions: string;
            delete: string;
        };
    };
    createProject: {
        title: string;
        subtitle: string;
        back: string;
        details: string;
        detailsSub: string;
        fields: {
            client: string;
            clientPlaceholder: string;
            name: string;
            namePlaceholder: string;
            code: string;
            codePlaceholder: string;
            scope: string;
            scopePlaceholder: string;
        };
        cancel: string;
        submit: string;
    };
    workspace: {
        title: string;
        pdr: string;
        risk: string;
        p50: string;
        p80: string;
        table: {
            item: string;
            action: string;
            seniority: string;
            qty: string;
            complexity: string;
            size: string;
            optimistic: string;
            probable: string;
            pessimistic: string;
            justification: string;
        };
        actions: {
            new: string;
            modify: string;
            delete: string;
        };
        seniority: {
            junior: string;
            mid: string;
            senior: string;
        };
        complexity: {
            low: string;
            medium: string;
            high: string;
            veryHigh: string;
        };
        addLine: string;
        loading: string;
        phases: {
            title: string;
            analysis: string;
            design: string;
            build: string;
            test: string;
            deploy: string;
        };
        report: {
            btnTitle: string;
            modalTitle: string;
            copyBtn: string;
            copiedBtn: string;
            downloadBtn: string;
            closeBtn: string;
            summary: string;
            details: string;
            noJustification: string;
        };
    };
    catalog: {
        badge: string;
        breadcrumb: string;
        title: string;
        subtitle: string;
        activeItems: string;
        newComponent: string;
        searchPlaceholder: string;
        filterBy: string;
        allCategories: string;
        table: {
            details: string;
            infrastructure: string;
            size: string;
            complexity: string;
            actions: string;
        };
        categories: {
            ui: string;
            api: string;
            db: string;
            integration: string;
            process: string;
            devops: string;
            general: string;
        };
        complexity: {
            low: string;
            medium: string;
            high: string;
            standard: string;
        };
        emptyState: {
            title: string;
            subtitle: string;
            clearBtn: string;
        };
        footer: {
            designed: string;
            compliant: string;
        };
        modal: {
            editTitle: string;
            editSubtitle: string;
            addTitle: string;
            addSubtitle: string;
            nameLabel: string;
            namePlaceholder: string;
            categoryLabel: string;
            complexityLabel: string;
            estimationLabel: string;
            requiredLabel: string;
            saveBtn: string;
            cancelBtn: string;
        };
        deleteConfirm: string;
    };
    help: {
        title: string;
        subtitle: string;
        tabs: {
            glossary: string;
            references: string;
            guide: string;
        };
        glossary: {
            pdr: { term: string; def: string };
            fp: { term: string; def: string };
            cfp: { term: string; def: string };
            p50: { term: string; def: string };
            p80: { term: string; def: string };
        };
        references: Record<string, { title: string; desc: string; url: string }>;
        guide: {
            step1: { title: string; desc: string };
            step2: { title: string; desc: string };
            step3: { title: string; desc: string };
            step4: { title: string; desc: string };
            step5: { title: string; desc: string };
        };
    };
}

export const dictionaries: Record<Language, Dictionary> = {
    en: {
        nav: {
            projects: 'Dashboard',
            catalog: 'Activity Library',
            estimations: 'Estimations',
            settings: 'Settings',
            logout: 'Logout',
            help: 'Help & Docs'
        },
        dashboard: {
            title: 'Dashboard',
            welcome: 'Welcome back, Lead Estimator',
            subtitle: 'Manage your software factory estimations with precision.',
            stats: {
                activeProjects: 'Active Projects',
                topActivitiesTitle: 'Top Estimated Activities',
                topActivitiesEmpty: 'No activity data available yet.',
                uses: 'uses',
                fpTotal: 'FP total',
                emptySubtitle: 'Start estimating to see insights!',
                totalEffort: 'Total Estimated Effort',
                totalSize: 'Total Estimated Size',
                avgProjectSize: 'Avg Project Size',
                effortDistribution: 'Effort Distribution by Phase',
                projectSizing: 'Project Sizing Comparison'
            },
            newProject: 'New Estimation'
        },
        estimations: {
            title: 'WO / Charters',
            subtitle: 'Manage your client projects and estimates.',
            newProject: 'New Estimation',
            estimateBtn: 'View Estimation',
            loading: 'Loading...',
            table: {
                code: 'Code',
                name: 'Name',
                client: 'Client',
                updated: 'Last Updated',
                actions: 'Actions',
                delete: 'Delete'
            }
        },
        createProject: {
            title: 'Create New WO / Charter',
            subtitle: 'Initialize a new estimation workspace for your client.',
            back: 'Back to WO / Charters',
            details: 'WO / Charter Details',
            detailsSub: 'All fields are required to start estimation.',
            fields: {
                client: 'Client Name',
                clientPlaceholder: 'e.g. Acme Corp',
                name: 'WO / Charter Name',
                namePlaceholder: 'e.g. E-commerce Redesign',
                code: 'WO / Charter Code',
                codePlaceholder: 'e.g. ACM-001',
                scope: 'Scope Description',
                scopePlaceholder: 'Describe the high-level scope, key objectives, and any known constraints...'
            },
            cancel: 'Cancel',
            submit: 'Create Workspace'
        },
        workspace: {
            title: 'Estimation Worksheet',
            pdr: 'PDR (FP)',
            risk: 'Risk Multiplier',
            p50: 'P50 Effort',
            p80: 'P80 (Risk Adjusted)',
            table: {
                item: 'Catalog Item (Taxonomy)',
                action: 'Action',
                seniority: 'Seniority',
                qty: 'Qty',
                complexity: 'Complexity',
                size: 'Size (FP)',
                optimistic: 'Optimistic',
                probable: 'Probable',
                pessimistic: 'Pessimistic',
                justification: 'Effort Justification / Scope Details'
            },
            actions: {
                new: 'New (100%)',
                modify: 'Modify (50%)',
                delete: 'Delete (15%)'
            },
            seniority: {
                junior: 'Junior (1.4x)',
                mid: 'Mid (1.0x)',
                senior: 'Senior (0.7x)'
            },
            complexity: {
                low: 'Low (0.8x)',
                medium: 'Medium (1.0x)',
                high: 'High (1.5x)',
                veryHigh: 'Very High (2.0x)'
            },
            addLine: 'Add Line Item',
            loading: 'Loading Configuration...',
            phases: {
                title: 'Effort Distribution (P50)',
                analysis: 'Analysis',
                design: 'Design',
                build: 'Build',
                test: 'QA & Test',
                deploy: 'Deploy'
            },
            report: {
                btnTitle: 'Export Report',
                modalTitle: 'Justification Report',
                copyBtn: 'Copy to Clipboard',
                copiedBtn: 'Copied!',
                downloadBtn: 'Download as Text',
                closeBtn: 'Close',
                summary: 'Executive Summary',
                details: 'Effort Details & Justification',
                noJustification: 'No justification provided.'
            }
        },
        catalog: {
            badge: 'v2.0',
            breadcrumb: '/ Catalog Management',
            title: 'Activity Library',
            subtitle: 'Standardized ISO/IEC 14143 components for accurate project sizing.',
            activeItems: 'Active Items',
            newComponent: 'New Component',
            searchPlaceholder: 'Search definitions...',
            filterBy: 'Filter by:',
            allCategories: 'All Categories',
            table: {
                details: 'Component Details',
                infrastructure: 'Infrastructure',
                size: 'Est. Size',
                complexity: 'Complexity',
                actions: 'Actions'
            },
            categories: {
                ui: 'User Interface',
                api: 'Backend API',
                db: 'Database',
                integration: 'Integration',
                process: 'Process',
                devops: 'DevOps',
                general: 'General'
            },
            complexity: {
                low: 'Low',
                medium: 'Medium',
                high: 'High',
                standard: 'Standard'
            },
            emptyState: {
                title: 'No components found',
                subtitle: "We couldn't find any items matching your criteria. Try adjusting filters or add a new component.",
                clearBtn: 'Clear Search Filters'
            },
            footer: {
                designed: 'Designed for Enterprise Project Management',
                compliant: 'ISO/IEC 14143 Compliant'
            },
            modal: {
                editTitle: 'Edit Component',
                editSubtitle: 'Update catalog details',
                addTitle: 'New Component',
                addSubtitle: 'Add to estimation library',
                nameLabel: 'Component Name',
                namePlaceholder: 'e.g. Standard Login Form',
                categoryLabel: 'Category',
                complexityLabel: 'Complexity',
                estimationLabel: 'Estimation Value',
                requiredLabel: 'Required',
                saveBtn: 'Save Component',
                cancelBtn: 'Cancel'
            },
            deleteConfirm: 'Delete permanently?'
        },
        help: {
            title: 'Help & Documentation',
            subtitle: 'Learn about the estimation concepts and how to use the app.',
            tabs: {
                glossary: 'Glossary',
                references: 'References & Standards',
                guide: 'User Guide'
            },
            glossary: {
                pdr: { term: 'PDR (Productivity Delivery Rate)', def: 'Hours required to deliver one function point (FP). Determines the speed of your team.' },
                fp: { term: 'FP (Function Point)', def: 'Standard unit of measure for software size based on user functional requirements (IFPUG).' },
                cfp: { term: 'CFP (Cosmic Function Point)', def: 'COSMIC method unit, focusing on data movements (Entry, Exit, Read, Write).' },
                p50: { term: 'P50 Effort', def: 'The "Most Likely" baseline effort assuming 50% probability of delivery on time.' },
                p80: { term: 'P80 Effort', def: 'Risk-adjusted effort (80% confidence level) to ensure contingencies are covered.' }
            },
            references: {
                ifpug: { title: 'IFPUG', desc: 'International Function Point Users Group', url: 'https://www.ifpug.org/' },
                cosmic: { title: 'COSMIC', desc: 'Common Software Measurement International Consortium', url: 'https://cosmic-sizing.org/' },
                cocomo: { title: 'COCOMO II', desc: 'Constructive Cost Model by USC', url: 'http://csse.usc.edu/csse/research/COCOMOII/cocomo_main.html' },
                pmi: { title: 'PMI / 3-Point Estimation', desc: 'Project Management Institute standards for PERT estimations', url: 'https://www.pmi.org/' }
            },
            guide: {
                step1: { title: '1. Create a Project', desc: 'Start a new project from the Dashboard or Estimations view.' },
                step2: { title: '2. Add Items', desc: 'Use the catalog to add UI, API, or DB components to your grid.' },
                step3: { title: '3. Adjust Parameters', desc: 'Change Action (New/Modify) or Seniority to mathematically adjust the PDR calculation.' },
                step4: { title: '4. Justify Effort', desc: 'Provide qualitative details for each line item to build trust with the client.' },
                step5: { title: '5. Export Report', desc: 'Generate the Sustentation Report to copy/paste into your client communications.' }
            }
        }
    },
    es: {
        nav: {
            projects: 'Tablero',
            catalog: 'Librería de Actividades',
            estimations: 'Estimaciones',
            settings: 'Configuración',
            logout: 'Cerrar Sesión',
            help: 'Ayuda / Docs'
        },
        dashboard: {
            title: 'Tablero',
            welcome: 'Bienvenido, Estimador Principal',
            subtitle: 'Gestiona las estimaciones de tu fábrica de software con precisión.',
            stats: {
                activeProjects: 'Proyectos Activos',
                topActivitiesTitle: 'Top Actividades Estimadas',
                topActivitiesEmpty: 'Aún no hay datos de actividad disponibles.',
                uses: 'usos',
                fpTotal: 'PF total',
                emptySubtitle: '¡Empieza a estimar para ver estadísticas!',
                totalEffort: 'Esfuerzo Total Estimado',
                totalSize: 'Tamaño Total Estimado',
                avgProjectSize: 'Tamaño Promedio',
                effortDistribution: 'Distribución de Esfuerzo por Fase',
                projectSizing: 'Comparación de Tamaño por Proyecto'
            },
            newProject: 'Nueva estimación'
        },
        estimations: {
            title: 'WO / Actas',
            subtitle: 'Gestiona tus clientes y estimaciones.',
            newProject: 'Nueva estimación',
            estimateBtn: 'Ver estimación',
            loading: 'Cargando...',
            table: {
                code: 'Código',
                name: 'Nombre',
                client: 'Cliente',
                updated: 'Última Act.',
                actions: 'Acciones',
                delete: 'Eliminar'
            }
        },
        createProject: {
            title: 'Crear Nueva WO / Acta',
            subtitle: 'Inicializa un nuevo espacio de trabajo de estimación para tu cliente.',
            back: 'Volver a WO / Actas',
            details: 'Detalles de la WO / Acta',
            detailsSub: 'Todos los campos son obligatorios para comenzar.',
            fields: {
                client: 'Nombre del Cliente',
                clientPlaceholder: 'Ej. Corporación Acme',
                name: 'Nombre de la WO / Acta',
                namePlaceholder: 'Ej. Rediseño E-commerce',
                code: 'Código de la WO / Acta',
                codePlaceholder: 'Ej. ACM-001',
                scope: 'Descripción del Alcance',
                scopePlaceholder: 'Describe el alcance de alto nivel, objetivos clave y restricciones...'
            },
            cancel: 'Cancelar',
            submit: 'Crear Espacio de Trabajo'
        },
        workspace: {
            title: 'Hoja de Estimación',
            pdr: 'PDR (FP)',
            risk: 'Multiplicador de Riesgo',
            p50: 'Esfuerzo P50',
            p80: 'P80 (Ajustado al Riesgo)',
            table: {
                item: 'Ítem del Catálogo (Taxonomía)',
                action: 'Acción',
                seniority: 'Seniority',
                qty: 'Cant.',
                complexity: 'Complejidad',
                size: 'Tamaño (FP)',
                optimistic: 'Optimista',
                probable: 'Probable',
                pessimistic: 'Pesimista',
                justification: 'Sustentación del Esfuerzo / Alcance'
            },
            actions: {
                new: 'Nuevo (100%)',
                modify: 'Modificar (50%)',
                delete: 'Eliminar (15%)'
            },
            seniority: {
                junior: 'Junior (1.4x)',
                mid: 'Mid (1.0x)',
                senior: 'Senior (0.7x)'
            },
            complexity: {
                low: 'Baja (0.8x)',
                medium: 'Media (1.0x)',
                high: 'Alta (1.5x)',
                veryHigh: 'Muy Alta (2.0x)'
            },
            addLine: 'Agregar Ítem',
            loading: 'Cargando Configuración...',
            phases: {
                title: 'Distribución de Esfuerzo (P50)',
                analysis: 'Análisis',
                design: 'Diseño',
                build: 'Desarrollo',
                test: 'Pruebas QA',
                deploy: 'Despliegues'
            },
            report: {
                btnTitle: 'Generar Reporte',
                modalTitle: 'Reporte de Sustentación',
                copyBtn: 'Copiar al Portapapeles',
                copiedBtn: '¡Copiado!',
                downloadBtn: 'Descargar Texto',
                closeBtn: 'Cerrar',
                summary: 'Resumen Ejecutivo',
                details: 'Detalle de Esfuerzo y Sustentación',
                noJustification: 'Sin justificación registrada.'
            }
        },
        catalog: {
            badge: 'v2.0',
            breadcrumb: '/ Gestión de Catálogo',
            title: 'Librería de Actividades',
            subtitle: 'Componentes estandarizados ISO/IEC 14143 para dimensionamiento preciso.',
            activeItems: 'Ítems Activos',
            newComponent: 'Nuevo Componente',
            searchPlaceholder: 'Buscar definiciones...',
            filterBy: 'Filtrar por:',
            allCategories: 'Todas las Categorías',
            table: {
                details: 'Detalles',
                infrastructure: 'Infraestructura',
                size: 'Tam. Est.',
                complexity: 'Complejidad',
                actions: 'Acciones'
            },
            categories: {
                ui: 'Interfaz de Usuario',
                api: 'API / Backend',
                db: 'Base de Datos',
                integration: 'Integración',
                process: 'Proceso',
                devops: 'DevOps',
                general: 'General'
            },
            complexity: {
                low: 'Baja',
                medium: 'Media',
                high: 'Alta',
                standard: 'Estándar'
            },
            emptyState: {
                title: 'No se encontraron componentes',
                subtitle: 'No hay ítems que coincidan con tu búsqueda. Ajusta los filtros o añade uno nuevo.',
                clearBtn: 'Limpiar Filtros'
            },
            footer: {
                designed: 'Diseñado para la Gestión de Proyectos Empresariales',
                compliant: 'Cumple con ISO/IEC 14143'
            },
            modal: {
                editTitle: 'Editar Componente',
                editSubtitle: 'Actualizar detalles del catálogo',
                addTitle: 'Nuevo Componente',
                addSubtitle: 'Añadir a la librería',
                nameLabel: 'Nombre del Componente',
                namePlaceholder: 'Ej. Formulario de Login',
                categoryLabel: 'Categoría',
                complexityLabel: 'Complejidad',
                estimationLabel: 'Valor de Estimación',
                requiredLabel: 'Requerido',
                saveBtn: 'Guardar',
                cancelBtn: 'Cancelar'
            },
            deleteConfirm: '¿Eliminar permanentemente?'
        },
        help: {
            title: 'Ayuda y Documentación',
            subtitle: 'Conoce los conceptos de estimación y el uso de la app.',
            tabs: {
                glossary: 'Glosario',
                references: 'Referencias',
                guide: 'Guía de Usuario'
            },
            glossary: {
                pdr: { term: 'PDR (Productivity Delivery Rate)', def: 'Horas requeridas para entregar un punto de función (FP). Determina la velocidad del equipo.' },
                fp: { term: 'FP (Function Point)', def: 'Unidad estándar de medida de tamaño de software según requisitos funcionales (IFPUG).' },
                cfp: { term: 'CFP (Cosmic Function Point)', def: 'Unidad del método COSMIC enfocada en movimientos de datos (Entrada, Salida, Lectura, Escritura).' },
                p50: { term: 'Esfuerzo P50', def: 'El esfuerzo base "Más Probable" asumiendo un 50% de probabilidad de éxito.' },
                p80: { term: 'Esfuerzo P80', def: 'Esfuerzo ajustado al riesgo (80% de confianza) para contemplar imprevistos.' }
            },
            references: {
                ifpug: { title: 'IFPUG', desc: 'Grupo Internacional de Usuarios de Puntos de Función', url: 'https://www.ifpug.org/' },
                cosmic: { title: 'COSMIC', desc: 'Consorcio Internacional de Medición de Software Común', url: 'https://cosmic-sizing.org/' },
                cocomo: { title: 'COCOMO II', desc: 'Modelo Constructivo de Costos de USC', url: 'http://csse.usc.edu/csse/research/COCOMOII/cocomo_main.html' },
                pmi: { title: 'PMI / Estimación de 3 Puntos', desc: 'Estándares del Project Management Institute (PERT)', url: 'https://www.pmi.org/' }
            },
            guide: {
                step1: { title: '1. Crear un Proyecto', desc: 'Inicia un proyecto desde el Tablero o la vista de Estimaciones.' },
                step2: { title: '2. Agregar Ítems', desc: 'Usa el catálogo para añadir componentes de UI, APIs o BD a tu grilla.' },
                step3: { title: '3. Ajustar Parámetros', desc: 'Cambia la Acción (Nuevo/Modificar) o Seniority para ajustar dinámicamente el PDR.' },
                step4: { title: '4. Sustentar Esfuerzo', desc: 'Escribe los detalles cualitativos por línea para justificar las horas al cliente.' },
                step5: { title: '5. Exportar Reporte', desc: 'Genera el Reporte de Sustentación para copiar/pegar en tu correo o Jira.' }
            }
        }
    },
    pt: {
        nav: {
            projects: 'Painel',
            catalog: 'Biblioteca de Atividades',
            estimations: 'Estimativas',
            settings: 'Configurações',
            logout: 'Sair',
            help: 'Ajuda / Docs'
        },
        dashboard: {
            title: 'Painel',
            welcome: 'Bem-vindo de volta, Estimador Principal',
            subtitle: 'Gerencie as estimativas da sua fábrica de software com precisão.',
            stats: {
                activeProjects: 'Projetos Ativos',
                topActivitiesTitle: 'Atividades Mais Estimadas',
                topActivitiesEmpty: 'Ainda não há dados de atividade disponíveis.',
                uses: 'usos',
                fpTotal: 'PF total',
                emptySubtitle: 'Comece a estimar para ver as métricas!',
                totalEffort: 'Esforço Total Estimado',
                totalSize: 'Tamanho Total Estimado',
                avgProjectSize: 'Tamanho Médio',
                effortDistribution: 'Distribuição de Esforço por Fase',
                projectSizing: 'Comparação de Tamanho por Projeto'
            },
            newProject: 'Nova estimativa'
        },
        estimations: {
            title: 'WO / Actas',
            subtitle: 'Gerencie seus clientes e estimativas.',
            newProject: 'Nova estimativa',
            estimateBtn: 'Ver estimativa',
            loading: 'Carregando...',
            table: {
                code: 'Código',
                name: 'Nome',
                client: 'Cliente',
                updated: 'Última Atua.',
                actions: 'Ações',
                delete: 'Excluir'
            }
        },
        createProject: {
            title: 'Criar Nova WO / Acta',
            subtitle: 'Inicialize um novo espaço de trabalho de estimativa para seu cliente.',
            back: 'Voltar a WO / Actas',
            details: 'Detalhes da WO / Acta',
            detailsSub: 'Todos os campos são obrigatórios para começar.',
            fields: {
                client: 'Nome do Cliente',
                clientPlaceholder: 'Ex. Corporação Acme',
                name: 'Nome da WO / Acta',
                namePlaceholder: 'Ex. Redesign E-commerce',
                code: 'Código da WO / Acta',
                codePlaceholder: 'Ex. ACM-001',
                scope: 'Descrição do Escopo',
                scopePlaceholder: 'Descreva o escopo de alto nível, objetivos principais e restrições conhecidas...'
            },
            cancel: 'Cancelar',
            submit: 'Criar Espaço de Trabalho'
        },
        workspace: {
            title: 'Planilha de Estimativa',
            pdr: 'PDR (FP)',
            risk: 'Multiplicador de Risco',
            p50: 'Esforço P50',
            p80: 'P80 (Ajustado ao Risco)',
            table: {
                item: 'Item do Catálogo (Taxonomia)',
                action: 'Ação',
                seniority: 'Senioridade',
                qty: 'Qtd.',
                complexity: 'Complexidade',
                size: 'Tamanho (FP)',
                optimistic: 'Otimista',
                probable: 'Provável',
                pessimistic: 'Pessimista',
                justification: 'Justificativa do Esforço / Escopo'
            },
            actions: {
                new: 'Novo (100%)',
                modify: 'Modificar (50%)',
                delete: 'Excluir (15%)'
            },
            seniority: {
                junior: 'Junior (1.4x)',
                mid: 'Pleno (1.0x)',
                senior: 'Sênior (0.7x)'
            },
            complexity: {
                low: 'Baixa (0.8x)',
                medium: 'Média (1.0x)',
                high: 'Alta (1.5x)',
                veryHigh: 'Muito Alta (2.0x)'
            },
            addLine: 'Adicionar Item',
            loading: 'Carregando Configuração...',
            phases: {
                title: 'Distribuição de Esforço (P50)',
                analysis: 'Análise',
                design: 'Design',
                build: 'Desenvolvimento',
                test: 'Testes QA',
                deploy: 'Implantação'
            },
            report: {
                btnTitle: 'Gerar Relatório',
                modalTitle: 'Relatório de Justificativa',
                copyBtn: 'Copiar para a Área de Transferência',
                copiedBtn: 'Copiado!',
                downloadBtn: 'Baixar Texto',
                closeBtn: 'Fechar',
                summary: 'Resumo Executivo',
                details: 'Detalhes de Esforço e Justificativa',
                noJustification: 'Sem justificativa registrada.'
            }
        },
        catalog: {
            badge: 'v2.0',
            breadcrumb: '/ Gestão de Catálogo',
            title: 'Biblioteca de Atividades',
            subtitle: 'Componentes padronizados ISO/IEC 14143 para dimensionamento preciso.',
            activeItems: 'Itens Ativos',
            newComponent: 'Novo Componente',
            searchPlaceholder: 'Pesquisar definições...',
            filterBy: 'Filtrar por:',
            allCategories: 'Todas as Categorias',
            table: {
                details: 'Detalhes',
                infrastructure: 'Infraestrutura',
                size: 'Tam. Est.',
                complexity: 'Complexidade',
                actions: 'Ações'
            },
            categories: {
                ui: 'Interface do Usuário',
                api: 'API / Backend',
                db: 'Banco de Dados',
                integration: 'Integração',
                process: 'Processo',
                devops: 'DevOps',
                general: 'Geral'
            },
            complexity: {
                low: 'Baixa',
                medium: 'Média',
                high: 'Alta',
                standard: 'Padrão'
            },
            emptyState: {
                title: 'Nenhum componente encontrado',
                subtitle: 'Não há itens que correspondam à sua pesquisa. Ajuste os filtros ou adicione um novo.',
                clearBtn: 'Limpar Filtros'
            },
            footer: {
                designed: 'Projetado para Gestão de Projetos Empresariais',
                compliant: 'Em conformidade com ISO/IEC 14143'
            },
            modal: {
                editTitle: 'Editar Componente',
                editSubtitle: 'Atualizar detalhes do catálogo',
                addTitle: 'Novo Componente',
                addSubtitle: 'Adicionar à biblioteca',
                nameLabel: 'Nome do Componente',
                namePlaceholder: 'Ex. Formulário de Login',
                categoryLabel: 'Categoria',
                complexityLabel: 'Complexidade',
                estimationLabel: 'Valor de Estimativa',
                requiredLabel: 'Obrigatório',
                saveBtn: 'Salvar',
                cancelBtn: 'Cancelar'
            },
            deleteConfirm: 'Excluir permanentemente?'
        },
        help: {
            title: 'Ajuda e Documentação',
            subtitle: 'Conheça os conceitos de estimativa e como usar o aplicativo.',
            tabs: {
                glossary: 'Glossário',
                references: 'Referências',
                guide: 'Guia do Usuário'
            },
            glossary: {
                pdr: { term: 'PDR (Productivity Delivery Rate)', def: 'Horas necessárias para entregar um ponto de função (FP). Determina a velocidade da equipe.' },
                fp: { term: 'FP (Function Point)', def: 'Unidade padrão de medida de tamanho de software (IFPUG).' },
                cfp: { term: 'CFP (Cosmic Function Point)', def: 'Unidade do método COSMIC focada em movimentos de dados.' },
                p50: { term: 'Esforço P50', def: 'O esforço base "Mais Provável" com 50% de probabilidade de sucesso.' },
                p80: { term: 'Esforço P80', def: 'Esforço ajustado ao risco (80% de confiança) para cobrir imprevistos.' }
            },
            references: {
                ifpug: { title: 'IFPUG', desc: 'Grupo Internacional de Padrões de Pontos de Função', url: 'https://www.ifpug.org/' },
                cosmic: { title: 'COSMIC', desc: 'Consórcio Internacional de Medição de Software', url: 'https://cosmic-sizing.org/' },
                cocomo: { title: 'COCOMO II', desc: 'Modelo Construtivo de Custos da USC', url: 'http://csse.usc.edu/csse/research/COCOMOII/cocomo_main.html' },
                pmi: { title: 'PMI / Estimativa de 3 Pontos', desc: 'Padrões do Project Management Institute (PERT)', url: 'https://www.pmi.org/' }
            },
            guide: {
                step1: { title: '1. Criar um Projeto', desc: 'Inicie um novo projeto no Painel ou na visão de Estimativas.' },
                step2: { title: '2. Adicionar Itens', desc: 'Use o catálogo para adicionar componentes à sua planilha.' },
                step3: { title: '3. Ajustar Parâmetros', desc: 'Altere Ação (Novo/Modificar) ou Senioridade para ajustar o PDR matematicamente.' },
                step4: { title: '4. Justificar Esforço', desc: 'Forneça detalhes qualitativos por linha para construir confiança com o cliente.' },
                step5: { title: '5. Exportar Relatório', desc: 'Gere o Relatório de Justificativa para colar no seu e-mail ou Jira.' }
            }
        }
    }
};
