export const profile = {
  github: 'https://github.com/PRASHANTthm7',
  linkedin: 'https://www.linkedin.com/in/---prashant-rana',
  email: 'parshantrana680@gmail.com',
  resume: 'Prashant_Rana_Resume.pdf'
};
export const projects = [
  {
    id: 'market-lens',
    title: 'Market Lens',
    category: 'Equity research · Financial analytics',
    image: 'assets/market-lens.svg',
    alt: 'Market Lens illustration showing a sample price chart and NSE, BSE and global market choices',
    summary: 'Explore Indian and global stocks, compare price forecasts and estimate investment returns.',
    description: 'I built Market Lens to bring price history, company news and investment scenarios into one stock research dashboard.',
    tags: ['Python', 'FastAPI', 'React', 'Docker'],
    features: [
      'Search by company or ticker across NSE, BSE and international listings.',
      'Compare daily Indian share prices across providers and flag conflicting or stale data before forecasting.',
      'Choose an investment amount and time horizon to estimate returns in the stock’s quote currency.',
      'Review company headlines and upcoming events even when a forecast is unavailable.'
    ],
    note: 'The preview is illustrative. Forecasts are estimates, and market quotes may be delayed.'
  },
  {
    "id": "dlite",
    "summary": "Real-time chat with group conversations, video calls and an AI assistant.",
    "title": "D-Lite",
    "category": "Real-time communication",
    "image": "assets/d-lite.jpg",
    "alt": "D-Lite messaging platform landing page",
    "description": "A chat app that brings direct messages, group conversations, voice and video calls, and an AI assistant into one interface.",
    "tags": [
      "Next.js",
      "FastAPI",
      "Supabase",
      "Socket.IO"
    ],
    "features": [
      "I designed the conversation navigation and worked on message storage with Supabase.",
      "Socket.IO keeps typing indicators and online status up to date.",
      "Separate services handle calls and streaming AI responses."
    ],
    "note": "",
    "repo": "https://github.com/PRASHANTthm7/D-LITE-CHATAPP",
    "demo": ""
  },
  {
    "id": "sales",
    "summary": "Drafts tailored outreach emails from job listings and portfolio links.",
    "title": "SalesScribe AI",
    "category": "AI · Sales automation",
    "description": "Turn a job posting into a tailored outreach email with examples of work relevant to the role.",
    "tags": [
      "Python",
      "Streamlit",
      "Groq",
      "LangChain"
    ],
    "features": [
      "The app extracts job listings from a company careers page.",
      "It searches a vector database for portfolio links that match the skills in each listing.",
      "It generates an email draft that connects those examples to the hiring team’s needs."
    ],
    "repo": "https://github.com/PRASHANTthm7/SalesScribe"
  },
  {
    "id": "stock",
    "summary": "A forecasting prototype exploring stock returns and volatility.",
    "title": "StockVision AI",
    "category": "Machine learning · Prototype",
    "image": "assets/forecast.svg",
    "alt": "Illustrative forecast chart, not actual model output",
    "description": "I analyzed Yahoo Finance data and explored how a model could forecast price trends over five years.",
    "tags": [
      "Python",
      "Pandas",
      "NumPy"
    ],
    "features": [
      "Processed Yahoo Finance time series with Pandas and NumPy.",
      "Plotted prices, returns and historical volatility with Matplotlib and Seaborn."
    ],
    "note": "November 2026 · The chart is illustrative and does not show model predictions.",
    "repo": "",
    "demo": ""
  },
  {
    "id": "blog",
    "summary": "Separate services for blog posts, comments and user accounts.",
    "title": "Blog Microservices",
    "category": "Backend development",
    "description": "A blogging project that separates user accounts, posts and comments into independently running services.",
    "tags": [
      "Docker Compose",
      "PostgreSQL",
      "pgAdmin"
    ],
    "features": [
      "Each service has its own PostgreSQL database and persistent storage.",
      "Docker Compose connects the services and databases over a shared network.",
      "The repository also includes a monolithic blog for comparison."
    ],
    "repo": "https://github.com/PRASHANTthm7/MICROSERVICES"
  },
  {
    "id": "clean",
    "summary": "A dashboard concept to flag missing values, duplicates and outliers.",
    "title": "DataClean AI",
    "category": "Data quality · Concept",
    "description": "I designed a dashboard concept for comparing data quality before and after automated cleaning.",
    "tags": [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn"
    ],
    "features": [
      "I identified four checks for incoming datasets — missing values, duplicate records, outliers and inconsistent formats.",
      "I proposed a Python preprocessing workflow and a side-by-side view to review its effects."
    ],
    "note": "November 2026 · Proposed workflow and dashboard design."
  },
  {
    "id": "portfolio",
    "summary": "My analytics portfolio with 3D effects and an interactive margin chart.",
    "image": "assets/portfolio-preview.jpg",
    "alt": "Portfolio homepage with orange portrait frame",
    "title": "Interactive Portfolio",
    "category": "Front-end development",
    "description": "This site pairs a pointer-responsive portrait with project case studies and a downloadable résumé.",
    "tags": [
      "React",
      "Tailwind CSS",
      "Vite"
    ],
    "features": [
      "CSS perspective gives the portrait and floating icons different depths.",
      "The 3D switch controls the movement and typing effect. The site starts in still mode when reduced motion is enabled.",
      "Project details open in native dialogs so visitors can return to the same spot on the page."
    ],
    "repo": "https://github.com/PRASHANTthm7/PORTFOLIO"
  }
];

export const asset = path => import.meta.env.BASE_URL + path;
