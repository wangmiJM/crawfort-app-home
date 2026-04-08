import { motion, AnimatePresence } from "motion/react";
import { X, MapPin, Phone, Mail, Clock, MessageSquare } from "lucide-react";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
          >
            <div className="p-8">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-slate-900">Contact Us</h2>
                <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-8">
                {/* Location */}
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center shrink-0">
                    <MapPin className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 mb-1">Where You Can Find Us</h3>
                    <p className="text-slate-600">1 North Bridge Road</p>
                    <p className="text-slate-600">#01-35, Singapore 179094</p>
                  </div>
                </div>

                {/* Enquiries */}
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center shrink-0">
                    <Phone className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 mb-1">For loan enquiries, please contact:</h3>
                    <p className="text-primary font-semibold text-lg">+65 6777 8080</p>
                    <div className="flex items-center gap-2 text-slate-600 mt-1">
                      <Mail size={16} />
                      <span>hellosg@crawfort.com</span>
                    </div>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center shrink-0">
                    <Clock className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 mb-1">Operating Hours</h3>
                    <p className="text-slate-600">Mon-Sat: 10:30AM - 7:30PM</p>
                    <p className="text-slate-600">Sunday, Public Holidays: Closed</p>
                  </div>
                </div>

                {/* Feedback */}
                <div className="pt-6 border-t border-slate-100">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center shrink-0">
                      <MessageSquare className="text-primary" size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 mb-2">Let Us Know How We Did</h3>
                      <p className="text-slate-600 text-sm mb-4 leading-relaxed">
                        We’re always looking for ways to improve your Crawfort experience and would love to hear from you.
                      </p>
                      <p className="text-slate-600 text-sm mb-2">To share your feedback, please contact:</p>
                      <p className="text-primary font-semibold">feedback@crawfort.com</p>
                    </div>
                  </div>
                </div>

                <p className="text-center text-slate-400 text-xs pt-4">
                  We’ll get back to you as soon as we can!
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
