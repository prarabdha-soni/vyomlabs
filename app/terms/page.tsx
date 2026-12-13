import { legal } from "@/content";
import { pageMetadata } from "@/lib/site";
import SiteShell from "@/components/SiteShell";
import LegalPage from "@/components/LegalPage";

export const metadata = pageMetadata({
  title: legal.terms.title,
  description: legal.terms.description,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <SiteShell>
      <LegalPage title={legal.terms.title} sections={legal.terms.sections} />
    </SiteShell>
  );
}
