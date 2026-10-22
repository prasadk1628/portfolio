import type { BarDatum } from '../components/BarChart'

// Every figure below is documented in the resume / CLAUDE.md source-of-truth.
export const itemsPerSession: BarDatum[] = [
  { label: 'Deep Consumers', value: 65.28, display: '65.28', tone: 'consumer' },
  { label: 'Deep Engagers', value: 50.79, display: '50.79', tone: 'engaged' },
]

export const likesPerSession: BarDatum[] = [
  { label: 'Deep Engagers', value: 9.18, display: '9.18', tone: 'engaged' },
  { label: 'Deep Consumers', value: 4.09, display: '4.09', tone: 'consumer' },
]

export const loopRate: BarDatum[] = [
  { label: 'Deep Consumers', value: 29, display: '29%', tone: 'consumer' },
  { label: 'All sessions', value: 13.34, display: '13.34%', tone: 'overall' },
  { label: 'Light Passive', value: 4.56, display: '4.56%', tone: 'passive' },
]

export const pipeline = [
  { tool: 'Python', text: 'Prepared the interaction data.' },
  { tool: 'SQLite', text: 'Held 855K+ behavioral events in a queryable database.' },
  { tool: 'SQL', text: 'Turned raw interactions into session-level metrics.' },
  { tool: 'Power BI', text: 'Four-page report presenting the findings and product recommendations.' },
]

export const skills = [
  { group: 'Analysis', items: 'Data cleaning and validation, EDA and anomaly detection, behavioral segmentation, cohort and retention analysis, KPI design, feature engineering' },
  { group: 'Languages and databases', items: 'Python (Pandas, NumPy, Scikit-learn), SQL (CTEs, window functions), MySQL, Oracle, SQLite' },
  { group: 'Visualization and BI', items: 'Power BI, Tableau, Streamlit, Plotly, Matplotlib, Seaborn, Jupyter' },
  { group: 'Engineering', items: 'Git and GitHub, Linux, VS Code, QA and testing' },
]

export const experience = [
  {
    dates: 'May 2026 to June 2026',
    role: 'Data Analytics Intern',
    org: 'Decodelabs, remote',
    points: [
      'Cleaned and validated e-commerce datasets using Python and Pandas, resolving null values, duplicates, and inconsistent formatting.',
      'Built NumPy-based financial data validation checks to flag unexpected values.',
      'Maintained reproducible, documented Jupyter workflows.',
    ],
  },
  {
    dates: 'December 2023 to June 2024',
    role: 'Quality Control Intern',
    org: 'Kernex Microsystems India Ltd., Hyderabad',
    points: [
      'Validated PCB and TCAS module data for a safety-critical railway system, checking inputs and outputs for accuracy.',
      'Performed RFID-based train-position data validation and monitored serial data exchange using PuTTY.',
      'Investigated and documented anomalies, test results, and quality-control findings.',
    ],
  },
]

export const education = [
  { name: 'B.Tech, Computer Science and Engineering', where: 'Methodist College of Engineering and Technology, Hyderabad', detail: '2024 to 2027 (in progress), CGPA 8.3' },
  { name: 'Diploma, Electronics and Video Engineering', where: 'Government Institute of Electronics, Hyderabad', detail: '2021 to 2024, CGPA 8.7, top 15%' },
]

export const certifications = [
  { name: 'Data Analytics Essentials', issuer: 'Cisco Networking Academy', when: 'May 2026', simulation: false },
  { name: 'Data Analytics job simulation', issuer: 'Deloitte Australia, on Forage', when: 'August 2026', simulation: true },
  { name: 'Credit Analyst job simulation', issuer: 'Standard Chartered, on Forage', when: 'August 2026', simulation: true },
]
