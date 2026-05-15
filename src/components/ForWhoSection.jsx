const audiences = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#8F3BFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    title: "Career Changers",
    description: "Transition from any field into high-impact AI engineering. Learn the skills that get you hired, not just theory.",
    features: ["Zero-to-hero curriculum", "Portfolio projects", "Job placement support"],
    metric: "85% placement rate within 6 months",
    accent: "#8F3BFF",
    bgAccent: "#f5f0ff",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0891b2" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20V10" />
        <path d="M18 20V4" />
        <path d="M6 20v-4" />
      </svg>
    ),
    title: "Professionals",
    description: "Bridge the gap between senior IC and AI leadership. Master the tools and strategies that define the next era of engineering.",
    features: ["AI architecture patterns", "Team enablement", "Strategic AI adoption"],
    metric: "3x avg. salary increase for graduates",
    accent: "#0891b2",
    bgAccent: "#ecfeff",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#ea580c" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c0 1.66 1.79 3 4 3s4-1.34 4-3v-5" />
      </svg>
    ),
    title: "Students",
    description: "Skip the learning curve. Build real AI tools from day one and stand out in the most competitive job market in history.",
    features: ["Production-ready projects", "Internship pipeline", "Interview prep"],
    metric: "200+ FAANG offers in 2025",
    accent: "#ea580c",
    bgAccent: "#fff7ed",
  },
];

export default function ForWhoSection() {
  return (
    <section id="for-who" className="py-20 md:py-28 bg-slate-50/50">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-[13px] font-semibold tracking-wide uppercase" style={{ color: '#8F3BFF' }}>
            Built For You
          </span>
          <h2 className="text-3xl md:text-[44px] font-bold tracking-tight text-slate-900 mt-3 mb-4">
            Who We Serve
          </h2>
          <p className="text-lg text-slate-500 max-w-xl mx-auto">
            Three paths. One destination: mastery of AI-enhanced software engineering.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {audiences.map((a) => (
            <div
              key={a.title}
              className="group bg-white rounded-2xl border border-slate-200 p-8 hover:shadow-xl hover:shadow-slate-200/50 hover:border-slate-300 transition-all duration-300"
            >
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-105 transition-transform"
                style={{ background: a.bgAccent }}
              >
                {a.icon}
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-2">{a.title}</h3>
              <p className="text-[15px] text-slate-500 leading-relaxed mb-6">{a.description}</p>

              <ul className="space-y-2.5 mb-6">
                {a.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-[14px] text-slate-600">
                    <svg className="w-4 h-4 flex-shrink-0" style={{ color: a.accent }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>

              <div
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[13px] font-semibold"
                style={{ background: a.bgAccent, color: a.accent }}
              >
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                {a.metric}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
