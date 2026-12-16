import type { Lang } from '../i18n/ui';

type L = Record<Lang, string>;

export const contact = {
  name: 'Anselmo Xavier',
  fullName: 'Anselmo Xavier de Oliveira',
  email: 'anselmo.cstecnologia@gmail.com',
  phone: '(11) 91579-6142',
  phoneE164: '+5511915796142',
  whatsapp: 'https://api.whatsapp.com/send?phone=5511915796142',
  linkedin: 'https://www.linkedin.com/in/anselmoaxo',
  github: 'https://github.com/anselmoaxo',
  repo: 'https://github.com/anselmoaxo/portifolio',
  cv: 'assets/anselmo_xavier_curriculo.pdf',
  city: 'Guarulhos',
  region: 'SP',
};

export const experience: {
  role: L;
  company: string;
  period: L;
  items: L[];
  tags: string[];
}[] = [
  {
    role: {
      pt: 'Analista de Desenvolvimento, Especialista ERP',
      en: 'Development Analyst, ERP Specialist',
      es: 'Analista de Desarrollo, Especialista ERP',
    },
    company: 'CSTecnologia',
    period: { pt: '2010 — atual', en: '2010 — present', es: '2010 — actual' },
    items: [
      {
        pt: 'Participação na construção de um ERP próprio em plataforma low-code, junto com o proprietário da empresa, da concepção até a operação em uso hoje.',
        en: 'Helped build an in-house ERP on a low-code platform with the company owner, from concept to the operation in use today.',
        es: 'Participación en la construcción de un ERP propio en plataforma low-code, junto con el dueño de la empresa, desde la concepción hasta la operación en uso hoy.',
      },
      {
        pt: 'Customização e desenvolvimento de rotinas e relatórios em processos como faturamento (NF-e), estoque, financeiro e gestão administrativa.',
        en: 'Customization and development of routines and reports for processes such as invoicing, inventory, finance and administration.',
        es: 'Personalización y desarrollo de rutinas e informes en procesos como facturación, inventario, finanzas y gestión administrativa.',
      },
      {
        pt: 'Modelagem e administração de bancos PostgreSQL, com SQL avançado (DML/DDL), indexação e tuning de consultas em produção.',
        en: 'PostgreSQL modeling and administration, with advanced SQL (DML/DDL), indexing and query tuning in production.',
        es: 'Modelado y administración de bases PostgreSQL, con SQL avanzado (DML/DDL), indexación y tuning de consultas en producción.',
      },
      {
        pt: 'Integração entre sistemas via APIs e web services.',
        en: 'System integrations through APIs and web services.',
        es: 'Integración entre sistemas vía APIs y web services.',
      },
      {
        pt: 'Automação de processos com Python.',
        en: 'Process automation with Python.',
        es: 'Automatización de procesos con Python.',
      },
      {
        pt: 'Suporte técnico a usuários, levantamento de requisitos e treinamento, fazendo a ponte entre negócio e tecnologia.',
        en: 'User support, requirements gathering and training, bridging business and technology.',
        es: 'Soporte técnico a usuarios, levantamiento de requisitos y capacitación, uniendo negocio y tecnología.',
      },
    ],
    tags: ['ERP low-code', 'PostgreSQL', 'SQL (DML/DDL)', 'APIs e web services', 'Python', 'Linux', 'Windows Server', 'Apache Tomcat'],
  },
];

export const stack = {
  solid: ['Sistemas ERP', 'Plataforma low-code', 'Levantamento de requisitos', 'Processos de negócio', 'Treinamento de usuários', 'PostgreSQL', 'SQL avançado (DML/DDL)', 'Modelagem de dados', 'Rotinas e relatórios', 'APIs e web services', 'Linux', 'Windows Server', 'Apache Tomcat'],
  practice: ['Python', 'Apache Airflow', 'dbt', 'AWS', 'PySpark', 'ETL / ELT', 'Docker', 'Pandas', 'Git / GitHub', 'Looker Studio', 'Power BI'],
  learning: ['Inteligência Artificial', 'n8n', 'LangChain', 'Databricks', 'Snowflake', 'BigQuery', 'GCP', 'Azure'],
};

export const courses = [
  { name: 'Python: Orientação a Objetos', hours: 22, topics: 'Primeira aplicação, OO aplicada e avançada, consumo de API' },
  { name: 'Django: Desenvolvimento Web em Python', hours: 36, topics: 'Templates, persistência, autenticação, CRUD e S3' },
  { name: 'AWS: Infraestrutura na Nuvem', hours: 46, topics: 'Lightsail, EC2, VPC, S3, RDS/DynamoDB, controle de custos' },
  { name: 'Engenharia de Analytics', hours: 34, topics: 'ETL com AWS Glue, Athena, pipeline automatizada, QuickSight' },
  { name: 'SQL com PostgreSQL', hours: 46, topics: 'Views, subconsultas, DML/DDL, PL/pgSQL, triggers, administração' },
  { name: 'AWS Data Lake', hours: 34, topics: 'Ingestão, AWS Glue, EMR, Athena e QuickSight' },
  { name: 'Engenharia de Dados', hours: 50, topics: 'Pipeline com Python, APIs, modelagem SQL, MongoDB, Airflow' },
];

export const immersions = [
  { name: 'Análise de Dados com Python', detail: 'Do Excel à Análise de Dados', hours: 5 },
  { name: 'Inteligência Artificial', detail: 'Imersão IA, 1ª edição', hours: 6 },
  { name: 'Inteligência Artificial', detail: 'Imersão IA, 2ª edição', hours: 6 },
  { name: 'Dados', detail: 'Imersão Dados', hours: 5 },
];

/* ------------------------------------------------------------------
   Posicionamento como especialista / consultor de ERP
   ------------------------------------------------------------------ */

/** ERPs com que já trabalhou. Só os confirmados aparecem no site. */
export const erps: { name: string; detail: L }[] = [
  {
    name: 'ERP low-code próprio',
    detail: {
      pt: 'Construído com o dono da CSTecnologia, da concepção à operação',
      en: 'Built with the CSTecnologia owner, from concept to operation',
      es: 'Construido con el dueño de CSTecnologia, de la concepción a la operación',
    },
  },
  {
    name: 'Linx',
    detail: {
      pt: 'ERP de mercado da Linx',
      en: 'Linx commercial ERP',
      es: 'ERP comercial de Linx',
    },
  },
  // TODO(Anselmo): adicionar outros ERPs em que tem experiência real.
];

/** Serviços oferecidos, todos baseados na experiência descrita acima. */
export const services: { icon: string; title: L; desc: L }[] = [
  {
    icon: 'M4 6h16M4 12h10M4 18h6',
    title: { pt: 'Implantação e parametrização', en: 'Implementation and setup', es: 'Implantación y parametrización' },
    desc: {
      pt: 'Do levantamento de requisitos ao go-live: entendo como a empresa opera e configuro o ERP para refletir esse processo, não o contrário.',
      en: 'From requirements to go-live: I learn how the company operates and set up the ERP to reflect that process, not the other way around.',
      es: 'Del levantamiento de requisitos al go-live: entiendo cómo opera la empresa y configuro el ERP para reflejar ese proceso, no al revés.',
    },
  },
  {
    icon: 'M8 4 3 12l5 8M16 4l5 8-5 8',
    title: { pt: 'Customização de rotinas e relatórios', en: 'Custom routines and reports', es: 'Personalización de rutinas e informes' },
    desc: {
      pt: 'Rotinas, telas e relatórios sob medida para faturamento, estoque, financeiro e gestão administrativa.',
      en: 'Tailored routines, screens and reports for invoicing, inventory, finance and administration.',
      es: 'Rutinas, pantallas e informes a medida para facturación, inventario, finanzas y gestión administrativa.',
    },
  },
  {
    icon: 'M9 15l6-6M10 6l1-1a4 4 0 0 1 6 6l-1 1M14 18l-1 1a4 4 0 0 1-6-6l1-1',
    title: { pt: 'Integrações', en: 'Integrations', es: 'Integraciones' },
    desc: {
      pt: 'Conexão do ERP com outros sistemas via APIs e web services, eliminando digitação dupla e planilhas paralelas.',
      en: 'Connecting the ERP to other systems through APIs and web services, removing double entry and side spreadsheets.',
      es: 'Conexión del ERP con otros sistemas vía APIs y web services, eliminando doble digitación y planillas paralelas.',
    },
  },
  {
    icon: 'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3Zm0 0v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
    title: { pt: 'Banco de dados e performance', en: 'Database and performance', es: 'Base de datos y rendimiento' },
    desc: {
      pt: 'Modelagem e administração de PostgreSQL, com indexação e tuning de consultas para o ERP não travar em produção.',
      en: 'PostgreSQL modeling and administration, with indexing and query tuning so the ERP stays fast in production.',
      es: 'Modelado y administración de PostgreSQL, con indexación y tuning de consultas para que el ERP no se trabe en producción.',
    },
  },
  {
    icon: 'M12 3v4M12 17v4M5 12H3M21 12h-2M7 7l-1.5-1.5M18.5 18.5 17 17M7 17l-1.5 1.5M18.5 5.5 17 7M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z',
    title: { pt: 'Sustentação, suporte e treinamento', en: 'Support and training', es: 'Soporte y capacitación' },
    desc: {
      pt: 'Suporte aos usuários, correção de problemas e treinamento das equipes, fazendo a ponte entre negócio e tecnologia.',
      en: 'User support, fixing issues and training teams, bridging business and technology.',
      es: 'Soporte a usuarios, corrección de problemas y capacitación de equipos, uniendo negocio y tecnología.',
    },
  },
  {
    icon: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
    title: { pt: 'Dados e BI a partir do ERP', en: 'Data and BI from the ERP', es: 'Datos y BI desde el ERP' },
    desc: {
      pt: 'Pipelines que tiram os dados do ERP e entregam indicadores e dashboards, com Python, Airflow, dbt e Power BI/Looker Studio.',
      en: 'Pipelines that take data out of the ERP and deliver KPIs and dashboards, with Python, Airflow, dbt and Power BI/Looker Studio.',
      es: 'Pipelines que extraen los datos del ERP y entregan indicadores y dashboards, con Python, Airflow, dbt y Power BI/Looker Studio.',
    },
  },
];

/** Processos de negócio em que já atuou dentro do ERP. */
export const modules: { name: L; items: L }[] = [
  {
    name: { pt: 'Faturamento e NF-e', en: 'Invoicing and e-invoice (NF-e)', es: 'Facturación y NF-e' },
    items: { pt: 'Emissão de notas, regras fiscais, relatórios de vendas', en: 'Invoice issuing, tax rules, sales reports', es: 'Emisión de notas, reglas fiscales, informes de ventas' },
  },
  {
    name: { pt: 'Estoque', en: 'Inventory', es: 'Inventario' },
    items: { pt: 'Movimentações, saldos, inventário', en: 'Stock movements, balances, counts', es: 'Movimientos, saldos, inventario' },
  },
  {
    name: { pt: 'Financeiro', en: 'Finance', es: 'Finanzas' },
    items: { pt: 'Contas a pagar e a receber, fluxo de caixa', en: 'Payables, receivables, cash flow', es: 'Cuentas por pagar y cobrar, flujo de caja' },
  },
  {
    name: { pt: 'Gestão administrativa', en: 'Administration', es: 'Gestión administrativa' },
    items: { pt: 'Cadastros, rotinas internas, relatórios gerenciais', en: 'Master data, internal routines, management reports', es: 'Registros, rutinas internas, informes gerenciales' },
  },
];

/** Método de trabalho em etapas. */
export const method: { title: L; desc: L }[] = [
  {
    title: { pt: 'Diagnóstico', en: 'Assessment', es: 'Diagnóstico' },
    desc: { pt: 'Conversa com quem usa o sistema e levantamento do que trava a operação hoje.', en: 'Talking to the people who use the system and mapping what blocks the operation today.', es: 'Conversación con quien usa el sistema y levantamiento de lo que traba la operación hoy.' },
  },
  {
    title: { pt: 'Mapeamento de processos', en: 'Process mapping', es: 'Mapeo de procesos' },
    desc: { pt: 'Desenho do fluxo real (pedido, nota, estoque, financeiro) e dos pontos de melhoria.', en: 'Drawing the real flow (order, invoice, inventory, finance) and the points to improve.', es: 'Diseño del flujo real (pedido, nota, inventario, finanzas) y de los puntos de mejora.' },
  },
  {
    title: { pt: 'Solução', en: 'Solution', es: 'Solución' },
    desc: { pt: 'Parametrização, customização de rotinas e integrações, com o banco de dados preparado.', en: 'Setup, custom routines and integrations, with the database ready for it.', es: 'Parametrización, personalización de rutinas e integraciones, con la base de datos preparada.' },
  },
  {
    title: { pt: 'Go-live e treinamento', en: 'Go-live and training', es: 'Go-live y capacitación' },
    desc: { pt: 'Virada acompanhada de perto e treinamento para a equipe usar com autonomia.', en: 'Closely followed cut-over and training so the team can work on its own.', es: 'Arranque acompañado de cerca y capacitación para que el equipo use el sistema con autonomía.' },
  },
  {
    title: { pt: 'Sustentação', en: 'Ongoing support', es: 'Sostenimiento' },
    desc: { pt: 'Suporte, ajustes e indicadores para medir e melhorar continuamente.', en: 'Support, adjustments and KPIs to measure and keep improving.', es: 'Soporte, ajustes e indicadores para medir y mejorar continuamente.' },
  },
];

/** Caso em destaque. Campos de resultado vazios não aparecem no site. */
export const featuredCase: {
  title: L;
  context: L;
  did: L[];
  result: L;
  facts: { value: string; label: L }[];
} = {
  title: {
    pt: 'Um ERP construído do zero e em uso até hoje',
    en: 'An ERP built from scratch and still in use',
    es: 'Un ERP construido desde cero y en uso hasta hoy',
  },
  context: {
    pt: 'A CSTecnologia precisava de um sistema de gestão que acompanhasse o jeito como a empresa trabalha. Junto com o proprietário, participei da construção de um ERP próprio em plataforma low-code, da concepção à operação.',
    en: 'CSTecnologia needed a management system that matched the way the company works. Together with the owner, I helped build an in-house ERP on a low-code platform, from concept to operation.',
    es: 'CSTecnologia necesitaba un sistema de gestión que acompañara la forma de trabajar de la empresa. Junto con el dueño, participé en la construcción de un ERP propio en plataforma low-code, de la concepción a la operación.',
  },
  did: [
    { pt: 'Levantamento de requisitos com as áreas de negócio', en: 'Requirements gathering with business areas', es: 'Levantamiento de requisitos con las áreas de negocio' },
    { pt: 'Rotinas e relatórios de faturamento (NF-e), estoque, financeiro e administrativo', en: 'Invoicing, inventory, finance and admin routines and reports', es: 'Rutinas e informes de facturación (NF-e), inventario, finanzas y administración' },
    { pt: 'Modelagem do banco PostgreSQL e tuning de consultas', en: 'PostgreSQL modeling and query tuning', es: 'Modelado de la base PostgreSQL y tuning de consultas' },
    { pt: 'Integrações via APIs e web services', en: 'Integrations through APIs and web services', es: 'Integraciones vía APIs y web services' },
    { pt: 'Suporte e treinamento dos usuários', en: 'User support and training', es: 'Soporte y capacitación de usuarios' },
  ],
  result: {
    pt: 'O sistema saiu do papel e segue em operação, sustentado e evoluído por mim desde então.',
    en: 'The system went live and is still running, supported and evolved by me ever since.',
    es: 'El sistema salió del papel y sigue en operación, mantenido y evolucionado por mí desde entonces.',
  },
  // TODO(Anselmo): acrescentar números reais (usuários, empresas atendidas, tempo economizado).
  facts: [
    { value: '16', label: { pt: 'anos de ERP em produção', en: 'years of ERP in production', es: 'años de ERP en producción' } },
    { value: '4', label: { pt: 'áreas de negócio atendidas', en: 'business areas covered', es: 'áreas de negocio atendidas' } },
  ],
};
