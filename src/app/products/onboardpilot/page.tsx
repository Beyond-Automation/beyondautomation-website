import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import OutboundLink from "@/components/analytics/OutboundLink";
import TrackView from "@/components/analytics/TrackView";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import { articlePath, getArticle } from "@/content/journal";
import { absoluteUrl, publisherSchema } from "@/lib/site";

const path = "/products/onboardpilot";
const title = "OnboardPilot | Active Directory and Microsoft 365 Onboarding Automation";
const description =
  "OnboardPilot is an open-source PowerShell tool for new-hire provisioning in hybrid Active Directory and Microsoft 365, with guided intake and mailbox verification.";
const article = getArticle("automate-employee-onboarding");
const github = "https://github.com/Beyond-Automation/OnboardPilot";
const release = `${github}/releases/tag/v1.0.0`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: { type: "website", url: path, title, description, images: article.image ? [article.image] : undefined },
  twitter: { card: "summary_large_image", title, description, images: article.image ? [article.image.url] : undefined },
};

const sourceCode = {
  "@context": "https://schema.org",
  "@type": "SoftwareSourceCode",
  name: "OnboardPilot",
  description,
  url: absoluteUrl(path),
  codeRepository: github,
  programmingLanguage: "PowerShell",
  runtimePlatform: "PowerShell 7 on Windows",
  license: "https://opensource.org/licenses/MIT",
  version: "1.0.0",
  author: publisherSchema,
};

const steps = [
  ["Preflight and intake", "Check the environment and collect the new hire’s details, department, and site."],
  ["Active Directory account", "Create the user in the configured OU and apply the selected security groups."],
  ["Entra ID verification", "Check for the synced identity and report when it appears."],
  ["Microsoft 365 licensing", "Pause for the technician to assign the appropriate license in the admin center."],
  ["Exchange Online verification", "Check that the mailbox has been provisioned before reporting completion."],
  ["Provisioning record", "Review the summary and run log to verify the actions performed."],
];

export default function OnboardPilotPage() {
  return (
    <main id="main-content" className="min-h-screen bg-[#050816] text-white">
      <Navbar />
      <TrackView event="product_view" params={{ product: "OnboardPilot" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(sourceCode).replace(/</g, "\\u003c") }} />
      <section className="op-hero">
        <div className="op-grid" aria-hidden="true" />
        <div className="op-glow" aria-hidden="true" />
        <div className="ba-container op-shell">
          <div className="op-copy">
            <div className="op-badges">
              <span>PowerShell 7+</span><span>Hybrid AD + M365</span><span>v1.0.0</span><span>Open Source · MIT</span>
            </div>
            <p className="ba-launch-eyebrow">Beyond Automation — open source</p>
            <h1>Stop doing onboarding by hand.</h1>
            <p className="op-lead">
              OnboardPilot guides new-hire provisioning across Active Directory and Microsoft 365, from
              account creation through a verified Exchange Online mailbox. The technician controls licensing,
              and every run produces a provisioning summary and log.
            </p>
            <div className="op-actions">
              <OutboundLink href={release} destination="github" placement="product_hero" className="ba-button ba-button-primary op-buy-btn">
                Get OnboardPilot on GitHub <span aria-hidden="true">↗</span>
              </OutboundLink>
              <a href="#demo" className="ba-button ba-button-secondary">Watch the demonstration</a>
            </div>
            <p className="op-status"><strong>Status:</strong> Released · v1.0.0 · MIT license.</p>
          </div>
          <div className="op-stage" aria-label="OnboardPilot lab workflow">
            <div className="op-stage-orbit" aria-hidden="true" />
            <div className="op-window">
              <div className="op-window-bar">
                <div><span /><span /><span /></div>
                <strong>Invoke-OnboardPilot.ps1</strong>
                <em>v1.0.0</em>
              </div>
              <div className="op-window-body">
                <div className="op-term-line op-cyan">ONBOARDPILOT — HYBRID LAB</div>
                <div className="op-term-line"><span className="op-green">[+]</span> Preflight checks passed</div>
                <div className="op-term-line"><span className="op-green">[+]</span> Active Directory account created</div>
                <div className="op-term-line"><span className="op-green">[+]</span> Entra ID user confirmed</div>
                <div className="op-term-line op-cyan">[→] Technician assigns Microsoft 365 license</div>
                <div className="op-term-line"><span className="op-green">[+]</span> Exchange Online mailbox verified</div>
                <div className="op-term-line op-white op-bold">PROVISIONING COMPLETE</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="op-content">
        <div className="ba-container">
          <section id="demo" className="op-demo scroll-mt-28" aria-labelledby="op-demo-heading">
            <div className="op-section-heading">
              <p className="ba-launch-eyebrow">Engineering demonstration</p>
              <h2 id="op-demo-heading">From new hire to mailbox</h2>
              <p>Watch a real hybrid lab run with a fictional employee, including the licensing handoff and final verification.</p>
            </div>
            {article.video && <YouTubeEmbed videoId={article.video.youtubeId} title={article.video.title} placement="product_demo" />}
            <p className="op-demo-article"><a className="ba-text-link" href={articlePath(article.slug)}>Read the engineering walkthrough →</a></p>
          </section>
          <div className="op-section-heading">
            <p className="ba-launch-eyebrow">What it does</p>
            <h2>Hybrid new-hire provisioning</h2>
          </div>
          <div className="op-steps-grid">
            {steps.map(([heading, copy], index) => (
              <article key={heading}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{heading}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
          <section className="op-docs" aria-labelledby="op-docs-heading">
            <div className="op-section-heading">
              <p className="ba-launch-eyebrow">Documentation &amp; contributing</p>
              <h2 id="op-docs-heading">Run it in your lab</h2>
              <p>Review the Windows, PowerShell, directory permissions, and cloud prerequisites before your first run.</p>
            </div>
            <div className="op-docs-grid">
              <OutboundLink href={`${github}#readme`} destination="github" placement="product_docs" className="op-docs-link">README and configuration</OutboundLink>
              <OutboundLink href={release} destination="github" placement="product_docs" className="op-docs-link">Download v1.0.0</OutboundLink>
              <a className="op-docs-link" href="/products/offboardpilot">Explore OffboardPilot</a>
            </div>
          </section>
        </div>
      </section>
      <Footer />
    </main>
  );
}
