import Head from 'next/head';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <>
      <Head>
        <title>About KAALA - Rwandan Fashion Brand</title>
        <meta name="description" content="KAALA blends cultural depth with modern design. Born in Rwanda, crafted locally, worn globally. Where heritage meets contemporary fashion." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      {/* Hero Section */}
      <section className="section-padding bg-luxury-cream">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-6xl font-bold text-luxury-charcoal mb-6"
          >
            Our Origin
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-luxury-stone leading-relaxed"
          >
            In the heart of Rwanda—where hills roll endlessly and culture speaks 
            through pattern, rhythm, and resilience—KAALA was born.
          </motion.p>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding bg-white">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <h2 className="font-serif text-4xl font-semibold text-luxury-charcoal mb-6">
              The Movement
            </h2>
            <p className="text-luxury-stone mb-6 leading-relaxed">
              KAALA began not as a fashion label, but as a movement. A movement to 
              transform tradition into modern expression. A movement to show the world 
              that African luxury is not an imitation—it is an identity.
            </p>
            <p className="text-luxury-stone leading-relaxed">
              Founded with a simple but powerful belief: Rwandan heritage deserves a 
              global stage. Every KAALA piece celebrates the country's resilience, 
              craftsmanship, and evolving sense of style.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="rounded-lg overflow-hidden"
          >
            <img 
              src="/images/over-all.png" 
              alt="KAALA Brand Story"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="section-padding bg-luxury-pearl">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="font-serif text-4xl font-semibold text-luxury-charcoal mb-8"
          >
            Our Philosophy
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-luxury-stone leading-relaxed mb-12"
          >
            "Wear your culture. Live your modernity." <br/><br/>
            KAALA stands at the intersection of heritage and futurism. We envision 
            a future where Rwandan fashion becomes a global force—where African 
            originality commands respect, admiration, and influence.
          </motion.p>
        </div>
      </section>
    </>
  );
}