import { motion } from 'framer-motion';

export default function Testimonials() {
  const testimonials = [
    {
      name: "Amara Uwimana",
      role: "Creative Director",
      content: "KAALA perfectly captures my identity - rooted in Rwandan culture yet boldly contemporary. It's fashion with soul.",
      rating: 5
    },
    {
      name: "Jean-Baptiste Nzeyimana",
      role: "Artist",
      content: "Finally, a brand that shows the world our true creative spirit. KAALA is Rwanda in motion.",
      rating: 5
    },
    {
      name: "Sarah Mukamana",
      role: "Fashion Entrepreneur",
      content: "The quality and cultural authenticity is unmatched. KAALA makes me proud to wear my heritage.",
      rating: 5
    }
  ];

  return (
    <section className="section-padding bg-luxury-charcoal text-luxury-cream">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-semibold mb-6">
            Culture Shifters
          </h2>
          <p className="text-xl text-luxury-stone max-w-2xl mx-auto">
            Voices from our community of dreamers and creators
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-luxury-midnight p-8 rounded-lg"
            >
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-luxury-gold text-xl">★</span>
                ))}
              </div>
              <p className="text-luxury-stone mb-6 leading-relaxed italic">
                "{testimonial.content}"
              </p>
              <div>
                <h4 className="font-semibold text-luxury-cream">{testimonial.name}</h4>
                <p className="text-luxury-stone text-sm">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}