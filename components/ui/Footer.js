import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-luxury-midnight text-luxury-cream">
      <div className="max-w-7xl mx-auto section-padding">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="mb-4 h-12 relative w-32">
              <Image
                src="/images/kaala logo idea.png"
                alt="Kaala Tailors Logo"
                width={120}
                height={48}
                className="object-contain h-full w-auto"
              />
            </div>
            <p className="text-luxury-stone mb-6 max-w-md">
              Crafting bespoke garments with unparalleled attention to detail.
              Where tradition meets contemporary elegance.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-luxury-stone hover:text-luxury-gold transition-colors">Instagram</a>
              <a href="#" className="text-luxury-stone hover:text-luxury-gold transition-colors">Facebook</a>
              <a href="#" className="text-luxury-stone hover:text-luxury-gold transition-colors">WhatsApp</a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2">
              <Link href="/" className="block text-luxury-stone hover:text-luxury-gold transition-colors">Home</Link>
              <Link href="/about" className="block text-luxury-stone hover:text-luxury-gold transition-colors">About</Link>
              <Link href="/contact" className="block text-luxury-stone hover:text-luxury-gold transition-colors">Contact</Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <div className="space-y-2 text-luxury-stone">
              <p>KG 668 St, Kigali</p>
              <p>Rwanda</p>
              <p>+33 6 11 67 30 51</p>
              <p>+250 795 819 181</p>
              <p>hello@kaala.rw</p>
            </div>
          </div>
        </div>

        <div className="border-t border-luxury-stone/20 mt-12 pt-8 text-center text-luxury-stone">
          <p>&copy; 2026 KAALA. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}