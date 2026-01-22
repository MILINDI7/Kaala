import Head from 'next/head';
import { useState } from 'react';
import { motion } from 'framer-motion';
import Button from '../components/ui/Button';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <>
      <Head>
        <title>Connect With KAALA - Rwandan Fashion</title>
        <meta name="description" content="Join the movement. Connect with KAALA for collections, collaborations, and cultural fashion experiences." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      {/* Hero */}
      <section className="section-padding bg-luxury-cream">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-6xl font-bold text-luxury-charcoal mb-6"
          >
            Connect With Us
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-luxury-stone"
          >
            Ready to join the movement? Let's shape the future of African fashion together.
          </motion.p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="section-padding bg-white">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <h2 className="font-serif text-3xl font-semibold text-luxury-charcoal mb-8">
              Join Our Community
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-luxury-charcoal font-medium mb-2">Name *</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-luxury-stone/30 rounded-lg focus:outline-none focus:border-luxury-gold"
                />
              </div>
              <div>
                <label className="block text-luxury-charcoal font-medium mb-2">Email *</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-luxury-stone/30 rounded-lg focus:outline-none focus:border-luxury-gold"
                />
              </div>
              <div>
                <label className="block text-luxury-charcoal font-medium mb-2">Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-luxury-stone/30 rounded-lg focus:outline-none focus:border-luxury-gold"
                />
              </div>
              <div>
                <label className="block text-luxury-charcoal font-medium mb-2">Service Interest</label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-luxury-stone/30 rounded-lg focus:outline-none focus:border-luxury-gold"
                >
                  <option value="">Select your interest</option>
                  <option value="collections">View Collections</option>
                  <option value="collaboration">Collaboration</option>
                  <option value="wholesale">Wholesale Inquiry</option>
                  <option value="press">Press & Media</option>
                </select>
              </div>
              <div>
                <label className="block text-luxury-charcoal font-medium mb-2">Message</label>
                <textarea
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-luxury-stone/30 rounded-lg focus:outline-none focus:border-luxury-gold"
                ></textarea>
              </div>
              <Button type="submit" className="w-full">Send Message</Button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div>
              <h3 className="font-serif text-2xl font-semibold text-luxury-charcoal mb-4">
                Visit Our Studio
              </h3>
              <div className="space-y-3 text-luxury-stone">
                <p>KG 668 St, Kigali</p>
                <p>Rwanda</p>
                <p>+33 6 11 67 30 51</p>
                <p>+250 795 819 181</p>
                <p>hello@kaala.rw</p>
              </div>
            </div>

            <div>
              <h3 className="font-serif text-2xl font-semibold text-luxury-charcoal mb-4">
                Business Hours
              </h3>
              <div className="space-y-2 text-luxury-stone">
                <p>Monday - Friday: 10:00 AM - 7:00 PM</p>
                <p>Saturday: 10:00 AM - 6:00 PM</p>
                <p>Sunday: By appointment only</p>
              </div>
            </div>

            <div>
              <h3 className="font-serif text-2xl font-semibold text-luxury-charcoal mb-4">
                Quick Contact
              </h3>
              <a 
                href="https://wa.me/33611673051" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full mb-4 inline-block text-center bg-luxury-charcoal text-luxury-cream px-8 py-3 font-medium tracking-wide hover:bg-luxury-midnight transition-colors duration-300"
              >
                WhatsApp: +33 6 11 67 30 51
              </a>
              <Button variant="outline" className="w-full">
                Follow Our Journey
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}