import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  Search,
  ArrowRight,
  Play,
  Video,
  UserCheck,
  Award,
  Clock,
  Users,
  BookOpen,
  Trophy,
  Lightbulb,
  ShieldCheck,
  Check,
  Menu,
  X,
  Sparkles,
  TrendingUp,
  GraduationCap,
  Star,
  Compass,
} from "lucide-react";
import "./App.css";

// --- Subcomponent: Unique Spotlight Search Bar with Command Palette ---
function UniqueSearchBar({ isOpen, setIsOpen }) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);
  const searchCardRef = useRef(null);

  const searchCatalog = [
    {
      id: 1,
      title: "Full-Stack Web Development Bootcamp",
      category: "Courses",
      badge: "Popular",
      badgeClass: "badge-popular",
      rating: "4.9 ★",
      students: "12.4k learners",
      type: "course",
      icon: <BookOpen size={16} />,
    },
    {
      id: 2,
      title: "Advanced React & Next.js Design Patterns",
      category: "Live Classes",
      badge: "Live Now",
      badgeClass: "badge-livenow",
      rating: "4.95 ★",
      students: "850 learners",
      type: "live",
      icon: <Video size={16} />,
    },
    {
      id: 3,
      title: "UI/UX Design Systems & Micro-Interactions in Figma",
      category: "Courses",
      badge: "Top Rated",
      badgeClass: "badge-toprated",
      rating: "4.9 ★",
      students: "8.9k learners",
      type: "course",
      icon: <BookOpen size={16} />,
    },
    {
      id: 4,
      title: "Python for AI, Deep Learning & LLMs",
      category: "Courses",
      badge: "Hot",
      badgeClass: "badge-hot",
      rating: "4.85 ★",
      students: "15.2k learners",
      type: "course",
      icon: <BookOpen size={16} />,
    },
    {
      id: 5,
      title: "Dr. Sarah Jenkins (Senior AI Research Lead)",
      category: "Instructors",
      badge: "Master Tutor",
      badgeClass: "badge-toprated",
      rating: "5.0 ★",
      students: "24k+ students",
      type: "instructor",
      icon: <UserCheck size={16} />,
    },
    {
      id: 6,
      title: "Data Science & Cloud Analytics Certification",
      category: "Certifications",
      badge: "Accredited",
      badgeClass: "badge-accredited",
      rating: "4.9 ★",
      students: "6.1k learners",
      type: "certificate",
      icon: <Award size={16} />,
    },
    {
      id: 7,
      title: "Live Masterclass: Scalable Distributed Systems",
      category: "Live Classes",
      badge: "Tomorrow 6 PM",
      badgeClass: "badge-livenow",
      rating: "4.9 ★",
      students: "1.2k registered",
      type: "live",
      icon: <Video size={16} />,
    },
    {
      id: 8,
      title: "Prof. Michael Chen (Ex-Google Principal Engineer)",
      category: "Instructors",
      badge: "Top Rated",
      badgeClass: "badge-toprated",
      rating: "4.9 ★",
      students: "18k students",
      type: "instructor",
      icon: <UserCheck size={16} />,
    },
  ];

  const categories = [
    { name: "All", count: searchCatalog.length },
    { name: "Courses", count: searchCatalog.filter((c) => c.category === "Courses").length },
    { name: "Live Classes", count: searchCatalog.filter((c) => c.category === "Live Classes").length },
    { name: "Instructors", count: searchCatalog.filter((c) => c.category === "Instructors").length },
    { name: "Certifications", count: searchCatalog.filter((c) => c.category === "Certifications").length },
  ];

  const trendingTags = ["React 19", "AI & ML", "Figma Design", "Python", "Live Classes"];

  // Filter items based on active category & query
  const filteredResults = searchCatalog.filter((item) => {
    const matchesCat = activeCategory === "All" || item.category === activeCategory;
    const matchesQuery =
      query.trim() === "" ||
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase()) ||
      item.students.toLowerCase().includes(query.toLowerCase());
    return matchesCat && matchesQuery;
  });

  // Focus input automatically when modal opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
      setSelectedIndex(0);
    }
  }, [isOpen]);

  // Global shortcut listeners (Cmd+K / Ctrl+K / Escape)
  useEffect(() => {
    const handleGlobalKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, [isOpen, setIsOpen]);

  // Modal keyboard navigation (Up, Down, Enter)
  const handleModalKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % (filteredResults.length || 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + (filteredResults.length || 1)) % (filteredResults.length || 1));
    } else if (e.key === "Enter" && filteredResults[selectedIndex]) {
      e.preventDefault();
      setQuery(filteredResults[selectedIndex].title);
      setIsOpen(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="search-modal-backdrop"
      onClick={(e) => {
        if (searchCardRef.current && !searchCardRef.current.contains(e.target)) {
          setIsOpen(false);
        }
      }}
    >
      <div className="search-modal-card" ref={searchCardRef} onKeyDown={handleModalKeyDown}>
        {/* Modal Search Header */}
        <div className="search-modal-header">
          <Search size={19} className="modal-search-icon" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Search courses, live classes, instructors, skills..."
            className="search-modal-input"
            aria-label="Search Catalog"
          />
          {query ? (
            <button
              className="modal-clear-btn"
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
            >
              <X size={13} />
            </button>
          ) : (
            <span className="modal-esc-pill">ESC</span>
          )}
        </div>

        {/* Category Filter Tabs */}
        <div className="search-modal-tabs">
          {categories.map((cat) => (
            <button
              key={cat.name}
              className={`search-tab-pill ${activeCategory === cat.name ? "active" : ""}`}
              onClick={() => {
                setActiveCategory(cat.name);
                setSelectedIndex(0);
                inputRef.current?.focus();
              }}
            >
              <span>{cat.name}</span>
              <span className="tab-badge-count">{cat.count}</span>
            </button>
          ))}
        </div>

        {/* Trending Quick Search Chips */}
        {!query && (
          <div className="trending-searches-bar">
            <span className="trending-label">
              <TrendingUp size={12} /> Popular:
            </span>
            {trendingTags.map((tag, idx) => (
              <span
                key={idx}
                className="trending-chip"
                onClick={() => {
                  setQuery(tag);
                  inputRef.current?.focus();
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Search Results List */}
        <div className="search-modal-results">
          {filteredResults.length > 0 ? (
            filteredResults.map((item, idx) => (
              <div
                key={item.id}
                className={`search-result-item ${selectedIndex === idx ? "selected" : ""}`}
                onMouseEnter={() => setSelectedIndex(idx)}
                onClick={() => {
                  setQuery(item.title);
                  setIsOpen(false);
                }}
              >
                <div className="result-left">
                  <div className={`result-icon-box result-icon-${item.type}`}>
                    {item.icon}
                  </div>
                  <div className="result-info">
                    <span className="result-title">{item.title}</span>
                    <div className="result-meta">
                      <span className="result-category-text">{item.category}</span>
                      <span>•</span>
                      <span>{item.students}</span>
                    </div>
                  </div>
                </div>
                <div className="result-right">
                  <span className="result-rating">{item.rating}</span>
                  <span className={`result-badge ${item.badgeClass}`}>{item.badge}</span>
                </div>
              </div>
            ))
          ) : (
            <div className="no-results-box">
              <Compass size={32} />
              <p>No results found for "{query}"</p>
              <span>Try searching for 'React', 'Figma', 'Python', or 'AI'</span>
            </div>
          )}
        </div>

        {/* Modal Footer Keyboard Shortcuts */}
        <div className="search-modal-footer">
          <div className="footer-shortcuts">
            <span className="shortcut-item">
              <kbd>↑</kbd> <kbd>↓</kbd> to navigate
            </span>
            <span className="shortcut-item">
              <kbd>↵</kbd> to select
            </span>
            <span className="shortcut-item">
              <kbd>ESC</kbd> to close
            </span>
          </div>
          <span className="footer-count-badge">
            {filteredResults.length} {filteredResults.length === 1 ? "result" : "results"}
          </span>
        </div>
      </div>
    </div>
  );
}

// --- Subcomponent: Navbar ---
function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#" },
    { name: "Courses", href: "#courses" },
    { name: "Live Classes", href: "#live" },
    { name: "For Instructors", href: "#instructors" },
    { name: "About Us", href: "#about", active: true },
    { name: "Pricing", href: "#pricing" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <>
      <header className={`navbar-wrapper ${isScrolled ? "scrolled" : ""}`}>
        <nav className="navbar">
          {/* Logo */}
          <a href="#" className="nav-logo">
            <div className="logo-icon-box">
              <img
                src="/logo-cap.png"
                alt="LearnHub Logo"
                className="nav-logo-img"
              />
            </div>
            <div className="logo-text-group">
              <span className="logo-title">LearnHub</span>
              <span className="logo-subtitle">LMS Portal</span>
            </div>
          </a>

          {/* Desktop Nav Links (Single line, no wrap) */}
          <ul className="nav-links">
            {navLinks.map((link, idx) => (
              <li key={idx}>
                <a
                  href={link.href}
                  className={`nav-link ${link.active ? "active" : ""}`}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          {/* Unique Search Bar Pill Trigger + Auth Buttons */}
          <div className="nav-actions">
            <button
              className="nav-unique-search-pill btn-anim"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Open Spotlight Search"
            >
              <Search size={14} className="search-pill-icon" />
              <span className="search-pill-text">Search catalog...</span>
              <span className="search-pill-shortcut">
                <span className="key-text">Ctrl</span>
                <span className="key-text">K</span>
              </span>
            </button>

            <button className="btn-anim btn-login">
              <span>Log In</span>
            </button>
            <button className="btn-anim btn-signup">
              <span className="btn-text">Sign Up</span>
              <span className="btn-shimmer"></span>
            </button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <button
            className="mobile-menu-toggle btn-anim"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Navigation"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>

        {/* Mobile Menu Drawer */}
        {isMobileMenuOpen && (
          <div className="mobile-nav-drawer">
            <button
              className="mobile-search-trigger"
              onClick={() => {
                setIsMobileMenuOpen(false);
                setIsSearchOpen(true);
              }}
            >
              <div className="search-left">
                <Search size={16} />
                <span>Search courses, live classes...</span>
              </div>
              <span className="key-text">Ctrl K</span>
            </button>

            <ul className="mobile-nav-links">
              {navLinks.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className={`mobile-nav-link ${link.active ? "active" : ""}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mobile-nav-actions">
              <button className="btn-anim btn-login">Log In</button>
              <button className="btn-anim btn-signup">Sign Up</button>
            </div>
          </div>
        )}
      </header>

      {/* Unique Spotlight Command Palette Modal */}
      <UniqueSearchBar isOpen={isSearchOpen} setIsOpen={setIsSearchOpen} />
    </>
  );
}

// --- Subcomponent: Hero Visual Composition ---
function HeroVisual() {
  return (
    <div className="hero-visual-wrapper">
      <div className="hero-visual-bg-glow"></div>
      <div className="hero-dot-grid"></div>

      <div className="hero-mockup-stage">
        {/* Floating Feature Card 1: Top Left */}
        <div className="floating-badge badge-live">
          <div className="badge-icon-box badge-icon-blue">
            <Video size={15} />
          </div>
          <span>Live Classes</span>
        </div>

        {/* Floating Feature Card 2: Bottom Left */}
        <div className="floating-badge badge-instructors">
          <div className="badge-icon-box badge-icon-purple">
            <UserCheck size={15} />
          </div>
          <span>Expert Instructors</span>
        </div>

        {/* Floating Feature Card 3: Top Right */}
        <div className="floating-badge badge-certificates">
          <div className="badge-icon-box badge-icon-amber">
            <Award size={15} />
          </div>
          <span>Certificates</span>
        </div>

        {/* Floating Feature Card 4: Bottom Right */}
        <div className="floating-badge badge-flexible">
          <div className="badge-icon-box badge-icon-indigo">
            <Clock size={15} />
          </div>
          <span>Flexible Learning</span>
        </div>

        {/* 3D Laptop Hero Image with Transparent Background */}
        <div className="laptop-image-container">
          <img
            src="/hero-laptop-transparent.png"
            alt="LearnHub LMS Platform Illustration"
            className="hero-laptop-img"
          />
        </div>
      </div>
    </div>
  );
}

// --- Subcomponent: Hero Section (1st Division with Distinct Background) ---
function HeroSection() {
  return (
    <section className="hero-section-wrapper" id="about">
      {/* Organic Background Shape Backdrop */}
      <div className="hero-bg-curve-decor"></div>

      <div className="hero-container">
        <div className="hero-grid">
          {/* Left Hero Content */}
          <div className="hero-content">
            <div className="section-badge">
              <Sparkles size={13} className="badge-sparkle" />
              <span>ABOUT US</span>
            </div>
            <h1 className="hero-title">
              Empowering learners
              <span className="highlight-purple">to achieve their dreams</span>
            </h1>
            <p className="hero-desc">
              LearnHub is an innovative Learning Management System built to make
              learning accessible, engaging, and effective for everyone,
              everywhere.
            </p>
            <div className="hero-cta-group">
              <button className="btn-anim btn-primary">
                <span>Explore Courses</span>
                <ArrowRight size={17} className="btn-icon-slide" />
                <span className="btn-glow-layer"></span>
              </button>
              <button className="btn-anim btn-how-it-works">
                <span>How It Works</span>
                <div className="play-icon-circle">
                  <Play size={11} fill="currentColor" />
                </div>
              </button>
            </div>
          </div>

          {/* Right Hero Visual */}
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}

// --- Subcomponent: Statistics Section (With Rapid Counter on Cursor Hover/Move) ---
function StatisticsSection() {
  // Target values
  const statsConfig = [
    {
      id: "learners",
      target: 10,
      suffix: "K+",
      label: "Happy Learners",
      icon: <Users size={22} />,
      colorClass: "stat-icon-purple",
    },
    {
      id: "courses",
      target: 500,
      suffix: "+",
      label: "Online Courses",
      icon: <BookOpen size={22} />,
      colorClass: "stat-icon-green",
    },
    {
      id: "classes",
      target: 1,
      suffix: "K+",
      label: "Live Classes",
      icon: <Play size={20} fill="#ea580c" />,
      colorClass: "stat-icon-orange",
    },
    {
      id: "satisfaction",
      target: 95,
      suffix: "%",
      label: "Satisfaction Rate",
      icon: <Award size={22} />,
      colorClass: "stat-icon-blue",
    },
  ];

  const [counts, setCounts] = useState({
    learners: 0,
    courses: 0,
    classes: 0,
    satisfaction: 0,
  });

  const [isHovered, setIsHovered] = useState(false);
  const animationRef = useRef(null);

  // Rapid count-up trigger function
  const triggerRapidCount = useCallback((duration = 800) => {
    if (animationRef.current) cancelAnimationFrame(animationRef.current);

    const startTime = performance.now();

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Rapid ease-out exponential curve for snappy acceleration
      const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);

      setCounts({
        learners: Math.round(ease * 10),
        courses: Math.round(ease * 500),
        classes: Math.round(ease * 1),
        satisfaction: Math.round(ease * 95),
      });

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate);
      }
    };

    animationRef.current = requestAnimationFrame(animate);
  }, []);

  // Initial animation on mount
  useEffect(() => {
    triggerRapidCount(1200);
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [triggerRapidCount]);

  // Cursor Move / Hover Handler: Rapidly counts up whenever cursor enters or moves in section
  const handleSectionMouseMove = () => {
    if (!isHovered) {
      setIsHovered(true);
      triggerRapidCount(500); // Super rapid surge on cursor entry
    }
  };

  const handleCardMouseEnter = () => {
    triggerRapidCount(450); // Rapid surge on card interaction
  };

  return (
    <section
      className="stats-container"
      onMouseMove={handleSectionMouseMove}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="stats-card">
        {statsConfig.map((stat) => (
          <div
            key={stat.id}
            className="stat-item"
            onMouseEnter={handleCardMouseEnter}
          >
            <div className={`stat-icon-wrapper ${stat.colorClass}`}>
              {stat.icon}
            </div>
            <div className="stat-text">
              <span className="stat-number">
                {counts[stat.id]}
                {stat.suffix}
              </span>
              <span className="stat-label">{stat.label}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// --- Subcomponent: Mission & Values Section ---
function MissionValuesSection() {
  const checklist = [
    "Accessible learning for everyone",
    "Expert-led courses and training",
    "Practical knowledge for real-world success",
    "Continuous support and guidance",
  ];

  const values = [
    {
      title: "Excellence",
      desc: "We deliver top-quality content and learning experiences.",
      icon: <Trophy size={18} />,
      iconClass: "value-icon-purple",
    },
    {
      title: "Inclusivity",
      desc: "We believe education should be accessible to all.",
      icon: <Users size={18} />,
      iconClass: "value-icon-green",
    },
    {
      title: "Innovation",
      desc: "We continuously innovate to enhance the way people learn.",
      icon: <Lightbulb size={18} />,
      iconClass: "value-icon-amber",
    },
    {
      title: "Integrity",
      desc: "We operate with honesty, transparency and accountability.",
      icon: <ShieldCheck size={18} />,
      iconClass: "value-icon-blue",
    },
  ];

  return (
    <section className="mission-values-section">
      <div className="mission-values-grid">
        {/* Column 1: Our Mission */}
        <div className="mission-col">
          <div className="section-badge">OUR MISSION</div>
          <h2 className="col-title">Transforming education through technology</h2>
          <p className="col-desc">
            Our mission is to provide high-quality education that empowers
            individuals to build skills, grow their careers, and make a
            positive impact in the world.
          </p>
          <ul className="mission-checklist">
            {checklist.map((item, index) => (
              <li key={index} className="checklist-item">
                <div className="check-icon-circle">
                  <Check size={12} strokeWidth={3} />
                </div>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 2: Students Working Image */}
        <div className="mission-img-col">
          <div className="mission-image-wrapper">
            <img
              src="/students.png"
              alt="Students collaborating and learning with laptop"
              className="mission-student-img"
              loading="lazy"
            />
            <div className="mission-img-overlay-badge">
              <Sparkles size={14} />
              <span>Interactive Collaborative Learning</span>
            </div>
          </div>
        </div>

        {/* Column 3: Our Values */}
        <div className="values-col">
          <div className="section-badge">OUR VALUES</div>
          <h2 className="col-title">The values that drive us</h2>
          <p className="col-desc">
            We are committed to building a learning community based on trust,
            innovation and excellence.
          </p>
          <div className="values-grid">
            {values.map((val, idx) => (
              <div key={idx} className="value-card">
                <div className={`value-icon-box ${val.iconClass}`}>
                  {val.icon}
                </div>
                <h3 className="value-title">{val.title}</h3>
                <p className="value-desc">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// --- Subcomponent: Story Section (Timeline & Graphic) ---
function StorySection() {
  const [activeMilestone, setActiveMilestone] = useState(4); // Default to current year

  const timelineMilestones = [
    { year: "2018", text: "LearnHub was founded" },
    { year: "2019", text: "Launched our first courses" },
    { year: "2021", text: "Reached 1M+ learners" },
    { year: "2023", text: "500+ courses milestone" },
    { year: "2024", text: "Expanding globally with new features" },
  ];

  return (
    <section className="story-section">
      <div className="story-card">
        {/* Left 3D Illustration with Transparent Lamp & Books */}
        <div className="story-illustration-box">
          <img
            src="/story-lamp-transparent.png"
            alt="Desk Lamp, Books and Plant"
            className="story-lamp-img"
          />
          <div className="story-lamp-glow"></div>
        </div>

        {/* Right Story Content */}
        <div className="story-content">
          <div className="section-badge">OUR STORY</div>
          <h2 className="story-title">A journey to make learning better</h2>
          <p className="story-desc">
            LearnHub was founded with a simple idea — to make quality education
            available to anyone, anywhere. Since day one, we've been dedicated
            to creating meaningful learning experiences that inspire growth.
          </p>

          {/* Milestone Timeline */}
          <div className="story-timeline">
            <div className="timeline-track"></div>
            {timelineMilestones.map((milestone, idx) => (
              <div
                key={idx}
                className={`timeline-step ${activeMilestone === idx ? "active" : ""}`}
                onMouseEnter={() => setActiveMilestone(idx)}
                onClick={() => setActiveMilestone(idx)}
              >
                <div className="timeline-node">
                  <div className="timeline-node-inner"></div>
                </div>
                <div className="timeline-text-wrapper">
                  <span className="timeline-year">{milestone.year}</span>
                  <span className="timeline-text">{milestone.text}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// --- Subcomponent: Bottom CTA Banner ---
function BottomCTA() {
  return (
    <section className="cta-section">
      <div className="cta-banner">
        <div className="cta-left">
          <div className="cta-icon-box">
            <img
              src="/logo-cap.png"
              alt="LearnHub"
              className="cta-logo-img"
            />
          </div>
          <div className="cta-text-group">
            <h2 className="cta-title">Ready to start your learning journey?</h2>
            <p className="cta-subtitle">
              Join thousands of learners who are building their skills and
              achieving their goals with LearnHub.
            </p>
          </div>
        </div>
        <div className="cta-buttons">
          <button className="btn-anim btn-cta-white">
            <span>Browse Courses</span>
            <ArrowRight size={16} className="btn-icon-slide" />
          </button>
          <button className="btn-anim btn-cta-outline">
            <span>Join for Free</span>
          </button>
        </div>
      </div>
    </section>
  );
}

// --- Main App Component ---
export default function App() {
  return (
    <div className="app-container">
      {/* 1. Navbar */}
      <Navbar />

      <main className="main-content-layout">
        {/* 2. Hero Section with Dedicated Background */}
        <HeroSection />

        {/* 3. Statistics Section with Rapid Hover Counter */}
        <StatisticsSection />

        {/* 4. Mission & Values Section */}
        <MissionValuesSection />

        {/* 5. Story Section & Interactive Timeline */}
        <StorySection />

        {/* 6. Bottom CTA */}
        <BottomCTA />
      </main>
    </div>
  );
}