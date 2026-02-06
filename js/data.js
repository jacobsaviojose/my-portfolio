const portfolioData = {
    profile: {
        name: "Savio Jose",
        title: "Angular Developer | Frontend Engineer",
        tagline: "3+ Years Building Production Applications for 10,000+ Users",
        description: "Angular developer with 3+ years building enterprise HR & payroll systems. Expert in component architecture, RxJS state management, and performance optimization. Delivered production applications serving 10,000+ employees with 99.9% uptime and zero critical bugs for 6+ months.",
        contact: {
            phone: "7994606393",
            email: "jacobsaviojose@gmail.com",
            location: "India",
            linkedin: "https://www.linkedin.com/in/savio-jose-b62aa1243/",
            github: "https://github.com/jacobsaviojose"
        }
    },
    projects: [
        {
            title: "Attendance Management System",
            category: "Enterprise Application",
            description: "Engineered attendance tracking system processing 10,000+ employee records daily. Implemented multi-level approval workflows reducing HR processing time by 60%. Built CSV import engine handling 50,000+ rows with real-time validation and error reporting.",
            tags: ["Angular 15", "TypeScript", "RxJS", "Bootstrap 5", "REST API"],
            highlights: ["10K+ Daily Records", "60% Time Reduction", "50K+ Row Processing"]
        },
        {
            title: "HR & Payroll Dashboard",
            category: "Data Visualization",
            description: "Architected real-time HR analytics dashboard with ngx-charts and FullCalendar, visualizing payroll data for 5,000+ employees. Implemented lazy-loaded modules reducing initial load time by 40%. Built dynamic report generator with PDF/Excel export supporting 20+ customizable templates.",
            tags: ["Angular Material", "ngx-charts", "FullCalendar", "Chart.js", "PDF Export"],
            highlights: ["5K+ Employees", "40% Faster Load", "20+ Report Templates"]
        },
        {
            title: "Employee Self-Service Portal",
            category: "User Interface",
            description: "Developed mobile-first employee self-service portal serving 3,000+ daily active users. Implemented reactive forms with real-time validation reducing form errors by 75%. Optimized for mobile with 95+ Lighthouse score and offline-capable PWA features.",
            tags: ["Responsive Design", "SCSS", "Angular Forms", "Mobile-First", "PWA"],
            highlights: ["3K+ Daily Users", "75% Error Reduction", "95+ Lighthouse Score"]
        },
        {
            title: "Shift & Schedule Management",
            category: "Complex Operations",
            description: "Built shift scheduling system with Angular CDK drag-and-drop, managing 500+ employees across 15 departments. Implemented conflict detection algorithm preventing double-bookings with 99.9% accuracy. Optimized bulk import processing 10,000 shift assignments in under 3 seconds.",
            tags: ["Angular CDK", "State Management", "Performance Tuning", "Validation"],
            highlights: ["500+ Employees", "99.9% Accuracy", "10K Shifts in 3s"]
        },
        {
            title: "Approval Workflows System",
            category: "Business Logic",
            description: "Engineered multi-tier approval workflow engine processing 1,000+ requests daily across 5 approval levels. Integrated email notification system with template engine supporting 15+ notification types. Built delegation mechanism with audit logging tracking 50,000+ approval actions annually.",
            tags: ["Workflow Engine", "Email Integration", "Audit Logs", "Security"],
            highlights: ["1K+ Daily Requests", "5 Approval Levels", "50K+ Annual Actions"]
        },
        {
            title: "Reporting & Analytics Module",
            category: "Data Processing",
            description: "Architected reporting engine with RxJS-based filter pipeline supporting 25+ filter combinations. Implemented client-side caching reducing API calls by 70%. Built multi-format export service generating 1,000+ reports monthly with optimized memory management for large datasets (100K+ rows).",
            tags: ["Data Processing", "Export Utilities", "Caching", "Performance"],
            highlights: ["25+ Filter Types", "70% Fewer API Calls", "100K+ Row Export"]
        },
        {
            title: "Developer Portfolio Website",
            category: "Personal Project",
            description: "Designed and developed modern, responsive portfolio using Vanilla JavaScript, HTML5, and SCSS. Implemented glassmorphism UI with smooth animations, mobile-first design, and 95+ Lighthouse performance score. Built without frameworks to demonstrate core web development skills and performance optimization.",
            tags: ["Vanilla JavaScript", "HTML5", "SCSS", "Responsive Design", "Performance"],
            highlights: ["Framework-Free", "95+ Performance Score", "Modern UI/UX"]
        }
    ],
    skills: [
        {
            category: "Angular Expertise",
            items: ["Angular 8-15 (3+ years production)", "Component Architecture & Lazy Loading", "RxJS & Reactive Programming", "Angular Material & CDK", "Route Guards & HTTP Interceptors", "OnPush Change Detection"]
        },
        {
            category: "Frontend Technologies",
            items: ["TypeScript 4+ (Advanced)", "HTML5 & Semantic Markup", "SCSS & CSS3 (BEM, Mobile-First)", "Bootstrap 5 & Metronic Theme", "Responsive Design & Accessibility"]
        },
        {
            category: "State & Data Management",
            items: ["RxJS Observables & Operators", "BehaviorSubject & ReplaySubject", "REST API Integration", "JWT Authentication & Tokens", "Local Storage & Session Management"]
        },
        {
            category: "Performance & Optimization",
            items: ["Lazy Loading & Code Splitting", "Virtual Scrolling for Large Datasets", "Debouncing & Throttling", "Bundle Size Optimization", "Memory Leak Prevention"]
        },
        {
            category: "UI Libraries & Visualization",
            items: ["ngx-charts & Chart.js", "FullCalendar Integration", "Font Awesome Icons", "Custom Animation Libraries"]
        },
        {
            category: "Development Tools & Practices",
            items: ["Git & GitHub (Feature Branch)", "VS Code & Extensions", "Chrome DevTools & Profiling", "Angular CLI & npm", "Postman API Testing"]
        },
        {
            category: "Backend Integration",
            items: ["REST API Design & Consumption", "Delphi Backend Integration", "SQL Query Optimization", "Error Handling & Retry Logic"]
        },
        {
            category: "Security Best Practices",
            items: ["Role-Based Access Control (RBAC)", "XSS & CSRF Prevention", "Input Validation & Sanitization", "CORS Configuration"]
        }
    ],
    achievements: [
        {
            title: "Performance Optimization",
            description: "Reduced application initial load time from 8s to 4.8s (40% improvement) through lazy loading, code splitting, and OnPush change detection across 50+ components"
        },
        {
            title: "Component Library Development",
            description: "Architected reusable component library with 50+ components (forms, tables, modals, charts) reducing feature development time by 30% and ensuring UI consistency"
        },
        {
            title: "Production Stability",
            description: "Maintained zero critical production bugs for 6+ months serving 10,000+ users through comprehensive error handling, input validation, and defensive programming"
        },
        {
            title: "Code Quality & Mentorship",
            description: "Conducted 100+ code reviews, established Angular style guide, and mentored 3 junior developers in component architecture and RxJS best practices"
        }
    ],
    certifications: [
        {
            name: "Angular - The Complete Guide",
            issuer: "Udemy",
            year: "2023"
        },
        {
            name: "TypeScript Advanced Concepts",
            issuer: "Online Platform",
            year: "2023"
        },
        {
            name: "Responsive Web Design",
            issuer: "FreeCodeCamp",
            year: "2022"
        }
    ],
    education: [
        {
            degree: "Bachelor of Computer Applications (BCA)",
            institution: "Mahatma Gandhi University",
            location: "Kerala, India",
            year: "2022"
        }
    ],
    languages: [
        {
            name: "English",
            proficiency: "Professional Working Proficiency"
        },
        {
            name: "Hindi",
            proficiency: "Professional Working Proficiency"
        },
        {
            name: "Malayalam",
            proficiency: "Native"
        },
        {
            name: "Tamil",
            proficiency: "Professional Working Proficiency"
        }
    ],
    experience: {
        total: "3+ Years",
        current: {
            role: "Angular Developer",
            duration: "2022 - Present",
            teamSize: "5-10 developers",
            projectType: "Enterprise HR & Payroll System"
        },
        industries: ["Enterprise Software", "HR Tech", "Business Applications"],
        methodologies: ["Agile/Scrum", "Git Feature Branch Workflow", "Code Reviews"],
        scale: "10,000+ end users, 100,000+ daily transactions"
    }
};

window.portfolioData = portfolioData;
