export interface Project {
    id: string;
    title: string;
    description: string;
    highlight: string;
    tags: string[];
    githubUrl?: string;
    liveUrl?: string;
    image?: string;
}

export interface AutomationItem {
    id: string;
    title: string;
    tech: string;
    description: string;
    icon: "printer" | "spreadsheet" | "terminal";
}

export interface TechGroup {
    category: string;
    items: string[];
}

export const SITE_INFO = {
    brand: "haim-dev",
    role: "Fullstack & Mobile Developer",
    tagline:
        "I build practical web & mobile apps, clean APIs, and automation tools that eliminate repetitive manual work.",
    email: "your.email@example.com", // תחליף למייל שלך
    github: "https://github.com/your-username", // תחליף ליוזר שלך
    linkedin: "https://linkedin.com/in/your-profile", // תחליף ללינקדין שלך
    cvPath: "/cv.pdf", // תשים את קובץ הקו"ח בתיקיית public/cv.pdf
};

export const FEATURED_PROJECTS: Project[] = [
    {
        id: "shift-salary-tracker",
        title: "Shift & Salary Tracker",
        description:
            "Android mobile app for managing work shifts and calculating salaries in real time.",
        highlight:
            "Full RTL & Dark Mode support, SafeAreaView handling on Android, real-time wage calculations, and Google Play closed testing.",
        tags: ["React Native", "Expo", "TypeScript", "RTL", "Dark Mode"],
        githubUrl: "https://github.com/your-username/shift-tracker",
    },
    {
        id: "spiral-splitter",
        title: "spiral-splitter",
        description:
            "Local Python backend service for controlled data processing and API orchestration.",
        highlight:
            "Separated configuration via external .env file, virtual environment isolation, and reliable Uvicorn deployment on Ubuntu Linux.",
        tags: ["Python", "FastAPI", "Uvicorn", "Linux"],
        githubUrl: "https://github.com/your-username/spiral-splitter",
    },
    {
        id: "expense-revenue-api",
        title: "Expense & Revenue Tracker API",
        description:
            "RESTful backend API for tracking cash flow, categories, and transaction history.",
        highlight:
            "Clean REST architecture, server-side financial logic, and structured data validation.",
        tags: ["Node.js", "JavaScript", "TypeScript", "REST API"],
        githubUrl: "https://github.com/your-username/expense-tracker-api",
    },
];

export const AUTOMATION_TOOLS: AutomationItem[] = [
    {
        id: "batch-pdf-print",
        title: "Batch PDF Sequential Print",
        tech: "PowerShell · XML PrintTicket",
        description:
            "Portable script that prints PDF batches in strict sequential order so a Ricoh office printer staples each document separately without admin rights.",
        icon: "printer",
    },
    {
        id: "tenant-data-extractor",
        title: "Tenant Data Extractor",
        tech: "Excel VBA",
        description:
            "Macro that extracts multi-row tenant data blocks delimited by specific bottom borders directly from office spreadsheets.",
        icon: "spreadsheet",
    },
    {
        id: "cli-text-processing",
        title: "CLI Text Processing",
        tech: "Bash · awk · sed",
        description:
            "Linux/Ubuntu terminal workflows and scripting utilities for fast text manipulation and automation.",
        icon: "terminal",
    },
];

export const TECH_STACK: TechGroup[] = [
    {
        category: "Frontend & Mobile",
        items: ["React", "Next.js (App Router)", "TypeScript", "React Native (Expo)", "Tailwind CSS"],
    },
    {
        category: "Backend & APIs",
        items: ["Node.js", "Python", "FastAPI", "Prisma", "REST APIs"],
    },
    {
        category: "Tools & Automation",
        items: ["Linux (Ubuntu)", "Git", "Bash", "PowerShell", "Excel VBA"],
    },
];