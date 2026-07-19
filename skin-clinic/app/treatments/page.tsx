import { PageHero } from "@/components/ui/page-hero";
import { TreatmentsGrid } from "@/components/services/treatments-grid";
import { CTASection } from "@/components/home/cta-section";
import { JsonLd } from "@/components/ui/json-ld";
import { getBreadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Skin, Hair & Laser Treatments in Latur",
  description: "Explore 20+ dermatology treatments at Dr. Anand Patil Skin Clinic, Latur — acne, pigmentation, hair loss, laser, vitiligo, psoriasis and more.",
  path: "/treatments",
});

export default function TreatmentsPage() {
  return (
    <>
      <JsonLd data={getBreadcrumbSchema([{ name: "Home", path: "/" }, { name: "Treatments", path: "/treatments" }])} />
      <PageHero
        eyebrow="Our Treatments"
        title="Medical, cosmetic & surgical dermatology"
        description="20+ treatments across skin, hair, nails and laser care — each backed by an accurate diagnosis and a clear plan."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Treatments", href: "/treatments" }]}
      />
      <section className="py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <TreatmentsGrid />
        </div>
      </section>
      <CTASection />
    </>
  );
}
