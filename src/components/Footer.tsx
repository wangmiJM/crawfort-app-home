import { Link } from "react-router-dom";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center space-y-8">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-white p-1 rounded-md">
              <Logo className="h-8 w-auto" />
            </div>
          </Link>

          <div className="max-w-3xl space-y-6">
            <p className="text-sm leading-relaxed">
              CF Money Pte. Ltd., a subsidiary of CAPITAL C CORPORATION PTE. LTD., operates this App and website. For any concerns regarding personal data, Terms & Conditions, or Privacy Policy, please contact our Data Protection Officer at <a href="mailto:dpo@capc.com.sg" className="text-white hover:underline">dpo@capc.com.sg</a>.
            </p>

            <div className="flex items-center justify-center gap-4 text-sm font-medium text-white">
              <Link to="/terms" className="hover:text-primary transition-colors">Terms & Conditions</Link>
              <span className="text-slate-700">|</span>
              <Link to="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
            </div>

            <div className="space-y-2 pt-4 border-t border-slate-800">
              <p className="text-sm">Copyright © 2026 CAPITAL C CORPORATION PTE. LTD. All rights reserved</p>
              <p className="text-xs font-medium tracking-wider uppercase text-slate-500">Powered by CF Money / Crawfort</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
