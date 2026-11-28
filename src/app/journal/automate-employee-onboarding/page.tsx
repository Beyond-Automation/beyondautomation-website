import ArticleLayout, { buildArticleMetadata } from "@/components/journal/ArticleLayout";
import OutboundLink from "@/components/analytics/OutboundLink";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import { getArticle } from "@/content/journal";

const SLUG = "automate-employee-onboarding";
const { video } = getArticle(SLUG);
const release = "https://github.com/Beyond-Automation/OnboardPilot/releases/tag/v1.0.0";

export const metadata = buildArticleMetadata(SLUG);

export default function Page() {
  return (
    <ArticleLayout slug={SLUG}>
      <p className="ba-article-lead">
        A new hire can have an Active Directory account and still be waiting for email. In a hybrid
        Microsoft environment, account creation, directory sync, licensing, and mailbox provisioning
        each have their own handoff. This lab shows how OnboardPilot connects those handoffs and
        checks the result.
      </p>

      <h2 id="watch-the-demo">Watch the OnboardPilot lab demonstration</h2>
      {video && <YouTubeEmbed videoId={video.youtubeId} title={video.title} placement="article_demo" />}
      <p>
        Follow a fictional employee from guided new-hire intake through Active Directory account
        creation, Microsoft Entra ID verification, technician-led licensing, and Exchange Online
        mailbox verification.
      </p>

      <h2 id="hybrid-onboarding-checklist">What a hybrid employee onboarding checklist needs</h2>
      <ol>
        <li><strong>Check the environment.</strong> Verify directory access, required modules, and cloud sessions before starting provisioning.</li>
        <li><strong>Collect new-hire details.</strong> Confirm the name, job title, department, and site that determine where the account belongs.</li>
        <li><strong>Create the AD user.</strong> Use the configured organizational unit and assign the security groups approved for the employee.</li>
        <li><strong>Confirm the cloud identity.</strong> Check that the account has appeared in Microsoft Entra ID before licensing it.</li>
        <li><strong>Assign the license.</strong> The technician selects and applies the Microsoft 365 license in the admin center.</li>
        <li><strong>Verify the mailbox.</strong> Confirm Exchange Online provisioning and review the run summary and log.</li>
      </ol>

      <h2 id="entra-sync">What happened when the Entra Cloud Sync trigger failed</h2>
      <p>
        In the recording, Microsoft Graph returned no active Cloud Sync provisioning job for the
        script to trigger. OnboardPilot reported the warning and continued checking for the user.
        The lab account appeared in Entra ID after about 40 seconds. That was the observed time in
        this run. Check the account and the sync service in your own environment before proceeding.
      </p>

      <h2 id="license-handoff">Why the technician assigns the Microsoft 365 license</h2>
      <p>
        The license is a decision point in the workflow. OnboardPilot pauses once it finds the
        account. The technician assigns the license in Microsoft 365, then returns to the script
        so it can check for the Exchange Online mailbox. The final summary includes the account,
        target OU, and path to the run log.
      </p>

      <h2 id="try-onboardpilot">Try OnboardPilot in your lab</h2>
      <p>
        <a href="/products/onboardpilot">OnboardPilot</a> is an MIT-licensed PowerShell tool for
        hybrid Active Directory and Microsoft 365 provisioning. Start with a fictional employee
        in a test environment and confirm the target OU, groups, cloud identity, and mailbox
        against the run log.
      </p>
      <p>
        <OutboundLink href={release} destination="github" placement="article_download">
          Download OnboardPilot v1.0.0 on GitHub
        </OutboundLink>
        {" · "}
        <a href="/journal/automate-employee-offboarding">See the companion OffboardPilot walkthrough</a>
      </p>
    </ArticleLayout>
  );
}
