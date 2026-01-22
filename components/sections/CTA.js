import { motion } from 'framer-motion';
import Button from '../ui/Button';

export default function CTA() {
  return (
    <section className="section-padding bg-luxury-gold text-luxury-charcoal">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-serif text-4xl md:text-5xl font-semibold mb-6">
            Join the Movement
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto leading-relaxed">
            Discover fashion that moves with you, speaks for you, and empowers 
            you to show your truest self. Rwanda to the world.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              className="bg-luxury-charcoal text-luxury-cream hover:bg-luxury-midnight"
              onClick={() => document.getElementById('collections')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Explore Collections
            </Button>
            <Button 
              variant="outline" 
              className="border-luxury-charcoal text-luxury-charcoal hover:bg-luxury-charcoal hover:text-luxury-cream"
              onClick={() => window.location.href = '/contact'}
            >
              Connect With Us
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}