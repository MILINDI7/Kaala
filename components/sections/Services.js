import { motion } from 'framer-motion';
import Button from '../ui/Button';

export default function Services() {
  const services = [
    {
      title: "Contemporary Wear",
      description: "Modern silhouettes inspired by Rwandan geometry and traditional patterns, crafted for everyday elegance.",
      image: "/images/contemporary-wear.png"
    },
    {
      title: "Cultural Collections",
      description: "Heritage pieces that blend traditional Rwandan aesthetics with contemporary global fashion trends.",
      image: "/images/cultural-collections.png"
    },
    {
      title: "Custom Creations",
      description: "Personalized designs that honor your story while celebrating Rwandan craftsmanship and cultural identity.",
      image: "/images/custom-creations.png"
    }
  ];

  return (
    <section className="section-padding bg-white" id="collections">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-semibold text-luxury-charcoal mb-6">
            Our Collections
          </h2>
          <p className="text-xl text-luxury-stone max-w-2xl mx-auto">
            Rwanda in motion - culture crafted into contemporary fashion
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group cursor-pointer"
            >
              <div className="overflow-hidden rounded-lg mb-6">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-luxury-charcoal mb-4">
                {service.title}
              </h3>
              <p className="text-luxury-stone mb-6 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}