export default function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 md:pt-44 md:pb-28 overflow-hidden">
      {/* Subtle grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(143,59,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(143,59,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px]"></div>

      {/* Gradient blobs */}
      <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-purple-200/40 rounded-full blur-[120px] -z-10"></div>
      <div className="absolute -top-10 right-1/4 w-[400px] h-[400px] bg-cyan-200/30 rounded-full blur-[100px] -z-10"></div>

      <div className="max-w-6xl mx-auto px-5 md:px-8 text-center relative">
        {/* Pill badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-purple-50 border border-purple-100 rounded-full mb-8">
          <span className="flex h-2 w-2 rounded-full bg-[#8F3BFF] animate-pulse"></span>
          <span className="text-[13px] font-medium text-primary-700">New cohort starts Jan 15</span>
        </div>

        {/* Main headline */}
        <h1 className="text-[40px] md:text-[64px] lg:text-[72px] font-bold tracking-tight leading-[1.1] text-slate-900 max-w-4xl mx-auto mb-6">
          Become an{' '}
          <span className="relative">
            <span className="relative z-10" style={{ color: '#8F3BFF' }}>AI-Enhanced</span>
            <svg className="absolute -bottom-2 left-0 w-full" height="14" viewBox="0 0 400 14" fill="none">
              <path d="M2 10C50 4 150 2 200 4C250 6 350 8 398 4" stroke="#c3a4ff" strokeWidth="4" strokeLinecap="round"/>
            </svg>
          </span>{' '}
          Software Engineer
        </h1>

        <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed">
          Practical courses for career changers, professionals seeking leadership, and students who want to own the future.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-16">
          <a
            href="#cta"
            className="w-full sm:w-auto px-8 py-4 bg-[#8F3BFF] text-white text-[15px] font-semibold rounded-2xl hover:bg-[#7a2ce6] active:scale-[0.98] transition-all shadow-xl shadow-purple-500/20"
          >
            Start Learning Free
          </a>
          <a
            href="#courses"
            className="w-full sm:w-auto px-8 py-4 bg-white text-slate-700 text-[15px] font-semibold rounded-2xl border border-slate-200 hover:border-slate-300 hover:bg-slate-50 active:scale-[0.98] transition-all"
          >
            Browse Courses
          </a>
        </div>

        {/* Social proof */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-[14px] text-slate-500">
          <div className="flex -space-x-2">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="w-8 h-8 rounded-full border-2 border-white bg-[#f0ebf7] flex items-center justify-center text-[11px] font-bold text-slate-600"
                style={{
                  background: `hsl(${260 + i * 15}, 40%, ${85 - i * 5}%)`,
                  color: `hsl(${260 + i * 15}, 50%, 30%)`,
                }}
              >
                {['J', 'M', 'A', 'S', 'T'][i - 1]}
              </div>
            ))}
          </div>
          <span><strong className="text-slate-900">2,400+</strong> engineers trained</span>
          <span className="hidden sm:inline text-slate-300">|</span>
          <div className="flex items-center gap-1.5">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((s) => (
                <svg key={s} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 15L3.5 18.5l1.24-7.18L.3 6.95l7.21-1.05L10 0l2.49 5.9 7.21 1.05-5.44 4.37 1.24 7.18z" />
                </svg>
              ))}
            </div>
            <span><strong className="text-slate-900">4.9/5</strong> from students</span>
          </div>
        </div>
      </div>
    </section>
  );
}
