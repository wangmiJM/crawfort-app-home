import { motion } from "motion/react";
import { ArrowRight, Shield, Zap, Globe, BarChart3 } from "lucide-react";

interface HeroProps {
  onContactClick: () => void;
}

export function Hero({ onContactClick }: HeroProps) {
  const scrollToFeatures = () => {
    const element = document.getElementById('features');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wide text-primary uppercase bg-primary/10 rounded-full">
              Innovative Solutions for Tomorrow
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight mb-8 text-balance">
              Licensed Personal <span className="text-primary">Loans</span> in Singapore
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed max-w-2xl mx-auto text-balance">
              Crawfort offers fast, secure, and transparent personal loan solutions. As a licensed moneylender in Singapore, we provide flexible credit to meet your urgent financial needs.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button 
                onClick={onContactClick}
                className="w-full sm:w-auto px-8 py-4 bg-primary text-white font-bold rounded-full hover:shadow-lg hover:shadow-primary/30 transition-all flex items-center justify-center gap-2 group cursor-pointer"
              >
                Get Started <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={scrollToFeatures}
                className="w-full sm:w-auto px-8 py-4 bg-white text-slate-900 font-bold rounded-full border border-slate-200 hover:bg-slate-50 transition-all cursor-pointer"
              >
                Learn More
              </button>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Background Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-3xl opacity-50" />
        <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-primary/10 rounded-full blur-3xl opacity-30" />
      </div>
    </section>
  );
}

export function Features() {
  const features = [
    {
      icon: <Shield className="text-primary" size={24} />,
      title: "Licensed & Regulated",
      description: "We are a fully licensed moneylender regulated by the Ministry of Law in Singapore, ensuring fair and ethical lending practices."
    },
    {
      icon: <Zap className="text-primary" size={24} />,
      title: "Fast Approval",
      description: "Get your loan application processed quickly with our streamlined digital verification system."
    },
    {
      icon: <BarChart3 className="text-primary" size={24} />,
      title: "Transparent Rates",
      description: "No hidden fees. We provide clear information on interest rates and repayment terms upfront."
    },
    {
      icon: <Globe className="text-primary" size={24} />,
      title: "Flexible Tenure",
      description: "Choose a repayment plan that fits your financial situation with our customizable loan tenures."
    }
  ];

  return (
    <section id="features" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Why Choose Crawfort?</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            We combine industry expertise with innovative technology to deliver exceptional value to our clients.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 bg-white rounded-3xl border border-slate-100 hover:border-primary/20 hover:shadow-xl hover:shadow-slate-200/50 transition-all group"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
