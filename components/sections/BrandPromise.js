import { motion } from 'framer-motion';

export default function BrandPromise() {
  const promises = [
    {
      title: "Cultural Identity",
      description: "Every piece celebrates Rwandan heritage through modern expression and authentic storytelling."
    },
    {
      title: "Local Craftsmanship",
      description: "Crafted by Rwandan artisans whose hands carry generations of skill and cultural memory."
    },
    {
      title: "Global Vision",
      description: "Rwanda to the world - contemporary African fashion that commands respect and influence."
    }
  ];

  return (
    <section className="section-padding bg-luxury-cream" id="story">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <h2 className="font-serif text-4xl md:text-5xl font-semibold text-luxury-charcoal mb-6">
              Our Movement
            </h2>
            <p className="text-xl text-luxury-stone mb-8">
              Wear your culture. Live your modernity.
            </p>
            <div className="grid md:grid-cols-1 gap-6">
              {promises.map((promise, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="text-left"
                >
                  <h3 className="font-serif text-xl font-semibold text-luxury-charcoal mb-2">
                    {promise.title}
                  </h3>
                  <p className="text-luxury-stone leading-relaxed">
                    {promise.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="rounded-lg overflow-hidden"
          >
            <img 
              src="/images/over-all.png" 
              alt="KAALA Movement"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}