import { Hero } from "@/components/Hero";
import { PathSplit } from "@/components/PathSplit";
import { Services } from "@/components/Services";
import { FeaturedService } from "@/components/FeaturedService";
import { ShopPreview } from "@/components/ShopPreview";
import { ProjectsPreview } from "@/components/ProjectsPreview";
import { TrainingPreview } from "@/components/TrainingPreview";
import { WhyJoJoe } from "@/components/WhyJoJoe";
import { Process } from "@/components/Process";
import { About } from "@/components/About";
import { Testimonials } from "@/components/Testimonials";
import { Location } from "@/components/Location";
import { Contact } from "@/components/Contact";
import { buildServiceOptions } from "@/lib/serviceOptions";
import {
  getCourses,
  getProducts,
  getProjects,
  getServices,
  getTestimonials,
} from "@/lib/supabase/queries";

/** Content is re-fetched at most once a minute; dashboard edits also revalidate. */
export const revalidate = 60;

export default async function HomePage() {
  const [services, featuredProducts, projects, courses, testimonials] =
    await Promise.all([
      getServices(),
      getProducts({ featuredOnly: true, limit: 3 }),
      getProjects(3),
      getCourses(true),
      getTestimonials(),
    ]);

  return (
    <>
      <Hero />
      <PathSplit />
      <Services services={services} limit={6} showViewAll />
      <FeaturedService />
      <ShopPreview products={featuredProducts} />
      <ProjectsPreview projects={projects} />
      <TrainingPreview courses={courses} />
      <WhyJoJoe />
      <Process />
      <About />
      <Testimonials testimonials={testimonials} />
      <Location />
      <Contact serviceOptions={buildServiceOptions(services, courses)} />
    </>
  );
}
