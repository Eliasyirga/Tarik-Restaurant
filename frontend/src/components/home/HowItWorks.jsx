import React from 'react';

const HowItWorks = () => {
  const steps = [
    {
      step: '01',
      title: 'Set Up Your Restaurant',
      desc: 'Create your restaurant profile, customize currency (ETB), configure tax rates, and organize your categories and dishes.',
    },
    {
      step: '02',
      title: 'Run Daily Operations',
      desc: 'Take orders at the table or counter, route tickets to kitchen displays, manage table occupancy, and track raw stock.',
    },
    {
      step: '03',
      title: 'Grow With Clear Insights',
      desc: 'Review daily revenue summaries, understand high-margin dishes, control operating expenses, and delight returning guests.',
    },
  ];

  return (
    <section id="how-it-works" className="py-20 bg-[#FAFAF7] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-[#14532D] uppercase tracking-widest block mb-2">
            Simple 3-Step Journey
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-serif text-[#14532D] tracking-tight">
            How Tarik Shiro ERP Works
          </h2>
          <p className="text-[#5F6B63] text-sm sm:text-base mt-2">
            Get your restaurant operations up and running in minutes with our intuitive setup workflow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((s, idx) => (
            <div
              key={idx}
              className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm relative space-y-4 flex flex-col justify-between"
            >
              <div>
                <span className="text-3xl font-extrabold text-[#B08D57] font-serif block mb-2">{s.step}</span>
                <h3 className="text-xl font-bold text-[#14532D] font-serif">{s.title}</h3>
                <p className="text-xs text-[#5F6B63] mt-2 leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default HowItWorks;
