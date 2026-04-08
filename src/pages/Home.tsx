import { Hero, Features } from "../components/Hero";
import { motion } from "motion/react";

interface HomeProps {
  onContactClick: () => void;
}

export default function Home({ onContactClick }: HomeProps) {
  return (
    <main>
      <Hero onContactClick={onContactClick} />
      <Features />
      
      {/* About Section */}
      <section id="about" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Trusted Financial Partner</h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Crawfort is a premier licensed moneylender in Singapore, dedicated to providing ethical and accessible credit solutions. We understand that financial needs can arise unexpectedly, and we are here to support you with integrity.
              </p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Our mobile application simplifies the borrowing process, allowing you to apply for loans, submit documents securely via Singpass, and manage your repayments all in one place.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <div className="text-3xl font-bold text-primary mb-1">Licensed</div>
                  <div className="text-sm text-slate-500 uppercase tracking-wider font-semibold">By MinLaw SG</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary mb-1">Secure</div>
                  <div className="text-sm text-slate-500 uppercase tracking-wider font-semibold">Singpass Integrated</div>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square bg-slate-100 rounded-[40px] overflow-hidden relative">
                <img 
                  src="https://picsum.photos/seed/crawfort/800/800" 
                  alt="Crawfort Office" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
              </div>
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary rounded-3xl -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">Ready to transform your business?</h2>
          <p className="text-primary-foreground/80 text-lg mb-10 max-w-2xl mx-auto">
            Join thousands of companies that trust Crawfort to power their digital infrastructure.
          </p>
          <button 
            onClick={onContactClick}
            className="px-10 py-4 bg-white text-primary font-bold rounded-full hover:bg-slate-50 transition-all shadow-xl shadow-black/10 cursor-pointer"
          >
            Contact Our Team
          </button>
        </div>
      </section>
    </main>
  );
}
