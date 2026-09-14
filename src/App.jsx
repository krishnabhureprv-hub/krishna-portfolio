import React, { useState, useEffect, useRef } from 'react';
import './App.css';

// ─────────────────────────────────────────────────────────
// DATE / DURATION HELPERS
//
// Experience periods and durations are computed from real
// Date objects instead of being typed in by hand. The current
// job (endDate: null) always measures against "today", so the
// duration shown on the site updates itself automatically —
// no manual edits needed as time passes.
// ─────────────────────────────────────────────────────────

const formatPeriod = (startDate, endDate) => {
  const options = { month: 'short', year: 'numeric' };
  const start = new Date(startDate).toLocaleDateString('en-US', options);
  const end = endDate
    ? new Date(endDate).toLocaleDateString('en-US', options)
    : 'Present';
  return `${start} - ${end}`;
};

const calculateDuration = (startDate, endDate) => {
  const start = new Date(startDate);
  const end = endDate ? new Date(endDate) : new Date();

  let totalMonths =
    (end.getFullYear() - start.getFullYear()) * 12 +
    (end.getMonth() - start.getMonth());

  if (end.getDate() < start.getDate()) {
    totalMonths -= 1;
  }
  totalMonths = Math.max(totalMonths, 1);

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  if (years === 0) {
    return `${months} Mo${months === 1 ? '' : 's'}`;
  }
  if (months === 0) {
    return `${years} Yr${years === 1 ? '' : 's'}`;
  }
  return `${years} Yr${years === 1 ? '' : 's'} ${months} Mo${months === 1 ? '' : 's'}`;
};

const calculateAge = (birthDate) => {
  const birth = new Date(birthDate);
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const birthdayPassedThisYear =
    today.getMonth() > birth.getMonth() ||
    (today.getMonth() === birth.getMonth() && today.getDate() >= birth.getDate());
  if (!birthdayPassedThisYear) age -= 1;
  return age;
};

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [loading, setLoading] = useState(true);
  const [cursorVariant, setCursorVariant] = useState('default');

  // Theme: default to the system preference, then remember whatever the
  // user picks. Light mode keeps the site's original look untouched.
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('portfolio-theme');
    if (savedTheme) return savedTheme;
    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = (event) => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';

    const button = event.currentTarget;
    const rect = button.getBoundingClientRect();

    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    document.documentElement.style.setProperty('--theme-x', `${x}px`);
    document.documentElement.style.setProperty('--theme-y', `${y}px`);

    if (typeof document.startViewTransition === 'function') {
      document.startViewTransition(() => {
        setTheme(nextTheme);
      });
    } else {
      setTheme(nextTheme);
    }
  };
  // Refs for animations
  const heroRef = useRef(null);
  const aboutRef = useRef(null);
  const skillsRef = useRef(null);
  const experienceRef = useRef(null);
  const projectsRef = useRef(null);
  const contactRef = useRef(null);

  // Personal Info
  const personalInfo = {
    name: "Krishna Bhure",
    shortName: "Krishna",
    title: "Fullstack Developer",
    specialties: ["REACT", "FLUTTER", "AWS SERVERLESS"],
    phone: "+91 9322749473",
    whatsapp: "919322749473", // Without + for WhatsApp API
    email: "krishnabhure.prv@gmail.com",
    location: "Mumbai, India",
    birthDate: "2004-09-06",
    nationality: "Indian",
    languages: ["English", "Hindi", "Marathi"]
  };

  // Skills Data - Expanded
  const skills = {
    frontend: [
      { name: "Flutter", level: 85, icon: "📱" },
      { name: "HTML5", level: 100, icon: "🌐" },
      { name: "CSS3", level: 100, icon: "🎨" },
      { name: "Tailwind CSS", level: 100, icon: "🌊" },
      { name: "Framer Motion", level: 82, icon: "🎬" },
    ],
    backend: [
      { name: "AWS Lambda", level: 100, icon: "⚡" },
      { name: "API Gateway", level: 100, icon: "🚪" },
      { name: "DynamoDB", level: 100, icon: "📊" },
      { name: "Node.js", level: 87, icon: "🟢" },
      { name: "AWS Cognito", level: 100, icon: "🔒" }
    ],
    languages: [
      { name: "Java", level: 100, icon: "☕" },
      { name: "Python", level: 82, icon: "🐍" },
      { name: "C", level: 100, icon: "⚙️" },
      { name: "Dart", level: 100, icon: "🎯" },
      { name: "JavaScript", level: 100, icon: "🟨" },
      { name: "SQL", level: 100, icon: "🗄️" }
    ],
    tools: [
      { name: "Git/GitHub", level: 90, icon: "🐙" },
      { name: "Postman", level: 100, icon: "📮" },
      { name: "VS Code", level: 100, icon: "📝" },
      { name: "Android Studio", level: 87, icon: "🤖" },
      { name: "Jira", level: 78, icon: "📋" }
    ],
    softSkills: [
      "Problem Solving", "Team Leadership", "Communication",
      "Time Management", "Adaptability", "Creative Thinking",
      "Project Management", "Critical Thinking"
    ]
  };

  // Experience Data
  //
  // startDate/endDate drive both the displayed period and the duration —
  // endDate: null means "still ongoing", so period shows "Present" and
  // duration is measured against today automatically.
  const experience = [
    {
      id: 1,
      company: "CareNX Innovations",
      position: "Flutter Developer Intern & Product Dev & Research",
      location: "Mumbai",
      startDate: "2026-07-20",
      endDate: null,
      type: "Internship",
      achievements: [
        "Refactored legacy architecture, cutting widget rebuilds ~40% and fixing memory leaks and FPS drops in high resolution scan rendering.",
        "Integrated YOLO based AI Models for real time cervix detection and post capture image analysis.",
        "Boosted primary camera zoom from 8x to 15x with a custom unsharp mask algorithm for sharper clarity.",
        "Redesigned UI and optimized offline/online sync to Firestore, ensuring zero data loss in low bandwidth settings.",
        "Used Platform Channels and Firebase Crashlytics for native integration and crash resolution; owned full Play Store release cycle.",
        "Implemented pagination and chunked image loading to handle high resolution scans efficiently without memory overload."
      ],
      technologies: ["Flutter", "Firebase", "Firestore", "Platform Channels", "Dart"]
    },
    {
      id: 2,
      company: "XteerAct",
      position: "Flutter Developer",
      location: "Pune",
      startDate: "2025-07-01",
      endDate: "2026-06-31",
      type: "Full Time",
      achievements: [
        "Engineered a full scale enterprise resource planning system end to end using Flutter, owning core business modules from design through deployment",
        "Implemented Riverpod for scalable state management across the application, improving maintainability and reducing unnecessary widget rebuilds",
        "Designed and built a serverless backend on AWS using Lambda, API Gateway, and DynamoDB to support real time data operations for the ERP system",
        "Configured secure authentication and role based access control, protecting sensitive business data across user types",
        "Collaborated directly with stakeholders to translate operational requirements into functional, production ready Flutter modules",
        "Optimized application performance and stability, ensuring the ERP could reliably support daily business workflows"
      ],
      technologies: ["Flutter", "Riverpod", "AWS Lambda", "API Gateway", "DynamoDB", "REST API"]
    },
    {
      id: 3,
      company: "Thoughtsketch",
      position: "Flutter Developer Intern",
      location: "Pune",
      startDate: "2025-01-01",
      endDate: "2025-06-31",
      type: "Internship",
      achievements: [
        "Began a professional journey into mobile development by learning Flutter and Dart from the ground up and applying them to real production tasks within the first few weeks",
        "Built and shipped multiple screens for cross platform mobile applications, focusing on responsive layouts and smooth user interactions",
        "Learned and applied Provider based state management under guidance from senior developers, building a strong architectural foundation",
        "Integrated REST APIs and tested endpoints using Postman, gaining hands on exposure to client server communication",
        "Practiced version control and collaborative development using Git, contributing to a shared codebase alongside the team",
        "Turned an entry level internship into the launchpad for a fast growing career in Flutter development"
      ],
      technologies: ["Flutter", "Dart", "REST API", "Provider", "Git", "Postman"]
    }
    
  ];

  // Projects Data - Expanded with more details
  const projects = [
    {
      id: 1,
      name: "CLAIRSKINN",
      fullName: "CLAIRSKINN - Luxury E-Commerce Platform",
      tech: ["React.js", "AWS Lambda", "DynamoDB", "Framer Motion"],
      category: "E-Commerce",
      year: "2025",
      points: [
        "Engineered luxury skincare e-commerce platform with React.js and Framer Motion achieving 95+ Lighthouse score",
        "Built secure Admin Order Management Dashboard with 3-tap hidden trigger and biometric authentication",
        "Designed serverless backend using AWS Lambda (Node.js 24.x) handling 1000+ concurrent users",
        "Implemented real-time order tracking with unique UID and Payment IDs, reducing support tickets by 60%",
        "Integrated Stripe payment gateway with 99.9% transaction success rate",
        "Developed analytics dashboard showing real-time sales, traffic, and user behavior metrics",
        "Implemented Redis caching reducing API response time from 200ms to 50ms"
      ],
      features: [
        "User Authentication (JWT + OAuth)",
        "Product Search & Filters",
        "Shopping Cart & Wishlist",
        "Order Management",
        "Admin Dashboard",
        "Payment Integration",
        "Email Notifications",
        "Analytics & Reporting"
      ],
      liveUrl: "https://clairskinn-gk.vercel.app/",
      githubUrl: "https://clairskinn-gk.vercel.app/",
    },
    {
      id: 2,
      name: "ProfitBox",
      fullName: "ProfitBox - Inventory Management System",
      tech: ["Flutter", "AWS Cognito", "API Gateway", "DynamoDB"],
      category: "Inventory Management",
      year: "2025",
      points: [
        "Built cross-platform Flutter app with AWS serverless backend supporting 500+ daily active users",
        "Implemented secure user authentication using AWS Cognito with MFA and social login integration",
        "Integrated REST APIs via Lambda and API Gateway achieving <100ms latency for inventory updates",
        "Designed offline-first architecture with automatic sync when online, ensuring 100% data availability",
        "Created barcode scanning feature reducing inventory counting time by 80%",
        "Implemented role-based access control for managers, staff, and auditors",
        "Generated automated PDF reports for inventory, sales, and purchase orders"
      ],
      features: [
        "Multi-platform (iOS, Android, Web)",
        "Barcode Scanning",
        "Real-time Sync",
        "Offline Mode",
        "Role-based Access",
        "PDF Reports",
        "Inventory Alerts",
        "Supplier Management"
      ],
      liveUrl: "#",
      githubUrl: "#",
    }
  ];

  // Education Data
  const education = [
    {
      degree: "B.Sc. Computer Science",
      institution: "Fergusson College, Pune",
      location: "Pune, India",
      period: "2022 - Present",
      status: "Pursuing",
      courses: [
        "Data Structures & Algorithms",
        "Database Management Systems",
        "Operating Systems",
        "Computer Networks",
        "Web Development",
        "Cloud Computing"
      ]
    },
    {
      degree: "Higher Secondary (12th)",
      institution: "MJPM, Mukhed",
      location: "Mukhed, India",
      period: "2020 - 2022",
      status: "Completed",
      percentage: "79.80%",
    }
  ];

  // Loading effect
  useEffect(() => {
    setTimeout(() => setLoading(false), 2000);
  }, []);

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Mouse move effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Intersection Observer for animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
          }
        });
      },
      { threshold: 0.1 }
    );

    const sections = [
      heroRef, aboutRef, skillsRef, experienceRef, projectsRef, contactRef
    ];
    sections.forEach(ref => {
      if (ref.current) observer.observe(ref.current);
    });

    return () => observer.disconnect();
  }, []);

  // Handle section change
  const handleSectionChange = (section) => {
    setActiveSection(section);
    setIsMenuOpen(false);
  };

  // Scroll to section
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // WhatsApp click handler
  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/${personalInfo.whatsapp}`, '_blank');
  };

  // Loading screen
  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loader">
          <div className="loader-text">Krishna Bhure</div>
          <div className="loader-bar">
            <div className="loader-progress"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="portfolio-container">
      {/* Custom Cursor */}
      <div 
        className={`custom-cursor ${cursorVariant}`}
        style={{ left: mousePosition.x, top: mousePosition.y }}
      ></div>

      {/* Navigation */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-content">
          <div className="logo" onClick={() => scrollToSection('home')}>
            <span className="logo-bracket">{'<'}</span>
            <span className="logo-name">Krishna</span>
            <span className="logo-bracket">{'/>'}</span>
          </div>

          <div className="nav-right">
            {/* Desktop Navigation */}
            <ul className="nav-links desktop-nav">
              <li className={activeSection === 'home' ? 'active' : ''}>
                <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home'); handleSectionChange('home'); }}>
                  <span className="nav-number"></span> Home
                </a>
              </li>
              <li className={activeSection === 'about' ? 'active' : ''}>
                <a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about'); handleSectionChange('about'); }}>
                  <span className="nav-number"></span> About
                </a>
              </li>
              <li className={activeSection === 'skills' ? 'active' : ''}>
                <a href="#skills" onClick={(e) => { e.preventDefault(); scrollToSection('skills'); handleSectionChange('skills'); }}>
                  <span className="nav-number"></span> Skills
                </a>
              </li>
              <li className={activeSection === 'experience' ? 'active' : ''}>
                <a href="#experience" onClick={(e) => { e.preventDefault(); scrollToSection('experience'); handleSectionChange('experience'); }}>
                  <span className="nav-number"></span> Experience
                </a>
              </li>
              <li className={activeSection === 'projects' ? 'active' : ''}>
                <a href="#projects" onClick={(e) => { e.preventDefault(); scrollToSection('projects'); handleSectionChange('projects'); }}>
                  <span className="nav-number"></span> Projects
                </a>
              </li>
              <li className={activeSection === 'contact' ? 'active' : ''}>
                <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); handleSectionChange('contact'); }}>
                  <span className="nav-number"></span> Contact
                </a>
              </li>
            </ul>

            {/* Theme Toggle - Desktop */}
            <button
              className="theme-toggle-desktop"
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? '🌞' : '🌙'}
            </button>

            {/* Mobile Menu Button */}
            <button 
              className={`mobile-menu-btn ${isMenuOpen ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        <div className={`mobile-menu ${isMenuOpen ? 'active' : ''}`}>
          <ul className="mobile-nav-links">
            <li>
              <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home'); handleSectionChange('home'); }}>
                <span className="nav-number"></span> Home
              </a>
            </li>
            <li>
              <a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about'); handleSectionChange('about'); }}>
                <span className="nav-number"></span> About
              </a>
            </li>
            <li>
              <a href="#skills" onClick={(e) => { e.preventDefault(); scrollToSection('skills'); handleSectionChange('skills'); }}>
                <span className="nav-number"></span> Skills
              </a>
            </li>
            <li>
              <a href="#experience" onClick={(e) => { e.preventDefault(); scrollToSection('experience'); handleSectionChange('experience'); }}>
                <span className="nav-number"></span> Experience
              </a>
            </li>
            <li>
              <a href="#projects" onClick={(e) => { e.preventDefault(); scrollToSection('projects'); handleSectionChange('projects'); }}>
                <span className="nav-number"></span> Projects
              </a>
            </li>
            <li>
              <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); handleSectionChange('contact'); }}>
                <span className="nav-number"></span> Contact
              </a>
            </li>
          </ul>
          <div className="mobile-menu-footer">
            <button className="theme-toggle-mobile" onClick={toggleTheme}>
              {theme === 'dark' ? '🌞 Light Mode' : '🌙 Dark Mode'}
            </button>
            <p>{personalInfo.email}</p>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="main-content">
        {/* Hero Section */}
        <section id="home" className="section hero-section" ref={heroRef}>
          <div className="hero-background">
            <div className="gradient-orb orb1"></div>
            <div className="gradient-orb orb2"></div>
            <div className="gradient-orb orb3"></div>
            <div className="grid-overlay"></div>
          </div>

          <div className="hero-content">
            {/* Left Column - Main Info */}
            <div className="hero-left">
              <div className="greeting-wrapper">
                <span className="greeting-line"></span>
                <span className="greeting-text">HELLO, I'M</span>
              </div>

              <h1 className="hero-title">
                <span className="title-line">
                  <span className="title-word">Krishna</span>
                </span>
                <span className="title-line">
                  <span className="title-word highlight">Bhure</span>
                </span>
              </h1>

              <div className="hero-role">
                <span className="role-badge">Flutter Developer</span>
                <div className="role-divider"></div>
                <div className="role-tags">
                  <span className="role-tag">Flutter</span>
                  <span className="role-tag">Firebase</span>
                  <span className="role-tag">AWS</span>
                </div>
              </div>
              
              <p className="hero-description">
                Responsible for developing scalable, high-performance applications across mobile and cloud, 
                leveraging Flutter, Dart, AWS Serverless, Firebase, and modern architecture.
              </p>

              <div className="hero-stats">
                <div className="hero-stat">
                  <span className="stat-value">1.8+</span>
                  <span className="stat-label">Years Experience</span>
                </div>
                <div className="hero-stat">
                  <span className="stat-value">10+</span>
                  <span className="stat-label">Technologies</span>
                </div>
                <div className="hero-stat">
                  <span className="stat-value">5+</span>
                  <span className="stat-label">Cloud & Backend Tools</span>
                </div>
              </div>

              <div className="hero-cta">
                <button className="cta-primary" onClick={() => scrollToSection('contact')}>
                  Hire Me
                  <span className="cta-icon">→</span>
                </button>
                <button className="cta-secondary" onClick={() => scrollToSection('projects')}>
                  View Work
                </button>
                <button className="cta-whatsapp" onClick={handleWhatsAppClick}>
                  <span className="whatsapp-icon">📱</span>
                  WhatsApp
                </button>
              </div>
            </div>

            {/* Right Column - Visual Element */}
            <div className="hero-right">
              <div className="hero-card">
                <div className="card-header">
                  <div className="card-dots">
                    <span className="dot red"></span>
                    <span className="dot yellow"></span>
                    <span className="dot green"></span>
                  </div>
                  <span className="card-title">developer.dart</span>
                </div>
                <div className="card-content">
                  <pre className="code-block">
                    <code>
                      <span className="code-line">
                        <span className="keyword">const</span>{" "}
                        <span className="variable">developer</span> = {"{"}
                      </span>
                      <span className="code-line indent">
                        <span className="property">name</span>:{" "}
                        <span className="string">"Krishna Bhure"</span>,
                      </span>
                      <span className="code-line indent">
                        <span className="property">role</span>:{" "}
                        <span className="string">"Flutter Developer"</span>,
                      </span>
                      <span className="code-line indent">
                        <span className="property">skills</span>: [
                      </span>
                      <span className="code-line double-indent">
                        <span className="string">"Flutter"</span>,{" "}
                        <span className="string">"Firebase"</span>,{" "}
                        <span className="string">"AWS"</span>
                      </span>
                      <span className="code-line indent">],</span>
                      <span className="code-line indent">
                        <span className="property">passion</span>:{" "}
                        <span className="string">"Build That Matters"</span>
                      </span>
                      <span className="code-line">{"}"}</span>
                    </code>
                  </pre>
                </div>
              </div>

              <div className="floating-elements">
                <div className="floating-element react">📱</div>
                <div className="floating-element flutter">☁️</div>
                <div className="floating-element aws">🔥</div>
              </div>
            </div>
          </div>

          <div className="scroll-indicator">
            <span className="scroll-text">Scroll Down</span>
            <div className="scroll-line"></div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="section about-section" ref={aboutRef}>
          <div className="section-header">
            <h2 className="section-title">About Me</h2>
            <div className="section-line"></div>
          </div>

          <div className="about-grid">
            <div className="about-left">
              <div className="about-text-card">
                <p className="about-paragraph">
                  I don't just build apps — I engineer <span className="highlight-text">experiences that hold up
                  under real-world pressure</span>. As a Flutter Developer working across the full stack
                  Flutter, Dart, Firebase, and AWS Serverless. I move fluidly between crafting
                  interfaces and architecting the systems behind them. Authentication, Firestore, Storage,
                  Crashlytics, REST APIs, and cloud infrastructure that doesn't buckle at scale.
                </p>
                <p className="about-paragraph">
                  My edge lies where most Flutter developers setMousePosition: camera pipelines, image processing,
                  USB and hardware-level integrations, AI/ML-driven analysis baked directly into the app
                  layer. I navigate BLoC, Riverpod and Feature first architecture with equal ease, and
                  on AWS, I've built and shipped with Lambda, API Gateway, DynamoDB, Cognito, and Node.js
                  not as buzzwords, but as tools I've actually broken and rebuilt in production.
                </p>
                <p className="about-paragraph">
                  I don't chase trends I chase understanding. Every line of code I write is judged by one
                  question: will this still make sense, still hold up, a year from now? That's the standard
                  I build to.
                </p>
              </div>

              <div className="about-details">
                <div className="detail-grid">
                  <div className="detail-item">
                    <span className="detail-label">Name:</span>
                    <span className="detail-value">{personalInfo.name}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Age:</span>
                    <span className="detail-value">{calculateAge(personalInfo.birthDate)} years</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Location:</span>
                    <span className="detail-value">{personalInfo.location}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Languages:</span>
                    <span className="detail-value">{personalInfo.languages.join(", ")}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Email:</span>
                    <span className="detail-value">{personalInfo.email}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Phone:</span>
                    <span className="detail-value">{personalInfo.phone}</span>
                  </div>
                </div>
              </div>

              <div className="about-cta">
                <a href="krishna_bhure_CV.pdf" className="download-resume" download>
                  <span className="download-icon">📄</span>
                  Download Resume
                </a>
              </div>
            </div>

            <div className="about-right">
              <div className="education-timeline">
                <h3 className="timeline-title">Education</h3>
                {education.map((edu, index) => (
                  <div key={index} className="timeline-item">
                    <div className="timeline-dot"></div>
                    <div className="timeline-content">
                      <div className="timeline-period">{edu.period}</div>
                      <h4 className="timeline-degree">{edu.degree}</h4>
                      <div className="timeline-institution">{edu.institution}</div>
                      <div className="timeline-status">{edu.status} • {edu.cgpa || edu.percentage}</div>
                      <div className="timeline-courses">
                        {edu.courses?.map((course, i) => (
                          <span key={i} className="course-tag">{course}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="section skills-section" ref={skillsRef}>
          <div className="section-header">
            <h2 className="section-title">Technical Skills</h2>
            <div className="section-line"></div>
          </div>

          <div className="skills-showcase">
            {/* Frontend Skills */}
            <div className="skill-category">
              <div className="category-header">
                <span className="category-icon">🎨</span>
                <h3>Frontend Development</h3>
              </div>
              <div className="skills-grid">
                {skills.frontend.map((skill, index) => (
                  <div key={index} className="skill-card">
                    <div className="skill-icon">{skill.icon}</div>
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <div className="skill-bar-container">
                        <div className="skill-bar" style={{ width: `${skill.level}%` }}>
                          <span className="skill-percent">{skill.level}%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Backend Skills */}
            <div className="skill-category">
              <div className="category-header">
                <span className="category-icon">⚙️</span>
                <h3>Backend & Cloud</h3>
              </div>
              <div className="skills-grid">
                {skills.backend.map((skill, index) => (
                  <div key={index} className="skill-card">
                    <div className="skill-icon">{skill.icon}</div>
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <div className="skill-bar-container">
                        <div className="skill-bar" style={{ width: `${skill.level}%` }}>
                          <span className="skill-percent">{skill.level}%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Programming Languages */}
            <div className="skill-category">
              <div className="category-header">
                <span className="category-icon">💻</span>
                <h3>Programming Languages</h3>
              </div>
              <div className="skills-grid">
                {skills.languages.map((skill, index) => (
                  <div key={index} className="skill-card">
                    <div className="skill-icon">{skill.icon}</div>
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <div className="skill-bar-container">
                        <div className="skill-bar" style={{ width: `${skill.level}%` }}>
                          <span className="skill-percent">{skill.level}%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tools */}
            <div className="skill-category">
              <div className="category-header">
                <span className="category-icon">🛠️</span>
                <h3>Tools & Technologies</h3>
              </div>
              <div className="skills-grid">
                {skills.tools.map((skill, index) => (
                  <div key={index} className="skill-card">
                    <div className="skill-icon">{skill.icon}</div>
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <div className="skill-bar-container">
                        <div className="skill-bar" style={{ width: `${skill.level}%` }}>
                          <span className="skill-percent">{skill.level}%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Soft Skills */}
          <div className="soft-skills">
            <h3>Soft Skills</h3>
            <div className="soft-skills-cloud">
              {skills.softSkills.map((skill, index) => (
                <span key={index} className="soft-skill-tag">{skill}</span>
              ))}
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="section experience-section" ref={experienceRef}>
          <div className="section-header">
            <h2 className="section-title">Work Experience</h2>
            <div className="section-line"></div>
          </div>

          <div className="experience-timeline">
            {experience.map((exp) => (
              <div key={exp.id} className="exp-card">
                <div className="exp-header">
                  <div className="exp-company-info">
                    <h3>{exp.company}</h3>
                    <span className="exp-position">{exp.position}</span>
                  </div>
                  <div className="exp-meta">
                    <span className="exp-period">
                      {formatPeriod(exp.startDate, exp.endDate)}
                    </span>
                    <span className="exp-duration">
                      {calculateDuration(exp.startDate, exp.endDate)}
                    </span>
                    <span className="exp-type">{exp.type}</span>
                  </div>
                </div>

                <ul className="exp-achievements">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i}>{achievement}</li>
                  ))}
                </ul>

                <div className="exp-tech">
                  {exp.technologies.map((tech, i) => (
                    <span key={i} className="exp-tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          
        </section>

        {/* Projects Section */}
        <section id="projects" className="section projects-section" ref={projectsRef}>
          <div className="section-header">
            <h2 className="section-title">Featured Projects</h2>
            <div className="section-line"></div>
          </div>

          <div className="projects-showcase">
            {projects.map((project, index) => (
              <div key={project.id} className="project-showcase-card">
                <div className="project-preview">
                  <div className="preview-overlay">
                    <div className="preview-dots">
                      <span></span><span></span><span></span>
                    </div>
                    <div className="preview-content">
                      <h3>{project.fullName}</h3>
                      <div className="preview-categories">
                        <span className="preview-cat">{project.category}</span>
                        <span className="preview-year">{project.year}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="project-details">
                  <div className="project-tech-stack">
                    {project.tech.map((t, i) => (
                      <span key={i} className="project-tech-tag">{t}</span>
                    ))}
                  </div>

                  <ul className="project-highlights">
                    {project.points.slice(0, 3).map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>

                  <div className="project-features">
                    <h4>Key Features:</h4>
                    <div className="features-list">
                      {project.features.map((feature, i) => (
                        <span key={i} className="feature-item">{feature}</span>
                      ))}
                    </div>
                  </div>

                  <div className="project-links">
                    <a href={project.liveUrl} className="project-link live" target="_blank" rel="noopener noreferrer">
                      <span className="link-icon">🌐</span>
                      Live Demo
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="section contact-section" ref={contactRef}>
          <div className="section-header">
            <h2 className="section-title">Get In Touch</h2>
            <div className="section-line"></div>
          </div>

          <div className="contact-wrapper">
            <div className="contact-info-panel">
              <h3>Let's Work Together</h3>
              <p className="contact-description">
                I'm always interested in hearing about new opportunities, 
                collaborations, or just having a chat about technology.
              </p>

              <div className="contact-methods">
                <div className="contact-method">
                  <div className="method-icon">📧</div>
                  <div className="method-details">
                    <span className="method-label">Email</span>
                    <a href={`mailto:${personalInfo.email}`} className="method-value">
                      {personalInfo.email}
                    </a>
                  </div>
                </div>

                <div className="contact-method">
                  <div className="method-icon">📱</div>
                  <div className="method-details">
                    <span className="method-label">Phone</span>
                    <a href={`tel:${personalInfo.phone}`} className="method-value">
                      {personalInfo.phone}
                    </a>
                  </div>
                </div>

                <div className="contact-method whatsapp-method" onClick={handleWhatsAppClick}>
                  <div className="method-icon">💬</div>
                  <div className="method-details">
                    <span className="method-label">WhatsApp</span>
                    <span className="method-value clickable">
                      Chat with me <span className="arrow">→</span>
                    </span>
                  </div>
                </div>

                <div className="contact-method">
                  <div className="method-icon">📍</div>
                  <div className="method-details">
                    <span className="method-label">Location</span>
                    <span className="method-value">{personalInfo.location}</span>
                  </div>
                </div>
              </div>

              <div className="social-links-large">
                <a href="https://github.com/krishnabhureprv-hub" className="social-link" target="_blank">
                  <span className="social-icon">🐙</span>
                  <span className="social-name">GitHub</span>
                </a>
                <a href="https://www.linkedin.com/in/krishna-bhure-803a2323b/" className="social-link" target="_blank">
                  <span className="social-icon">🔗</span>
                  <span className="social-name">LinkedIn</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-logo">
            <span className="logo-bracket">{'<'}</span>
            <span className="logo-name">Krishna Bhure</span>
            <span className="logo-bracket">{'/>'}</span>
          </div>

          <div className="footer-links">
            <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}>Home</a>
            <a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}>About</a>
            <a href="#skills" onClick={(e) => { e.preventDefault(); scrollToSection('skills'); }}>Skills</a>
            <a href="#projects" onClick={(e) => { e.preventDefault(); scrollToSection('projects'); }}>Projects</a>
            <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}>Contact</a>
          </div>

          <div className="footer-copyright">
            <p>© 2026 Krishna Bhure. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      <button 
        className={`back-to-top ${scrolled ? 'visible' : ''}`}
        onClick={() => scrollToSection('home')}
      >
        <span className="arrow-up">↑</span>
      </button>
    </div>
  );
}

export default App;