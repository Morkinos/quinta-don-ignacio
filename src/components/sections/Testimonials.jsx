import { testimonials } from '../../data/testimonials'
import SectionTitle from '../ui/SectionTitle'
import TestimonialCard from '../ui/TestimonialCard'

function Testimonials() {
    return (
         <section id="testimonials" className="scroll-mt-20 py-20 px-4 md:px-8 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <SectionTitle
          subtitle="Opiniones de nuestros huéspedes"
          title="Lo que dicen nuestros huéspedes"
          description="Nuestros huéspedes han disfrutado de su estancia en la Quinta y han compartido sus experiencias. Aquí te mostramos algunas de sus opiniones."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <TestimonialCard
              key={testimonial.id}
              name={testimonial.name}
              comment={testimonial.comment}
              rating={testimonial.rating}
            />
          ))}
        </div>
      </div>
    </section>
    )
}
export default Testimonials