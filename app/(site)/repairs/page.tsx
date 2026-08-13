import type { Metadata } from "next";
import { Services } from "@/components/Services";
import { FeaturedService } from "@/components/FeaturedService";
import { Process } from "@/components/Process";
import { WhyJoJoe } from "@/components/WhyJoJoe";
import { Contact } from "@/components/Contact";
import { PageHeader } from "@/components/ui/PageHeader";
import { buildServiceOptions } from "@/lib/serviceOptions";
import { getCourses, getServices } from "@/lib/supabase/queries";
import { site } from "@/data/site";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Computer Repairs & IT Support",
  description:
    "Laptop and desktop repairs, software and OS installation, maintenance, hardware upgrades, networking, and business IT support in Port Harcourt.",
  alternates: { canonical: "/repairs" },
};

export default async function RepairsPage() {
  const [services, courses] = await Promise.all([getServices(), getCourses()]);

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Repairs" }]}
        eyebrow="Repairs & support"
        title="Fixed properly, explained plainly."
        subtitle={`Every job starts with a diagnosis, not a guess. Bring the device to ${site.address.street}, or tell us what's happening and we'll take it from there.`}
      />

      <Services services={services} />
      <FeaturedService />
      <Process />
      <WhyJoJoe />
      <Contact serviceOptions={buildServiceOptions(services, courses)} />
    </>
  );
}
