import { legal } from "@/content";
import { pageMetadata } from "@/lib/site";
import SiteShell from "@/components/SiteShell";
import LegalPage from "@/components/LegalPage";

export const metadata = pageMetadata({
  title: legal.privacy.title,
  description: legal.privacy.description,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <SiteShell>
      <LegalPage title={legal.privacy.title} sections={legal.privacy.sections} />
    </SiteShell>
  );
}
