import React, { useState, useEffect, useRef } from 'react';
import './App.css';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [loading, setLoading] = useState(true);
  const [cursorVariant, setCursorVariant] = useState('default');
  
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
    location: "Pune, India",
    birthYear: 2004,
    nationality: "Indian",
    languages: ["English", "Hindi", "Marathi"]
  };

  // Skills Data - Expanded
  const skills = {
    frontend: [
      { name: "React.js", level: 90, icon: "⚛️" },
      { name: "Flutter", level: 85, icon: "📱" },
      { name: "HTML5", level: 100, icon: "🌐" },
      { name: "CSS3", level: 100, icon: "🎨" },
      { name: "Tailwind CSS", level: 100, icon: "🌊" },
      { name: "Framer Motion", level: 82, icon: "🎬" },
      { name: "Redux", level: 85, icon: "🔄" }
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

  // Experience Data - Expanded
  const experience = [
    {
      id: 1,
      company: "Thoughtsketch",
      position: "Flutter Developer Intern",
      location: "Pune",
      period: "Jan 2025 - Jun 2025",
      duration: "6 months",
      type: "Internship",
      achievements: [
        "Developed 5+ cross-platform mobile applications using Flutter and Dart with 99.9% crash-free rate",
        "Integrated 20+ RESTful APIs and optimized endpoint testing using Postman, reducing response time by 40%",
        "Implemented state management using Provider and BLoC patterns for scalable app architecture",
        "Collaborated with UI/UX team to implement pixel-perfect designs with 98% accuracy",
        "Reduced app bundle size by 30% through code optimization and tree shaking",
        "Mentored 2 junior developers in Flutter best practices and code review processes"
      ],
      technologies: ["Flutter", "Dart", "REST API", "Provider", "Git", "Postman"]
    },
    {
      id: 2,
      company: "Yugant Industries",
      position: "Flutter Developer Intern",
      location: "Remote",
      period: "Jun 2025 - Sep 2025",
      duration: "3 months",
      type: "Internship",
      achievements: [
        "Designed 15+ responsive mobile UIs with multi-screen navigation using Navigator 2.0 API",
        "Created 30+ reusable widget libraries ensuring 100% UI consistency across the application",
        "Implemented deep linking and push notifications using Firebase Cloud Messaging",
        "Optimized app performance achieving 60fps smooth scrolling and animations",
        "Integrated local database using SQLite and Hive for offline-first functionality",
        "Conducted code reviews and maintained 85%+ test coverage using Flutter test framework"
      ],
      technologies: ["Flutter", "Dart", "Firebase", "SQLite", "Git", "Jira"]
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
                <span className="role-badge">Fullstack Developer</span>
                <div className="role-divider"></div>
                <div className="role-tags">
                  <span className="role-tag">React</span>
                  <span className="role-tag">Flutter</span>
                  <span className="role-tag">AWS</span>
                </div>
              </div>

              <p className="hero-description">
                Building scalable, high-performance applications with cutting-edge technology. 
                Specialized in React.js, Flutter, and AWS Serverless architecture.
              </p>

              <div className="hero-stats">
                <div className="hero-stat">
                  <span className="stat-value">4+</span>
                  <span className="stat-label">Years Learning</span>
                </div>
                <div className="hero-stat">
                  <span className="stat-value">10+</span>
                  <span className="stat-label">Projects</span>
                </div>
                <div className="hero-stat">
                  <span className="stat-value">25+</span>
                  <span className="stat-label">Programming Languages</span>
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
                  <span className="card-title">developer.ts</span>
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
                        <span className="string">"Fullstack Developer"</span>,
                      </span>
                      <span className="code-line indent">
                        <span className="property">skills</span>: [
                      </span>
                      <span className="code-line double-indent">
                        <span className="string">"React"</span>,{" "}
                        <span className="string">"Flutter"</span>,{" "}
                        <span className="string">"AWS"</span>
                      </span>
                      <span className="code-line indent">],</span>
                      <span className="code-line indent">
                        <span className="property">passion</span>:{" "}
                        <span className="string">"Building scalable apps"</span>
                      </span>
                      <span className="code-line">{"}"}</span>
                    </code>
                  </pre>
                </div>
              </div>

              <div className="floating-elements">
                <div className="floating-element react">⚛️</div>
                <div className="floating-element flutter">📱</div>
                <div className="floating-element aws">☁️</div>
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
                  I'm a passionate <span className="highlight-text">Fullstack Developer</span> with a strong foundation 
                  in Flutter and React.js, specializing in AWS Serverless architecture. 
                  Currently pursuing B.Sc. Computer Science at Fergusson College, Pune.
                </p>
                <p className="about-paragraph">
                  My journey in tech started with a curiosity about how things work, 
                  which evolved into a deep passion for building scalable, high-performance 
                  applications. I believe in writing clean, maintainable code and 
                  continuously learning new technologies.
                </p>
                <p className="about-paragraph">
                  When I'm not coding, you'll find me exploring new technologies, 
                  contributing to open source, or mentoring aspiring developers.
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
                    <span className="detail-value">{new Date().getFullYear() - personalInfo.birthYear} years</span>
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
                <a href="Resume.pdf" className="download-resume" download>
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
            {experience.map((exp, index) => (
              <div key={exp.id} className="exp-card">
                <div className="exp-header">
                  <div className="exp-company-info">
                    <h3>{exp.company}</h3>
                    <span className="exp-position">{exp.position}</span>
                  </div>
                  <div className="exp-meta">
                    <span className="exp-period">{exp.period}</span>
                    <span className="exp-duration">{exp.duration}</span>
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