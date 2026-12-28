import { getPublicTestimonials } from "@/lib/public-content";
import { TestimonialsCarousel } from "@/components/home/TestimonialsCarousel";

export async function Testimonials() {
  const testimonials = await getPublicTestimonials();
  if (testimonials.length === 0) return null;
  return <TestimonialsCarousel testimonials={testimonials} />;
}
