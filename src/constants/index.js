export const myProjects = [
  {
    id: 1,
    title: "Real Time Recommender System — Kafka, Storm, Cassandra",
    discription: "Crafted a distributed, low-latency recommender pipeline processing 1M+ events/sec via Kafka and Storm, storing real time user interactions in Cassandra to deliver instant recommendations",
    href: "https://github.com/saicharanvarmadandu/StreamlineSuggest-Real-Time-Product-Recommendation-System-Using-Apache-Spark-Kafka-MongoDB-and-Flask",
    image: "",
    tags: [
      { id: 1, name: "Jupyter Notebook" },

      { id: 2, name: "Python" },
      { id: 3, name: "HTML" },
      { id: 4, name: "CSS" },
      { id: 4, name: "javascript" },
    ],
  },
  {
    id: 2,
    title: "Live Product Recommendation Platform — Spark, Kafka, MongoDB, Flask",
    discription: " Built an end-to-end data streaming platform using Spark and Kafka to generate personalized product recommendations, visualized live via Flask UI backed by MongoDB",
    href: "https://github.com/saicharanvarmadandu/real-time-recommender",
    image: "",
    tags: [
      { id: 1, name: "Scala" },
      { id: 2, name: "Shell" },
      { id: 3, name: "Dockerfile" },
    
    ],
  },
];

export const personalInfo = {
  name: "Aishwarya Sundaram Iyer",
  title: "Data Engineer | Data Analyst | Business Analyst | Data Scientist",
  phone: "+1 (201) 726-0025",
  email: "aishiyer1112@gmail.com",
  location: "Harrison, NJ, USA",
  linkedin: "https://www.linkedin.com/in/aishwarya-iyer-a0a081129/",
};

export const summary = "Senior Data Engineer with 8+ years delivering large-scale cloud data migrations, multi-TB ETL pipelines, and lake house architectures across AWS, Azure, and GCP. Led end-to-end data modernization initiatives that improved pipeline performance by 40%+, automated workflows saving 5–9 hours/day, and enabled analytics for Fortune 500 clients. Strong in SQL, PySpark, Databricks, Snowflake, and BI dashboards that increased customer engagement and KPI visibility by up to 40%.";

export const mySocials = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/aishwarya-iyer-a0a081129/",
    icon: "/assets/socials/linkedIn.svg",
  },
];

export const experiences = [
  {
    title: "Senior Cloud Data Engineer",
    job: "Deloitte Consulting LLP",
    date: "Mar. 2022 - Present",
    location: "New Jersey, USA",
    contents: [
      "Migrated high-volume financial data from MS SQL Server and Oracle to PostgreSQL using AWS (S3, DMS, Glue, SCT, Redshift, Aurora), improving ingestion throughput by 35% and reducing manual reconciliation work.",
      "Led large-scale healthcare data migrations to PostgreSQL using Azure Data Factory, delivering data dictionaries and ER diagrams that increased migration accuracy and audit readiness by 40%.",
      "Executed end-to-end data migration from SQL Server to BigQuery using Dataproc, Dataflow, Cloud Composer, AWS IAM, and CloudWatch, enabling secure access control, pipeline monitoring, and failure alerting.",
      "Designed reusable ETL frameworks in Databricks integrating PySpark, Delta Lake, AWS Glue, and S3, enabling multi-TB ingestion and reducing pipeline development time by 50%.",
      "Architected a lake house using Parquet and Apache Iceberg with Medallion architecture, enabling schema evolution and boosting query performance through partitioning and Z-order clustering.",
      "Automated ETL/ELT workflows with Python, PySpark, Jenkins, Airflow, Hadoop, and OpenShift, leveraging GenAI-assisted validation and documentation workflows using enterprise LLM APIs to cut manual effort by 5–9 hours per day and improve deployment consistency.",
      "Managed sensitive PII/PHI/PCI datasets under GDPR, SOX, CCPA, and HIPAA compliance, implementing data governance frameworks, metadata standards, lineage tracking, and EDQ policies, reducing quality issues by 25%.",
      "Led and mentored 10+ junior engineers, conducted code reviews, and translated stakeholder requirements into scalable pipelines using Agile/Scrum practices and JIRA for sprint planning, user stories, and defect tracking, improving delivery velocity and team performance by 35%.",
    ],
  },
  {
    title: "Data Analyst Lead",
    job: "Capgemini America Inc",
    date: "Feb. 2020 - Mar. 2022",
    location: "New Jersey, USA",
    contents: [
      "Led large-scale data migrations from Teradata and Informatica to Snowflake using AWS Glue, DMS, S3, NiFi, Sqoop, SnowSQL, Snowpipe, and Python, improving data integrity and migration accuracy through automated quality checks.",
      "Executed end-to-end ETL/ELT healthcare data migrations from BW and SAP S/4HANA to Oracle using SAP BODS, resolving pipeline failures through detailed job monitoring, log analysis, and root-cause diagnostics to eliminate processing delays.",
      "Analyzed healthcare billing KPIs and financial trends using SQL and Power BI, producing cost-optimization insights that improved forecasting accuracy and budgeting decisions across business units.",
    ],
  },
  {
    title: "Data Analyst",
    job: "Ana-Data Consulting Inc",
    date: "Jun. 2019 - Feb. 2020",
    location: "New Jersey, USA",
    contents: [
      "Analyzed JPMorgan Emerging Market Bond Index data using Moody's bond factor models, SQL, Excel, and ML techniques (regression, clustering) in R/Python, improving risk-assessment accuracy by 20% and reducing manual analysis time by 30%.",
      "Built interactive Power BI and Tableau dashboards for e-commerce sales, forecasting, and customer retention KPIs, enabling real-time visibility and improving decision-making efficiency by 35%.",
    ],
  },
  {
    title: "Data Engineer",
    job: "Tata Consultancy Services Pvt. Ltd",
    date: "Jun. 2016 - Aug. 2018",
    location: "Mumbai, India",
    contents: [
      "Engineered financial reporting and BI dashboards using SAP Business Intelligence, improving data accessibility and accelerating decision making cycles for client stakeholders by 25%.",
      "Automated production migration workflows using Informatica PowerCenter, ILM, and IDQ, implementing archival and data quality controls; integrated ServiceNow for incident and change management, reducing manual effort by 8 hours/day.",
    ],
  },
];

export const skills = {
  dataEngineering: ["Apache Spark", "Hadoop", "Airflow", "Kafka", "NiFi", "Databricks", "Sqoop"],
  databases: ["MySQL", "PostgreSQL", "Oracle", "SQL Server", "Teradata", "Snowflake", "Redshift", "RDS", "Aurora", "BigQuery", "Hive", "Athena", "Presto"],
  cloud: ["AWS", "Azure", "GCP"],
  etl: ["AWS Glue", "DMS", "SCT", "Azure Data Factory", "Informatica PowerCenter", "SAP BODS", "Jenkins", "OpenShift"],
  bi: ["Tableau", "Power BI", "Advanced Excel", "SAP BI", "SAS", "Unidash"],
  ml: ["NumPy", "Pandas", "Scikit-Learn", "TensorFlow", "PyTorch", "Keras", "SciPy", "Matplotlib"],
  devops: ["Kubernetes", "Dynatrace", "Informatica IDQ", "Oracle EDQ", "RMT"],
  tools: ["Jupyter", "VS Code", "PyCharm", "Eclipse", "RStudio", "Spyder", "GitHub", "PuTTY"],
  collaboration: ["JIRA", "ServiceNow", "Confluence", "SharePoint", "Visio", "Mural"],
};

export const certifications = ["AWS", "Azure", "GCP", "Databricks", "SQL Server", "Power BI", "Tableau", "Google Analytics"];

export const education = [
  {
    degree: "Master of Science",
    field: "Information Technology and Analytics",
    school: "Rutgers University — Rutgers Business School",
    location: "Newark, NJ",
    date: "May. 2018 - Jan. 2020",
  },
  {
    degree: "Bachelor of Technology",
    field: "Electrical and Electronics Engineering",
    school: "Sastra University",
    location: "Thanjavur, India",
    date: "May. 2012 - May. 2016",
  },
];
