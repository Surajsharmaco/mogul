import { Link } from "wouter";
import { ShieldCheck, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          <div>
            <h3 className="font-serif font-bold text-xl text-primary mb-6">MOGUL PRESSURE LLC</h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Strategic consulting solutions for real estate growth and business success across the United States.
            </p>
            <div className="space-y-3">
              <div className="flex items-start text-gray-300">
                <MapPin className="mr-3 h-5 w-5 text-primary shrink-0 mt-0.5" />
                <span>1124 S MacArthur Blvd #1<br />Springfield, IL 62704, USA</span>
              </div>
              <div className="flex items-center text-gray-300">
                <Phone className="mr-3 h-5 w-5 text-primary shrink-0" />
                <span>737-292-2260</span>
              </div>
              <div className="flex items-center text-gray-300">
                <Mail className="mr-3 h-5 w-5 text-primary shrink-0" />
                <span>info@mogulpressure.com</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link href="/" className="text-gray-300 hover:text-primary transition-colors" data-testid="link-footer-home">Home</Link></li>
              <li><Link href="/about" className="text-gray-300 hover:text-primary transition-colors" data-testid="link-footer-about">About Us</Link></li>
              <li><Link href="/services" className="text-gray-300 hover:text-primary transition-colors" data-testid="link-footer-services">Services</Link></li>
              <li><Link href="/contact" className="text-gray-300 hover:text-primary transition-colors" data-testid="link-footer-contact">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Legal</h4>
            <ul className="space-y-3">
              <li><Link href="/privacy-policy" className="text-gray-300 hover:text-primary transition-colors" data-testid="link-footer-privacy">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-gray-300 hover:text-primary transition-colors" data-testid="link-footer-terms">Terms & Conditions</Link></li>
              <li><Link href="/refund-policy" className="text-gray-300 hover:text-primary transition-colors" data-testid="link-footer-refund">Refund Policy</Link></li>
              <li><Link href="/disclaimer" className="text-gray-300 hover:text-primary transition-colors" data-testid="link-footer-disclaimer">Disclaimer</Link></li>
              <li><Link href="/cookie-policy" className="text-gray-300 hover:text-primary transition-colors" data-testid="link-footer-cookie">Cookie Policy</Link></li>
              <li><Link href="/accessibility" className="text-gray-300 hover:text-primary transition-colors" data-testid="link-footer-accessibility">Accessibility Statement</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Trust & Security</h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col items-center justify-center p-3 bg-white/5 rounded-lg border border-white/10 text-center">
                <ShieldCheck className="h-6 w-6 text-primary mb-2" />
                <span className="text-xs text-gray-300 font-medium">SSL Secured</span>
              </div>
              <div className="flex flex-col items-center justify-center p-3 bg-white/5 rounded-lg border border-white/10 text-center">
                <ShieldCheck className="h-6 w-6 text-primary mb-2" />
                <span className="text-xs text-gray-300 font-medium">US-Based Company</span>
              </div>
              <div className="flex flex-col items-center justify-center p-3 bg-white/5 rounded-lg border border-white/10 text-center">
                <ShieldCheck className="h-6 w-6 text-primary mb-2" />
                <span className="text-xs text-gray-300 font-medium">Transparent Policies</span>
              </div>
              <div className="flex flex-col items-center justify-center p-3 bg-white/5 rounded-lg border border-white/10 text-center">
                <ShieldCheck className="h-6 w-6 text-primary mb-2" />
                <span className="text-xs text-gray-300 font-medium">Consulting Experts</span>
              </div>
            </div>
          </div>
          
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-gray-400">
          <p>&copy; {currentYear} MOGUL PRESSURE LLC. All rights reserved.</p>
          <div className="mt-4 md:mt-0 flex space-x-4">
            <Link href="/privacy-policy" className="hover:text-primary transition-colors" data-testid="link-footer-bottom-privacy">Privacy Policy</Link>
            <span>|</span>
            <Link href="/terms" className="hover:text-primary transition-colors" data-testid="link-footer-bottom-terms">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
