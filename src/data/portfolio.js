/**
 * Central, editable content for the whole portfolio.
 * Edit values here — components render whatever is present and hide anything left empty.
 *
 * Search for "TODO" to find values you still need to supply or verify.
 */

export const profile = {
  name: 'Paruchuri Divya Sai Srinivas',
  shortName: 'Divya',
  initials: 'PD',
  headline: 'Computer Science Engineer | Cloud & AI Enthusiast | Software Developer',
  roles: ['Cloud', 'AI', 'Automation', 'Software'],
  intro:
    'I am a Computer Science Engineering student passionate about building practical technology solutions through cloud computing, artificial intelligence, automation and software development. I enjoy exploring emerging technologies and transforming ideas into meaningful applications.',
  resume: '/resume/resume.pdf',
}

/** Commands typed out in the hero terminal. `accent` highlights the output in green. */
export const terminal = [
  { cmd: 'whoami', out: ['Paruchuri Divya Sai Srinivas'] },
  { cmd: 'cat role.txt', out: ['B.Tech CSE @ KL University · 2023 – 2027', 'Intern @ Evernorth Health Services'] },
  { cmd: 'ls skills/', out: ['python  java  javascript  sql  react  aws  azure  genai'] },
  { cmd: 'echo $FOCUS', out: ['cloud · ai · automation · software'], accent: true },
]

export const links = {
  linkedin: 'https://linkedin.com/in/sai-srinivas-paruchuri/',
  // TODO: add your GitHub profile URL, e.g. 'https://github.com/your-username'
  github: '',
  email: 'saisrinivas162118@gmail.com',
}

export const about = {
  summary:
    'I am pursuing a B.Tech in Computer Science Engineering with a specialization in Cloud Infrastructure & Edge Computing. My interests span cloud computing, AI and Agentic AI, Java, Python, automation and software development.',
  facts: [
    { label: 'Degree', value: 'B.Tech, Computer Science Engineering' },
    { label: 'University', value: 'KL University / KLH, Bowrampet, Hyderabad' },
    { label: 'Specialization', value: 'Cloud Infrastructure & Edge Computing' },
    { label: 'Duration', value: '2023 – 2027' },
    // TODO: verify CGPA before publishing. `verify: true` shows a marker in dev mode only.
    { label: 'CGPA', value: '8.65', verify: true },
  ],
  interests: [
    'Cloud Computing',
    'Artificial Intelligence',
    'Agentic AI',
    'Java',
    'Python',
    'Automation',
    'Software Development',
  ],
}

export const skills = [
  { category: 'Programming', icon: 'code', items: ['Java', 'Python', 'JavaScript'] },
  { category: 'Frontend', icon: 'layout', items: ['HTML', 'CSS', 'React'] },
  { category: 'Backend', icon: 'server', items: ['Node.js', 'Express.js', 'REST APIs'] },
  { category: 'Database', icon: 'database', items: ['PostgreSQL', 'MongoDB', 'SQL'] },
  {
    category: 'Cloud',
    icon: 'cloud',
    items: ['AWS', 'Microsoft Azure', 'Oracle Cloud Infrastructure'],
  },
  {
    category: 'AI & Automation',
    icon: 'sparkles',
    items: [
      'Generative AI',
      'Agentic AI concepts',
      'Prompt engineering',
      'Automation Anywhere',
    ],
  },
  { category: 'Tools', icon: 'wrench', items: ['Git', 'GitHub', 'VS Code', 'Cursor'] },
]

export const experience = [
  {
    company: 'Evernorth Health Services',
    role: 'Intern',
    period: '', // TODO: add dates if you wish to show them
    // High-level, approved-to-share description only. Do not add internal project names,
    // systems, code, datasets, business processes or confidential details.
    points: [
      'Gained exposure to Python-based PDF and Excel data extraction.',
      'Explored transforming structured information into JSON.',
      'Learned about GenAI and Agentic AI workflows and prompt engineering.',
    ],
    tags: ['Python', 'JSON', 'GenAI', 'Agentic AI', 'Prompt Engineering'],
  },
  {
    company: 'Oasis Infobyte',
    role: 'Data Analytics Intern',
    period: 'Sep – Oct 2025',
    points: [
      'Worked with Python and Pandas for exploratory data analysis.',
      'Used Excel and data visualization techniques.',
    ],
    tags: ['Python', 'Pandas', 'EDA', 'Excel', 'Data Visualization'],
  },
  {
    company: 'Future Interns',
    role: 'Full Stack Web Development Intern',
    period: 'Aug – Sep 2025',
    points: [
      'Worked with React and JavaScript on full stack web development tasks.',
      'Used REST APIs as part of web development.',
    ],
    tags: ['React', 'JavaScript', 'REST APIs', 'Web Development'],
  },
]

export const projects = [
  {
    title: 'AI-Driven Customer Support System',
    description:
      'A customer support platform with ticket management, authentication and AI-assisted responses powered by the Gemini API.',
    features: ['Ticket management', 'JWT authentication', 'AI-assisted customer support'],
    tech: ['Node.js', 'Express.js', 'PostgreSQL', 'JWT', 'Gemini API'],
    github: '', // TODO: optional repository URL
    demo: '', // TODO: optional live demo URL
  },
  {
    title: 'Restaurant Reservation System',
    description:
      'A full stack reservation application for managing bookings, checking table availability and authenticating users.',
    features: ['Reservation management', 'Availability checking', 'Authentication'],
    tech: ['React', 'Node.js', 'Express.js', 'PostgreSQL'],
    github: '',
    demo: '',
  },
  {
    title: 'AI Student Performance Predictor',
    description:
      'A machine learning project that analyses a student dataset and predicts academic performance.',
    features: ['Dataset analysis', 'ML-based performance prediction'],
    tech: ['Python', 'Pandas', 'Matplotlib', 'Scikit-learn'],
    github: '',
    demo: '',
  },
]

/**
 * Certifications. Optional fields: `issuer`, `date`, `credentialId`, `url`.
 * Fields left empty are hidden; the "Verify" link appears only when `url` is set.
 * TODO: fill in dates, credential IDs and verification URLs from your certificates.
 */
export const certifications = [
  { name: 'AWS Cloud Practitioner', issuer: 'Amazon Web Services', date: '', credentialId: '', url: '' },
  { name: 'AWS Solutions Architect', issuer: 'Amazon Web Services', date: '', credentialId: '', url: '' },
  { name: 'Oracle Cloud Infrastructure Architect Associate', issuer: 'Oracle', date: '', credentialId: '', url: '' },
  { name: 'Microsoft Azure AI-900', issuer: 'Microsoft', date: '', credentialId: '', url: '' },
  { name: 'Aviatrix Multicloud Network Associate', issuer: 'Aviatrix', date: '', credentialId: '', url: '' },
  { name: 'MongoDB Associate Developer', issuer: 'MongoDB', date: '', credentialId: '', url: '' },
  { name: 'Automation Anywhere Advanced Automation Professional', issuer: 'Automation Anywhere', date: '', credentialId: '', url: '' },
  { name: 'Salesforce Agentblazer Skills', issuer: 'Salesforce', date: '', credentialId: '', url: '' },
]

export const education = [
  {
    institution: 'KL University / KLH',
    degree: 'B.Tech, Computer Science Engineering',
    period: '2023 – 2027',
    score: '',
    note: 'Specialization in Cloud Infrastructure & Edge Computing',
  },
  {
    institution: 'Narayana Junior College',
    degree: 'Intermediate (MPC)',
    period: '2021 – 2023',
    score: '84.9%',
    note: '',
  },
  {
    institution: 'Gowtham Model School',
    degree: 'Class 10',
    period: '2021',
    score: '100%',
    note: '',
  },
]

export const beyond = {
  image: '/images/peace.jpg',
  quote: 'Calm mind, curious heart.',
  intro:
    'Outside of tech, I recharge with things that keep me grounded. They teach me patience, focus and balance, which I carry back into everything I build.',
  hobbies: [
    { icon: 'sports', title: 'Sports', text: 'Staying active keeps my energy and team spirit high.' },
    { icon: 'fish', title: 'Aquarium fish keeping', text: 'A small underwater world that rewards patience and care.' },
    { icon: 'book', title: 'Reading books', text: 'New ideas and perspectives, one page at a time.' },
    { icon: 'spirit', title: 'Spirituality', text: 'Quiet reflection that keeps me calm and centred.' },
  ],
  values: ['Continuous learning', 'Discipline', 'Curiosity', 'Honesty', 'Perseverance', 'Kindness', 'Personal growth'],
}

export const navItems = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'education', label: 'Education' },
  { id: 'beyond', label: 'Beyond' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
]
