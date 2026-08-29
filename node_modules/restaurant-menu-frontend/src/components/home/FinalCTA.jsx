import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Phone } from 'lucide-react';
import { ROUTES } from '../../constants/routes';

const FinalCTA = () => {
  return (
    <section className="py-20 bg-[#FAFAF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-[#14532D] rounded-3xl p-8 sm:p-14 text-white text-center max-w-5xl mx-auto border border-[#166534] shadow-md space-y-6">
          
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#0B3B24] border border-[#166534] text-[#DCFCE7] text-xs font-bold uppercase tracking-wider">
            Start Your Transformation Today
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-white tracking-tight max-w-2xl mx-auto">
            Ready to Simplify Your Restaurant Operations?
          </h2>

          <p className="text-sm sm:text-base text-[#DCFCE7] max-w-xl mx-auto leading-relaxed">
            Bring your menu, tables, orders, kitchen, inventory, and staff together with one powerful management platform.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              to={ROUTES.REGISTER}
              className="w-full sm:w-auto px-8 py-3.5 bg-white hover:bg-[#FAFAF7] text-[#14532D] font-bold rounded-xl shadow-sm transition flex items-center justify-center gap-2 text-sm"
            >
              <span>Get Started Now</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to={ROUTES.LOGIN}
              className="w-full sm:w-auto px-7 py-3.5 bg-[#0B3B24] hover:bg-[#166534] text-white border border-[#166534] font-semibold rounded-xl transition flex items-center justify-center gap-2 text-sm"
            >
              <ShieldCheck className="w-4 h-4 text-[#B08D57]" />
              <span>Sign In to Admin Portal</span>
            </Link>
          </div>

          <p className="text-xs text-[#DCFCE7]/70 pt-2">
            No credit card required • Instant setup in under 5 minutes
          </p>

        </div>

      </div>
    </section>
  );
};

export default FinalCTA;
