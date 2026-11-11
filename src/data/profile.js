// EDIT EVERYTHING HERE. All content below comes from your resume (public/Mohamed_sameer_M_resume.pdf).

export const profile = {
  name: 'Mohamed Sameer M',
  title: 'AI & Data Science | Data Analyst | Data Science Fresher',
  headline: 'Turning Data Into Meaningful Insights.',
  intro:
    'Final-year B.Tech Artificial Intelligence and Data Science student with hands-on project experience in Python, SQL, Power BI and data science. Seeking Data Analyst or Data Science fresher roles.',
  email: 'mmsameer2006@gmail.com',
  githubUser: 'mmsameer2006',
  github: 'https://github.com/mmsameer2006',
  linkedin: 'https://www.linkedin.com/in/mohamed-sameer-m-13893636b/',
  resume: '/Mohamed_sameer_M_resume.pdf',
  photo: '/profile.jpg', // optional: add public/profile.jpg (square). A placeholder shows until then.
  siteUrl: 'https://portfolio-mohamed-sameer2.vercel.app', // matches the live Vercel link on your GitHub repo
  seeking: 'Data Analyst and Data Science fresher roles',
}

// The quick summary strip under the hero.
export const glance = [
  { label: 'Who I am', value: 'Final-year B.Tech AI & Data Science student' },
  { label: 'Core skills', value: 'Python · SQL · Power BI · Pandas · Scikit-learn' },
  { label: 'Projects built', value: 'Expense settlement app · HR dashboard · Sales analyzer' },
  { label: 'Looking for', value: profile.seeking },
]

export const aboutText =
  'Final-year B.Tech Artificial Intelligence and Data Science student with hands-on project experience in Python, SQL, Power BI and data science. I have built analytical dashboards, cleaned and visualized real-world datasets, and applied foundational machine learning techniques through academic and personal projects. I completed a Power BI internship and I am seeking Data Analyst or Data Science fresher roles.'

export const aboutPoints = [
  'B.Tech – Artificial Intelligence and Data Science (Final Year)',
  'Dhanalakshmi Srinivasan Engineering College, Perambalur, Tamil Nadu',
  'HCL GUVI – Data Science (currently pursuing)',
  'Completed Power BI internship at Cognifyz IT Solutions',
  'Seeking Data Analyst or Data Science fresher roles',
]

export const skillGroups = [
  { name: 'Programming', icon: 'code', items: ['Python', 'Object-Oriented Programming (OOP)'] },
  { name: 'Data Analytics', icon: 'db', items: ['Data Cleaning', 'Data Preprocessing', 'Exploratory Data Analysis (EDA)', 'Statistics', 'Data Analysis'] },
  { name: 'Visualization & BI', icon: 'chart', items: ['Power BI', 'DAX', 'Power Query', 'Excel', 'Data Visualization', 'KPI Development', 'Matplotlib', 'Seaborn'] },
  { name: 'Database', icon: 'db', items: ['SQL', 'PostgreSQL'] },
  { name: 'Data Science / ML', icon: 'brain', items: ['Pandas', 'NumPy', 'Scikit-learn', 'Regression', 'Classification', 'Clustering', 'Model Evaluation'] },
  { name: 'Tools', icon: 'tools', items: ['Jupyter Notebook', 'VS Code', 'Git', 'GitHub'] },
]

// `repo` = GitHub repo name (used for the GitHub button). Add `demo: 'https://…'` for a Live Demo button.
export const builtProjects = [
  {
    title: 'Google Pay Expense Sharing System', // <- change here if you renamed the project title
    icon: 'wallet',
    repo: 'Google-pay-Expense-Sharing', // <- change here if you renamed the GitHub repo (exact repo name)
    demo: '#gpay-demo', // interactive demo section on this page; remove this line if no #gpay-demo section exists
    description:
      "Built an object-oriented Python application inspired by Google Pay split expenses to log shared trip costs, validate payer names and amounts, and compute each person's equal share and net balance. Implemented a two-pointer greedy settlement algorithm to minimize payments, settling a ₹13,910 three-person trip (4 expenses) in just 2 transactions.",
    tech: ['Python', 'OOP', 'Greedy Algorithm', 'Jupyter Notebook'],
  },
  {
    title: 'HR Analytics Dashboard',
    icon: 'users',
    repo: 'HR---Analytics-Dashboard',
    description:
      'Developed a multi-page interactive Power BI dashboard analyzing headcount, attrition, performance and salary trends for a 1,000-employee dataset. Prepared data with Power Query and built DAX measures for KPIs such as active headcount, attrition rate and average salary.',
    tech: ['Power BI', 'DAX', 'Power Query', 'Excel'],
  },
  {
    title: 'Python Sales Data Analyzer',
    icon: 'chart',
    repo: 'python-sales-data-analyzer',
    description:
      'Built a Python pipeline to clean sales data (duplicates, nulls, invalid values) and compute 10 business KPIs including revenue, order value and top products. Generated visualizations of monthly trends and sales by category, city, product and payment mode to support business insights.',
    tech: ['Python', 'Pandas', 'NumPy', 'Matplotlib'],
  },
]

export const experience = [
  {
    role: 'Power BI Intern',
    org: 'Cognifyz IT Solutions (Remote)',
    statusNote: 'Completed',
    period: 'Aug 2026 – Sep 2026',
    points: [
      'Developed interactive Power BI dashboards using structured datasets.',
      'Performed data transformation and preparation for analytical reporting.',
      'Created KPI-driven visualizations and dashboard navigation.',
      'Completed assigned Power BI internship tasks and delivered business-oriented reports.',
    ],
  },
]

export const education = [
  {
    title: 'B.Tech – Artificial Intelligence and Data Science',
    place: 'Dhanalakshmi Srinivasan Engineering College, Perambalur, Tamil Nadu',
    note: 'Final Year',
    icon: 'cap',
  },
  {
    title: 'HCL GUVI – Data Science',
    place: 'Course / Certification',
    note: 'Currently pursuing',
    icon: 'book',
  },
]

// Empty on purpose: the resume lists no completed certificate. Add one when you have it:
// { title, issuer, image: '/certs/file.png', link: 'https://…' }
export const certificates = []