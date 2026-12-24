import { projects } from "@/content/projects";

/**
 * Homepage hero. The copy leads with the employee lifecycle (OnboardPilot and
 * OffboardPilot), with AIHAT as the free front door. The visual shows the whole Beyond
 * Automation portfolio and the open engineering workflow, with every project
 * given the same weight. Product-specific visuals (such as the AIHAT
 * dashboard) live on their own product pages.
 */

const workflow = [
  { step: "01", label: "Build", detail: "Hybrid infrastructure lab" },
  { step: "02", label: "Document", detail: "Engineering Journal" },
  { step: "03", label: "Demonstrate", detail: "YouTube lab demos" },
  { step: "04", label: "Publish", detail: "GitHub, open to contributors" },
];

const trustPoints = [
  "Open source (MIT)",
  "Built by a Senior Infrastructure Solutions Engineer",
  "No telemetry",
];

function OrganizationVisual() {
  return (
    <div className="hero-dashboard-wrap" aria-label="Beyond Automation engineering portfolio overview">
      <div className="dashboard-glow" />
      <div className="dashboard-orbit" />

      <div className="ba-live-panel">
        <div className="dashboard-inner">
          <div className="dashboard-header">
            <div>
              <p className="dashboard-kicker">github.com/Beyond-Automation</p>
              <div className="dashboard-title-row">
                <h2>Engineering Portfolio</h2>
                <span className="ba-badge ba-badge-green">
                  <span className="live-dot" />
                  Built in the open
                </span>
              </div>
            </div>
          </div>

          <ul className="org-project-grid" aria-label="Projects">
            {projects.map((project) => (
              <li key={project.name} className="org-project-tile">
                <div className="org-project-top">
                  <strong>{project.name}</strong>
                  <span>{project.status}</span>
                </div>
                <p>{project.tagline}</p>
                <small>{project.release}</small>
              </li>
            ))}
          </ul>

          <ol className="org-workflow" aria-label="How we engineer">
            {workflow.map((item) => (
              <li key={item.step}>
                <span>{item.step}</span>
                <strong>{item.label}</strong>
                <small>{item.detail}</small>
              </li>
            ))}
          </ol>

          <div className="org-terminal" aria-hidden="true">
            <p><b>$</b> git clone https://github.com/Beyond-Automation/OffboardPilot</p>
            <p><span>[OPEN]</span> Inspect the code, open an issue, send a pull request</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="hero-section">
      <div className="hero-grid" />
      <div className="hero-space" />
      <div className="hero-galaxy hero-galaxy-primary" />
      <div className="hero-galaxy hero-galaxy-secondary" />
      <div className="hero-galaxy-horizon" />
      <div className="hero-nebula" />
      <div className="hero-orb hero-orb-left" />
      <div className="hero-orb hero-orb-right" />
      <div className="hero-beam hero-beam-one" />
      <div className="hero-beam hero-beam-two" />
      <div className="hero-vignette" />

      <div className="ba-container hero-layout">
        <div className="hero-copy">
          <span className="ba-badge ba-badge-blue hero-badge">
            <span className="ba-badge-dot" />
            Open-source infrastructure engineering
          </span>

          <h1 className="hero-title">Automate the employee lifecycle.</h1>

          <p className="hero-description">OnboardPilot and OffboardPilot bring repeatable identity operations to Active Directory, Microsoft Entra ID, and Microsoft 365 — guided PowerShell workflows with logging, guided checks, and audit trails.</p>

          <div className="hero-actions">
            <a href="/products/onboardpilot" className="ba-button ba-button-primary">
              Try OnboardPilot
              <span className="ml-2" aria-hidden="true">→</span>
            </a>
            <a href="/products/offboardpilot#demo" className="ba-button ba-button-secondary">
              Watch OffboardPilot lab
            </a>
          </div>

          <ul className="hero-trust-line" aria-label="Why trust these tools">
            {trustPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>

          <div className="hero-front-door">
            <p><strong>New here?</strong> Start free with AIHAT — Windows health audit in minutes.</p>
            <a href="/aihat" className="hero-front-door-link">
              Download AIHAT <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <OrganizationVisual />
      </div>
    </section>
  );
}
