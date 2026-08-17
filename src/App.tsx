import { ContactForm } from "@/components/ContactForm";
import { ContentSection } from "@/components/ContentSection";
import { Hero } from "@/components/Hero";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export default function App() {
  return (
    <div
      className="min-h-screen bg-surface text-on-surface"
      data-feature="home-screen"
      data-screen="Home"
      data-log="LOG-004"
    >
      <SiteHeader />
      <main>
        <Hero />
        <ContentSection
          id="what-we-do"
          dataFeature="section-what-we-do"
          tone="bright"
          eyebrow="What we do"
          title="Help non-tech teams ship a public site with AI."
          body="Describe the brand, sections, and contact flow. The AI builds; you click and correct. Spec first, one change at a time."
        />
        <ContentSection
          id="why-us"
          dataFeature="section-why-us"
          tone="soft"
          eyebrow="Why us"
          title="Clear structure beats a single messy HTML file."
          body="Responsive layout, a short UI checklist, and a contact form that can land in Google Sheets — without inventing an admin panel on the homepage."
        />
        <ContactForm />
      </main>
      <SiteFooter />
    </div>
  );
}
