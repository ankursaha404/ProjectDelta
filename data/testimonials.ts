export interface Testimonial {
  id: string;
  quote: string;
  authorName: string;
  authorRole: string;
  authorCompany: string;
  projectId?: string;
}

/**
 * Intentionally empty.
 *
 * Per project policy, no fake or placeholder testimonials are permitted.
 * Populate this array only with real, verified client testimonials
 * (obtained with permission) as they become available. Consumers of this
 * data (e.g. a Testimonials section) should handle the empty-array case
 * gracefully and render nothing rather than a placeholder.
 */
export const testimonials: Testimonial[] = [];
