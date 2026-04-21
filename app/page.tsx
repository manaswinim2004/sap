"use client"

import { useEffect, useRef, useState } from "react"

export default function H2RPage() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("")
  const [showBackToTop, setShowBackToTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
      setShowBackToTop(window.scrollY > 500)

      // Update active section
      const sections = document.querySelectorAll("section[id], .hero")
      let current = ""
      sections.forEach((section) => {
        const sectionTop = (section as HTMLElement).offsetTop - 100
        const sectionHeight = (section as HTMLElement).offsetHeight
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
          current = section.getAttribute("id") || ""
        }
      })
      setActiveSection(current)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      const offsetTop = element.offsetTop - 70
      window.scrollTo({ top: offsetTop, behavior: "smooth" })
    }
    setIsMobileMenuOpen(false)
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <div className="h2r-page">
      {/* Navigation */}
      <nav className={`navbar ${isScrolled ? "scrolled" : ""}`}>
        <div className="nav-container">
          <a href="#hero" onClick={(e) => { e.preventDefault(); scrollToSection("hero") }} className="nav-logo">
            <span className="logo-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
              </svg>
            </span>
            H2R SAP
          </a>
          <button
            className={`nav-toggle ${isMobileMenuOpen ? "active" : ""}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle navigation"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
          <ul className={`nav-menu ${isMobileMenuOpen ? "active" : ""}`}>
            {["introduction", "problem", "solution", "tech-stack", "unique", "future"].map((section) => (
              <li key={section}>
                <a
                  href={`#${section}`}
                  className={`nav-link ${activeSection === section ? "active" : ""}`}
                  onClick={(e) => { e.preventDefault(); scrollToSection(section) }}
                >
                  {section === "tech-stack" ? "Tech Stack" : section.charAt(0).toUpperCase() + section.slice(1)}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="hero">
        <div className="hero-bg"></div>
        <div className="hero-content">
          <span className="hero-badge">Enterprise Resource Planning</span>
          <h1 className="hero-title">
            Hire-to-Retire<br />
            <span>Employee Lifecycle</span>
          </h1>
          <p className="hero-subtitle">A Comprehensive Analysis of H2R in SAP HR</p>
          <div className="hero-author">
            <div className="author-info">
              <p className="author-name">Manaswini Mohapatra</p>
              <p className="author-details">Roll: 23053332 | BTech CSE</p>
            </div>
          </div>
          <a
            href="#introduction"
            className="hero-cta"
            onClick={(e) => { e.preventDefault(); scrollToSection("introduction") }}
          >
            Explore Analysis
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 5v14M19 12l-7 7-7-7" />
            </svg>
          </a>
        </div>
        <div className="hero-visual">
          <LifecycleCircle />
        </div>
      </section>

      {/* Introduction Section */}
      <section className="section" id="introduction">
        <div className="container">
          <div className="section-header">
            <span className="section-number">01</span>
            <h2 className="section-title">Introduction</h2>
          </div>
          <div className="intro-grid">
            <div className="intro-content">
              <p className="lead-text">
                The Hire-to-Retire (H2R) process is a fundamental pillar of Human Capital Management (HCM).
              </p>
              <p>
                It refers to the end-to-end journey an employee traverses within an organization, starting from the
                point of their initial application to their eventual exit via retirement, resignation, or termination.
              </p>
              <p>
                In the context of global enterprise transformation, <strong>SAP</strong> (specifically through S/4HANA
                and SuccessFactors) provides the technological infrastructure to digitize and optimize this journey.
              </p>
              <div className="highlight-box">
                <div className="highlight-icon">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 16v-4M12 8h.01" />
                  </svg>
                </div>
                <div className="highlight-content">
                  <h4>Single Source of Truth</h4>
                  <p>
                    {`Integrating the H2R cycle into a unified ERP system means an employee's data flows seamlessly from
                    Recruitment into Payroll, Benefits, and Career Development systems without manual intervention.`}
                  </p>
                </div>
              </div>
            </div>
            <div className="intro-visual">
              <FlowDiagram />
            </div>
          </div>
        </div>
      </section>

      {/* Problem Statement Section */}
      <section className="section section-dark" id="problem">
        <div className="container">
          <div className="section-header">
            <span className="section-number">02</span>
            <h2 className="section-title">Problem Statement</h2>
          </div>
          <p className="section-intro">
            Before the advent of integrated systems like SAP SuccessFactors, Human Resource departments faced critical
            systemic challenges:
          </p>
          <div className="problems-grid">
            <ProblemCard
              icon={<FileIcon />}
              title="Fragmented Records"
              description={`Employee information was stored in disparate spreadsheets and legacy local databases, leading to "data silos" where different departments held conflicting records of the same employee.`}
            />
            <ProblemCard
              icon={<ClockIcon />}
              title="Inefficient Onboarding"
              description="New hires often spent their first week inactive due to delayed IT provisioning, manual document processing, and lack of coordinated workflows between HR and Operations."
            />
            <ProblemCard
              icon={<DollarIcon />}
              title="Payroll Inaccuracies"
              description="Manual transfer of time-tracking data to payroll engines frequently resulted in errors, leading to legal compliance issues and employee dissatisfaction."
            />
            <ProblemCard
              icon={<EyeIcon />}
              title="Lack of Talent Visibility"
              description="Organizations had no real-time way to identify high-performing individuals or plan for future leadership gaps, leading to poor succession planning."
            />
          </div>
        </div>
      </section>

      {/* Solution & Features Section */}
      <section className="section" id="solution">
        <div className="container">
          <div className="section-header">
            <span className="section-number">03</span>
            <h2 className="section-title">Solution & Features</h2>
          </div>
          <p className="section-intro">
            {`SAP's H2R solution provides a modular yet integrated approach. Below are the core features mapped across
            the lifecycle:`}
          </p>
          <div className="features-timeline">
            <div className="timeline-line"></div>
            <FeatureItem
              marker="A"
              title="Recruitment & Talent Acquisition"
              description={`SAP SuccessFactors Recruiting utilizes job marketing tools and a centralized Applicant Tracking System (ATS). It leverages AI to help HR professionals match candidate resumes with job descriptions, significantly reducing the "Time-to-Hire" metric.`}
              tags={["AI Matching", "ATS", "Job Marketing"]}
            />
            <FeatureItem
              marker="B"
              title="Onboarding Excellence"
              description="The onboarding module bridges the gap between hiring and productivity. It provides a digital portal where new hires can sign paperwork (via DocuSign integration), meet their teams virtually, and access training materials before their official start date."
              tags={["Digital Portal", "DocuSign", "Pre-boarding"]}
            />
            <FeatureItem
              marker="C"
              title="Employee Central (Core HR)"
              description={`This serves as the master database for all employee-related data. It manages organizational hierarchies, job codes, and global legal compliance. Its features include 'Effective Dating', which allows HR to view historical data or schedule future salary increments automatically.`}
              tags={["Master Database", "Effective Dating", "Compliance"]}
            />
            <FeatureItem
              marker="D"
              title="Time & Payroll Management"
              description="Integration between Time Tracking and Employee Central Payroll ensures that every hour worked is accurately compensated. SAP handles complex global tax regulations, social insurance deductions, and localized payout formats automatically."
              tags={["Time Tracking", "Global Tax", "Auto Payroll"]}
            />
            <FeatureItem
              marker="E"
              title="Performance & Goals"
              description="Instead of traditional yearly reviews, SAP enables Continuous Performance Management. Employees can receive real-time feedback from peers and managers, which directly informs their learning paths and bonus structures."
              tags={["Real-time Feedback", "Learning Paths", "Bonus Tracking"]}
            />
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="section section-gradient" id="tech-stack">
        <div className="container">
          <div className="section-header">
            <span className="section-number">04</span>
            <h2 className="section-title">Tech Stack</h2>
          </div>
          <p className="section-intro">
            The technical foundation of the SAP H2R solution is built on modern, high-performance architecture designed
            for global scale:
          </p>
          <div className="tech-grid">
            <TechCard
              icon={<DatabaseIcon />}
              title="SAP HANA"
              subtitle="In-Memory Database"
              description="The engine that allows for real-time processing of massive datasets, such as global payroll calculation or workforce analytics."
            />
            <TechCard
              icon={<LayersIcon />}
              title="SAP SuccessFactors"
              subtitle="SaaS Platform"
              description="A multi-tenant cloud application suite that hosts the HR lifecycle modules for seamless employee management."
            />
            <TechCard
              icon={<GridIcon />}
              title="SAP Fiori"
              subtitle="UI Design Language"
              description="Provides a consumer-grade experience (mobile apps/web) for employees to submit leaves or check payslips."
            />
            <TechCard
              icon={<SunIcon />}
              title="SAP BTP"
              subtitle="Business Technology Platform"
              description="Used for building custom extensions or integrating third-party tools via OData and SOAP APIs."
            />
          </div>
          <ArchitectureDiagram />
        </div>
      </section>

      {/* Unique Highlights Section */}
      <section className="section" id="unique">
        <div className="container">
          <div className="section-header">
            <span className="section-number">05</span>
            <h2 className="section-title">Unique Highlights</h2>
          </div>
          <div className="unique-grid">
            <UniqueCard
              number="100+"
              title="Hyper-Localization"
              description="SAP provides pre-configured legal and tax compliance for over 100 countries, making it the preferred choice for multinational conglomerates."
            />
            <UniqueCard
              icon={<ChartIcon />}
              title="End-to-End Analytics"
              description={`Through 'People Analytics,' leadership can correlate HR data with financial performance, such as measuring the ROI of employee training programs.`}
            />
            <UniqueCard
              icon={<UsersIcon />}
              title="Total Workforce Management"
              description="The ability to manage both full-time employees and external contractors (contingent labor) in a single unified platform."
            />
          </div>
        </div>
      </section>

      {/* Future Improvements Section */}
      <section className="section section-dark" id="future">
        <div className="container">
          <div className="section-header">
            <span className="section-number">06</span>
            <h2 className="section-title">Future Improvements</h2>
          </div>
          <p className="section-intro">
            {`The SAP H2R roadmap is heavily focused on transitioning toward "Autonomous HR" driven by artificial
            intelligence:`}
          </p>
          <div className="future-grid">
            <FutureCard
              icon={<BotIcon />}
              title="Joule (Generative AI)"
              description={`SAP's AI copilot that assists employees in finding information. For example, an employee could ask Joule, "How many vacation days can I carry forward?" and get an instant, policy-accurate answer.`}
            />
            <FutureCard
              icon={<TrendDownIcon />}
              title="Predictive Attrition Modeling"
              description="Using machine learning algorithms to identify employees who are likely to leave based on engagement levels and tenure, allowing managers to intervene proactively."
            />
            <FutureCard
              icon={<LinkIcon />}
              title="Blockchain Verification"
              description="Implementing decentralized ledgers to instantly verify educational certificates and previous work history during the hiring process."
            />
            <FutureCard
              icon={<TargetIcon />}
              title="Skill Graphing"
              description="Automatically mapping the evolving skills of a workforce to recommend personalized career paths and internal mobility opportunities."
            />
          </div>
        </div>
      </section>

      {/* Conclusion Section */}
      <section className="section section-conclusion" id="conclusion">
        <div className="container">
          <div className="conclusion-content">
            <h2>Conclusion</h2>
            <p className="conclusion-text">
              The H2R lifecycle in SAP is not just an administrative tool; it is a <strong>strategic asset</strong> for
              modern enterprises.
            </p>
            <p>
              For a Computer Science professional, the integration of cloud computing, in-memory databases, and
              mobile-first design in SAP HR demonstrates how technology can humanize the enterprise experience.
            </p>
            <blockquote>
              {`"By automating the transactional Hire-to-Retire cycle, organizations can ensure compliance and efficiency
              while focusing on their most important asset: the people."`}
            </blockquote>
          </div>
        </div>
      </section>

      {/* References Section */}
      <section className="section section-references">
        <div className="container">
          <h3>References</h3>
          <ol className="references-list">
            <li>SAP SuccessFactors Solution Overview Documentation (2024)</li>
            <li>ERP Systems Implementation - BTech CSE Curriculum Guidelines</li>
            <li>SAP S/4HANA Cloud Integration Guide for HR Management</li>
          </ol>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <p>H2R Employee Lifecycle Analysis | ERP Assignment</p>
            <p className="footer-author">Manaswini Mohapatra | Roll: 23053332 | BTech CSE</p>
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      <button
        className={`back-to-top ${showBackToTop ? "visible" : ""}`}
        onClick={scrollToTop}
        aria-label="Back to top"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </button>

      <style jsx global>{`
        :root {
          --primary: #0066cc;
          --primary-dark: #004c99;
          --accent: #00c4b4;
          --dark: #0f172a;
          --dark-lighter: #1e293b;
          --gray: #64748b;
          --gray-light: #94a3b8;
          --light: #f8fafc;
          --white: #ffffff;
          --gradient: linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%);
        }

        *, *::before, *::after {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          color: var(--dark);
          line-height: 1.6;
          background: var(--white);
          overflow-x: hidden;
        }

        h1, h2, h3, h4, h5, h6 {
          font-weight: 700;
          line-height: 1.2;
        }

        a {
          text-decoration: none;
          color: inherit;
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
        }

        /* Navigation */
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid rgba(0, 0, 0, 0.05);
          transition: all 0.3s ease;
        }

        .navbar.scrolled {
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
        }

        .nav-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 70px;
        }

        .nav-logo {
          display: flex;
          align-items: center;
          gap: 8px;
          font-weight: 700;
          font-size: 1.25rem;
          color: var(--dark);
        }

        .logo-icon {
          color: var(--primary);
        }

        .nav-menu {
          display: flex;
          list-style: none;
          gap: 32px;
        }

        .nav-link {
          font-size: 0.9rem;
          font-weight: 500;
          color: var(--gray);
          transition: color 0.3s ease;
          position: relative;
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0;
          height: 2px;
          background: var(--primary);
          transition: width 0.3s ease;
        }

        .nav-link:hover,
        .nav-link.active {
          color: var(--primary);
        }

        .nav-link:hover::after,
        .nav-link.active::after {
          width: 100%;
        }

        .nav-toggle {
          display: none;
          flex-direction: column;
          gap: 5px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 5px;
        }

        .nav-toggle span {
          width: 24px;
          height: 2px;
          background: var(--dark);
          transition: all 0.3s ease;
        }

        /* Hero Section */
        .hero {
          min-height: 100vh;
          display: flex;
          align-items: center;
          position: relative;
          padding: 100px 24px 60px;
          overflow: hidden;
        }

        .hero-bg {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 50%, #f0fdfa 100%);
          z-index: -1;
        }

        .hero-content {
          flex: 1;
          max-width: 600px;
        }

        .hero-badge {
          display: inline-block;
          padding: 8px 16px;
          background: var(--white);
          border: 1px solid rgba(0, 102, 204, 0.2);
          border-radius: 50px;
          font-size: 0.85rem;
          font-weight: 500;
          color: var(--primary);
          margin-bottom: 24px;
        }

        .hero-title {
          font-size: clamp(2.5rem, 5vw, 4rem);
          color: var(--dark);
          margin-bottom: 16px;
        }

        .hero-title span {
          background: var(--gradient);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero-subtitle {
          font-size: 1.25rem;
          color: var(--gray);
          margin-bottom: 32px;
        }

        .hero-author {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 40px;
          padding: 16px;
          background: var(--white);
          border-radius: 12px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
          width: fit-content;
        }

        .author-name {
          font-weight: 600;
          color: var(--dark);
        }

        .author-details {
          font-size: 0.85rem;
          color: var(--gray);
        }

        .hero-cta {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 14px 28px;
          background: var(--gradient);
          color: var(--white);
          font-weight: 600;
          border-radius: 50px;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .hero-cta:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(0, 102, 204, 0.3);
        }

        .hero-visual {
          flex: 1;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        /* Sections */
        .section {
          padding: 100px 0;
        }

        .section-dark {
          background: var(--dark);
          color: var(--white);
        }

        .section-dark .section-title {
          color: var(--white);
        }

        .section-dark .section-intro {
          color: var(--gray-light);
        }

        .section-gradient {
          background: linear-gradient(180deg, var(--light) 0%, var(--white) 100%);
        }

        .section-header {
          margin-bottom: 48px;
        }

        .section-number {
          display: block;
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--primary);
          margin-bottom: 8px;
          letter-spacing: 2px;
        }

        .section-title {
          font-size: clamp(2rem, 4vw, 3rem);
          color: var(--dark);
        }

        .section-intro {
          font-size: 1.1rem;
          color: var(--gray);
          max-width: 700px;
          margin-bottom: 48px;
        }

        /* Introduction Section */
        .intro-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
        }

        .intro-content p {
          margin-bottom: 20px;
          color: var(--gray);
        }

        .lead-text {
          font-size: 1.25rem;
          color: var(--dark) !important;
          font-weight: 500;
        }

        .highlight-box {
          display: flex;
          gap: 16px;
          padding: 24px;
          background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
          border-radius: 16px;
          margin-top: 32px;
        }

        .highlight-icon {
          color: var(--primary);
          flex-shrink: 0;
        }

        .highlight-content h4 {
          color: var(--dark);
          margin-bottom: 8px;
        }

        .highlight-content p {
          margin: 0;
          font-size: 0.95rem;
        }

        /* Problem Cards */
        .problems-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
        }

        .problem-card {
          padding: 32px;
          background: var(--dark-lighter);
          border-radius: 16px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          transition: transform 0.3s ease, border-color 0.3s ease;
        }

        .problem-card:hover {
          transform: translateY(-5px);
          border-color: var(--primary);
        }

        .problem-icon {
          width: 48px;
          height: 48px;
          margin-bottom: 16px;
          color: var(--accent);
        }

        .problem-card h3 {
          font-size: 1.25rem;
          margin-bottom: 12px;
          color: var(--white);
        }

        .problem-card p {
          color: var(--gray-light);
          font-size: 0.95rem;
        }

        /* Features Timeline */
        .features-timeline {
          position: relative;
          padding-left: 60px;
        }

        .timeline-line {
          position: absolute;
          left: 24px;
          top: 0;
          bottom: 0;
          width: 2px;
          background: linear-gradient(180deg, var(--primary) 0%, var(--accent) 100%);
        }

        .feature-item {
          position: relative;
          margin-bottom: 48px;
        }

        .feature-item:last-child {
          margin-bottom: 0;
        }

        .feature-marker {
          position: absolute;
          left: -60px;
          width: 48px;
          height: 48px;
          background: var(--gradient);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--white);
          font-weight: 700;
          font-size: 1.1rem;
          box-shadow: 0 4px 15px rgba(0, 102, 204, 0.3);
        }

        .feature-content {
          padding: 32px;
          background: var(--white);
          border-radius: 16px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.06);
          border: 1px solid rgba(0, 0, 0, 0.05);
        }

        .feature-content h3 {
          font-size: 1.35rem;
          color: var(--dark);
          margin-bottom: 12px;
        }

        .feature-content p {
          color: var(--gray);
          margin-bottom: 16px;
        }

        .feature-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .tag {
          padding: 6px 12px;
          background: var(--light);
          color: var(--primary);
          font-size: 0.8rem;
          font-weight: 500;
          border-radius: 50px;
        }

        /* Tech Stack */
        .tech-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
          margin-bottom: 60px;
        }

        .tech-card {
          padding: 32px 24px;
          background: var(--white);
          border-radius: 16px;
          text-align: center;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.06);
          border: 1px solid rgba(0, 0, 0, 0.05);
          transition: transform 0.3s ease;
        }

        .tech-card:hover {
          transform: translateY(-8px);
        }

        .tech-icon {
          width: 80px;
          height: 80px;
          margin: 0 auto 20px;
          background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--primary);
        }

        .tech-card h3 {
          font-size: 1.1rem;
          color: var(--dark);
          margin-bottom: 4px;
        }

        .tech-subtitle {
          font-size: 0.85rem;
          color: var(--primary);
          font-weight: 500;
          margin-bottom: 12px;
        }

        .tech-card p:last-child {
          font-size: 0.9rem;
          color: var(--gray);
        }

        /* Architecture Diagram */
        .architecture-diagram {
          background: var(--white);
          padding: 48px;
          border-radius: 20px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.08);
        }

        .architecture-diagram h3 {
          text-align: center;
          margin-bottom: 40px;
          color: var(--dark);
        }

        .arch-visual {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0;
          position: relative;
        }

        .arch-layer {
          padding: 20px 60px;
          border-radius: 12px;
          text-align: center;
          font-weight: 600;
          width: 100%;
          max-width: 500px;
        }

        .arch-top {
          background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%);
          color: var(--primary-dark);
        }

        .arch-middle {
          background: linear-gradient(135deg, #f0fdfa 0%, #ccfbf1 100%);
          color: #047857;
        }

        .arch-bottom {
          background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
          color: #b45309;
        }

        .arch-connector {
          width: 2px;
          height: 30px;
          background: var(--gray-light);
        }

        .arch-side {
          position: absolute;
          right: 10%;
          top: 50%;
          transform: translateY(-50%);
          padding: 16px 24px;
          background: linear-gradient(135deg, #fce7f3 0%, #fbcfe8 100%);
          color: #be185d;
          font-weight: 600;
          border-radius: 12px;
          writing-mode: vertical-rl;
          text-orientation: mixed;
        }

        /* Unique Points */
        .unique-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .unique-card {
          padding: 40px 32px;
          background: var(--white);
          border-radius: 20px;
          text-align: center;
          box-shadow: 0 15px 50px rgba(0, 0, 0, 0.08);
          border: 1px solid rgba(0, 0, 0, 0.05);
          transition: transform 0.3s ease;
        }

        .unique-card:hover {
          transform: translateY(-8px);
        }

        .unique-number {
          font-size: 3rem;
          font-weight: 700;
          background: var(--gradient);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 8px;
        }

        .unique-icon {
          color: var(--primary);
          margin-bottom: 8px;
        }

        .unique-card h3 {
          font-size: 1.25rem;
          color: var(--dark);
          margin-bottom: 12px;
        }

        .unique-card p {
          color: var(--gray);
          font-size: 0.95rem;
        }

        /* Future Improvements */
        .future-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
        }

        .future-card {
          display: flex;
          gap: 20px;
          padding: 32px;
          background: var(--dark-lighter);
          border-radius: 16px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          transition: transform 0.3s ease, border-color 0.3s ease;
        }

        .future-card:hover {
          transform: translateY(-5px);
          border-color: var(--accent);
        }

        .future-icon {
          color: var(--accent);
          flex-shrink: 0;
        }

        .future-content h3 {
          font-size: 1.15rem;
          color: var(--white);
          margin-bottom: 8px;
        }

        .future-content p {
          color: var(--gray-light);
          font-size: 0.95rem;
        }

        /* Conclusion */
        .section-conclusion {
          background: var(--gradient);
          color: var(--white);
          text-align: center;
        }

        .conclusion-content {
          max-width: 800px;
          margin: 0 auto;
        }

        .conclusion-content h2 {
          font-size: 2.5rem;
          margin-bottom: 24px;
        }

        .conclusion-text {
          font-size: 1.25rem;
          margin-bottom: 16px;
        }

        .conclusion-content p {
          font-size: 1.1rem;
          opacity: 0.9;
          margin-bottom: 32px;
        }

        .conclusion-content blockquote {
          font-size: 1.35rem;
          font-style: italic;
          padding: 32px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 16px;
          border-left: 4px solid var(--white);
        }

        /* References */
        .section-references {
          padding: 60px 0;
          background: var(--light);
        }

        .section-references h3 {
          font-size: 1.5rem;
          margin-bottom: 24px;
          color: var(--dark);
        }

        .references-list {
          padding-left: 24px;
          color: var(--gray);
        }

        .references-list li {
          margin-bottom: 12px;
        }

        /* Footer */
        .footer {
          padding: 40px 0;
          background: var(--dark);
          text-align: center;
        }

        .footer-content p {
          color: var(--gray-light);
          font-size: 0.9rem;
        }

        .footer-author {
          margin-top: 8px;
          color: var(--gray);
        }

        /* Back to Top */
        .back-to-top {
          position: fixed;
          bottom: 30px;
          right: 30px;
          width: 50px;
          height: 50px;
          background: var(--gradient);
          color: var(--white);
          border: none;
          border-radius: 50%;
          cursor: pointer;
          opacity: 0;
          visibility: hidden;
          transition: all 0.3s ease;
          box-shadow: 0 4px 20px rgba(0, 102, 204, 0.3);
          z-index: 999;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .back-to-top.visible {
          opacity: 1;
          visibility: visible;
        }

        .back-to-top:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 30px rgba(0, 102, 204, 0.4);
        }

        /* Flow Diagram */
        .flow-diagram {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: center;
          gap: 16px;
          padding: 40px;
          background: var(--white);
          border-radius: 20px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.08);
        }

        .flow-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          padding: 20px;
          background: var(--light);
          border-radius: 12px;
          transition: transform 0.3s ease;
        }

        .flow-item:hover {
          transform: translateY(-5px);
        }

        .flow-icon {
          color: var(--primary);
        }

        .flow-item span {
          font-weight: 500;
          font-size: 0.9rem;
          color: var(--dark);
        }

        .flow-arrow {
          font-size: 1.5rem;
          color: var(--primary);
          font-weight: bold;
        }

        /* Lifecycle Circle */
        .lifecycle-circle {
          position: relative;
          width: 350px;
          height: 350px;
        }

        .circle-item {
          position: absolute;
          width: 80px;
          height: 80px;
          background: var(--white);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);
          font-weight: 600;
          font-size: 0.85rem;
          color: var(--dark);
          animation: float 3s ease-in-out infinite;
        }

        .circle-item:nth-child(1) { top: 0; left: 50%; transform: translateX(-50%); animation-delay: 0s; }
        .circle-item:nth-child(2) { top: 15%; right: 5%; animation-delay: 0.2s; }
        .circle-item:nth-child(3) { bottom: 15%; right: 5%; animation-delay: 0.4s; }
        .circle-item:nth-child(4) { bottom: 0; left: 50%; transform: translateX(-50%); animation-delay: 0.6s; }
        .circle-item:nth-child(5) { bottom: 15%; left: 5%; animation-delay: 0.8s; }
        .circle-item:nth-child(6) { top: 15%; left: 5%; animation-delay: 1s; }

        .circle-center {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 120px;
          height: 120px;
          background: var(--gradient);
          border-radius: 50%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          color: var(--white);
          box-shadow: 0 10px 40px rgba(0, 102, 204, 0.3);
        }

        .circle-center span {
          font-weight: 700;
          font-size: 1.5rem;
        }

        .circle-center small {
          font-size: 0.75rem;
          opacity: 0.9;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(var(--tx, 0)); }
          50% { transform: translateY(-10px) translateX(var(--tx, 0)); }
        }

        .circle-item:nth-child(1), .circle-item:nth-child(4) {
          --tx: -50%;
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .tech-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .arch-side {
            position: static;
            writing-mode: horizontal-tb;
            text-orientation: mixed;
            transform: none;
            margin-top: 24px;
          }
        }

        @media (max-width: 768px) {
          .nav-menu {
            position: fixed;
            top: 70px;
            left: 0;
            right: 0;
            background: var(--white);
            flex-direction: column;
            padding: 24px;
            gap: 16px;
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
            transform: translateY(-150%);
            opacity: 0;
            transition: all 0.3s ease;
          }

          .nav-menu.active {
            transform: translateY(0);
            opacity: 1;
          }

          .nav-toggle {
            display: flex;
          }

          .nav-toggle.active span:nth-child(1) {
            transform: rotate(45deg) translate(5px, 5px);
          }

          .nav-toggle.active span:nth-child(2) {
            opacity: 0;
          }

          .nav-toggle.active span:nth-child(3) {
            transform: rotate(-45deg) translate(5px, -5px);
          }

          .hero {
            flex-direction: column;
            text-align: center;
            padding-top: 120px;
          }

          .hero-content {
            max-width: 100%;
          }

          .hero-author {
            margin: 0 auto 40px;
          }

          .hero-visual {
            margin-top: 40px;
          }

          .lifecycle-circle {
            width: 280px;
            height: 280px;
          }

          .circle-item {
            width: 60px;
            height: 60px;
            font-size: 0.7rem;
          }

          .circle-center {
            width: 90px;
            height: 90px;
          }

          .circle-center span {
            font-size: 1.2rem;
          }

          .intro-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }

          .problems-grid,
          .future-grid {
            grid-template-columns: 1fr;
          }

          .unique-grid {
            grid-template-columns: 1fr;
          }

          .features-timeline {
            padding-left: 40px;
          }

          .feature-marker {
            left: -40px;
            width: 36px;
            height: 36px;
            font-size: 0.9rem;
          }

          .timeline-line {
            left: 17px;
          }

          .tech-grid {
            grid-template-columns: 1fr;
          }

          .flow-diagram {
            padding: 24px;
          }

          .flow-arrow {
            display: none;
          }

          .architecture-diagram {
            padding: 24px;
          }

          .arch-layer {
            padding: 16px 24px;
            font-size: 0.9rem;
          }
        }
      `}</style>
    </div>
  )
}

// Component: Lifecycle Circle
function LifecycleCircle() {
  const stages = ["Hire", "Onboard", "Develop", "Perform", "Reward", "Retire"]
  return (
    <div className="lifecycle-circle">
      {stages.map((stage, i) => (
        <div key={stage} className="circle-item" style={{ "--i": i } as React.CSSProperties}>
          <span>{stage}</span>
        </div>
      ))}
      <div className="circle-center">
        <span>H2R</span>
        <small>Lifecycle</small>
      </div>
    </div>
  )
}

// Component: Flow Diagram
function FlowDiagram() {
  const steps = [
    { icon: <ClipboardIcon />, label: "Application" },
    { icon: <TargetIcon />, label: "Recruitment" },
    { icon: <BriefcaseIcon />, label: "Employment" },
    { icon: <TrendUpIcon />, label: "Growth" },
    { icon: <GraduationIcon />, label: "Exit" },
  ]
  return (
    <div className="flow-diagram">
      {steps.map((step, i) => (
        <div key={step.label} style={{ display: "contents" }}>
          <div className="flow-item">
            <div className="flow-icon">{step.icon}</div>
            <span>{step.label}</span>
          </div>
          {i < steps.length - 1 && <div className="flow-arrow">{">"}</div>}
        </div>
      ))}
    </div>
  )
}

// Component: Problem Card
function ProblemCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="problem-card">
      <div className="problem-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  )
}

// Component: Feature Item
function FeatureItem({ marker, title, description, tags }: { marker: string; title: string; description: string; tags: string[] }) {
  return (
    <div className="feature-item">
      <div className="feature-marker">{marker}</div>
      <div className="feature-content">
        <h3>{title}</h3>
        <p>{description}</p>
        <div className="feature-tags">
          {tags.map((tag) => (
            <span key={tag} className="tag">{tag}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

// Component: Tech Card
function TechCard({ icon, title, subtitle, description }: { icon: React.ReactNode; title: string; subtitle: string; description: string }) {
  return (
    <div className="tech-card">
      <div className="tech-icon">{icon}</div>
      <h3>{title}</h3>
      <p className="tech-subtitle">{subtitle}</p>
      <p>{description}</p>
    </div>
  )
}

// Component: Architecture Diagram
function ArchitectureDiagram() {
  return (
    <div className="architecture-diagram">
      <h3>Architecture Overview</h3>
      <div className="arch-visual">
        <div className="arch-layer arch-top">
          <span>SAP Fiori (User Interface)</span>
        </div>
        <div className="arch-connector"></div>
        <div className="arch-layer arch-middle">
          <span>SAP SuccessFactors (Application Layer)</span>
        </div>
        <div className="arch-connector"></div>
        <div className="arch-layer arch-bottom">
          <span>SAP HANA (Database Layer)</span>
        </div>
        <div className="arch-side">
          <span>SAP BTP (Integration)</span>
        </div>
      </div>
    </div>
  )
}

// Component: Unique Card
function UniqueCard({ number, icon, title, description }: { number?: string; icon?: React.ReactNode; title: string; description: string }) {
  return (
    <div className="unique-card">
      {number && <div className="unique-number">{number}</div>}
      {icon && <div className="unique-icon">{icon}</div>}
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  )
}

// Component: Future Card
function FutureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="future-card">
      <div className="future-icon">{icon}</div>
      <div className="future-content">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  )
}

// Icons
function FileIcon() {
  return (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <polyline points="10 9 9 9 8 9" />
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  )
}

function DollarIcon() {
  return (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <line x1="12" y1="1" x2="12" y2="23" />
      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  )
}

function EyeIcon() {
  return (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
}

function DatabaseIcon() {
  return (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
    </svg>
  )
}

function LayersIcon() {
  return (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </svg>
  )
}

function GridIcon() {
  return (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="14" y="14" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
    </svg>
  )
}

function SunIcon() {
  return (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  )
}

function ChartIcon() {
  return (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <line x1="18" y1="20" x2="18" y2="10" />
      <line x1="12" y1="20" x2="12" y2="4" />
      <line x1="6" y1="20" x2="6" y2="14" />
    </svg>
  )
}

function UsersIcon() {
  return (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  )
}

function BotIcon() {
  return (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="11" width="18" height="10" rx="2" />
      <circle cx="12" cy="5" r="2" />
      <path d="M12 7v4" />
      <line x1="8" y1="16" x2="8" y2="16" />
      <line x1="16" y1="16" x2="16" y2="16" />
    </svg>
  )
}

function TrendDownIcon() {
  return (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <polyline points="23 18 13.5 8.5 8.5 13.5 1 6" />
      <polyline points="17 18 23 18 23 12" />
    </svg>
  )
}

function LinkIcon() {
  return (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  )
}

function TargetIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  )
}

function ClipboardIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
    </svg>
  )
}

function BriefcaseIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  )
}

function TrendUpIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </svg>
  )
}

function GraduationIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" />
    </svg>
  )
}
