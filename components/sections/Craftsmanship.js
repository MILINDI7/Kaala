import { motion } from 'framer-motion';

export default function Craftsmanship() {
  const images = [
    "/images/Contemporary-Wear.png",
    "/images/Cultural-Collections.png",
    "/images/Custom-Creations.png",
    "/images/over-all.png"
  ];

  return (
    <section className="section-padding bg-luxury-pearl">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-serif text-4xl md:text-5xl font-semibold text-luxury-charcoal mb-6">
              Rwandan
              <span className="block text-luxury-gold">Craftsmanship</span>
            </h2>
            <p className="text-lg text-luxury-stone mb-8 leading-relaxed">
              Born in the land of a thousand hills, our artisans transform heritage 
              into wearable art. Each piece carries the spirit of inkomoko - 
              origin, authenticity, and cultural depth.
            </p>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-2 h-2 bg-luxury-gold rounded-full"></div>
                <span className="text-luxury-charcoal">Inspired by Igiseke geometry</span>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-2 h-2 bg-luxury-gold rounded-full"></div>
                <span className="text-luxury-charcoal">Locally crafted with intention</span>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-2 h-2 bg-luxury-gold rounded-full"></div>
                <span className="text-luxury-charcoal">Stories stitched into every piece</span>
              </div>
            </div>
          </motion.div>

          {/* Image Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-4"
          >
            {images.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="overflow-hidden rounded-lg"
              >
                <img 
                  src={image} 
                  alt={`Craftsmanship ${index + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}