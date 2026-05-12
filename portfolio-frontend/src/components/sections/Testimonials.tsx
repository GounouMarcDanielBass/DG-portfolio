import { TestimonialCarousel } from '@/components/shared/TestimonialCarousel'

export function Testimonials() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">
            <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
              Customer Feedback
            </span>
          </h2>
        </div>
        <TestimonialCarousel />
      </div>
    </section>
  )
}