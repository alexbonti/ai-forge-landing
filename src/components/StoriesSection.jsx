const testimonials = [
  {
    name: "Sarah Chen",
    role: "Product Manager → AI Engineer",
    company: "Stripe",
    quote: "I was a PM for 4 years. AI Forge gave me the engineering confidence to switch tracks. I shipped my first LLM-powered feature in 3 weeks and got promoted to AI Lead within 6 months.",
    avatar: "SC",
    hue: 260,
  },
  {
    name: "Marcus Johnson",
    role: "Senior Dev → Staff AI Engineer",
    company: "Netflix",
    quote: "The mentorship alone is worth 10x the price. My mentor had built search at Google and showed me patterns I would have taken years to discover.",
    avatar: "MJ",
    hue: 200,
  },
  {
    name: "Aisha Patel",
    role: "CS Graduate → ML Engineer",
    company: "OpenAI",
    quote: "I graduated with a CS degree but felt lost on real AI projects. Career Changers track took me from zero to shipping production agents. I had 3 offers before finishing the course.",
    avatar: "AP",
    hue: 180,
  },
];

export default function StoriesSection() {
  return (
    <section id="stories" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-[13px] font-semibold tracking-wide uppercase" style={{ color: '#8F3BFF' }}>
            Student Stories
          </span>
          <h2 className="text-3xl md:text-[44px] font-bold tracking-tight text-slate-900 mt-3 mb-4">
            Real Results
          </h2>
          <p className="text-lg text-slate-500 max-w-xl mx-auto">
            Our community lands roles at the best companies because they build like the best engineers.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-white rounded-2xl border border-slate-200 p-8 flex flex-col hover:shadow-lg hover:border-slate-300 transition-all duration-300"
            >
              <div className="mb-6 flex">
                {[1, 2, 3, 4, 5].map((s) => (
                  <svg key={s} className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 15L3.5 18.5l1.24-7.18L.3 6.95l7.21-1.05L10 0l2.49 5.9 7.21 1.05-5.44 4.37 1.24 7.18z" />
                  </svg>
                ))}
              </div>

              <blockquote className="text-[15px] text-slate-600 leading-relaxed italic mb-6 flex-grow">
                "{t.quote}"
              </blockquote>

              <div className="flex items-center gap-3 pt-6 border-t border-slate-100">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-[14px] font-bold"
                  style={{
                    background: `hsl(${t.hue}, 45%, 92%)`,
                    color: `hsl(${t.hue}, 60%, 35%)`,
                  }}
                >
                  {t.avatar}
                </div>
                <div>
                  <div className="text-[15px] font-bold text-slate-900">{t.name}</div>
                  <div className="text-[13px] text-slate-500">{t.role}</div>
                </div>
              </div>

              <div className="mt-3 ml-[52px]">
                <span className="text-[12px] font-medium text-slate-400 uppercase tracking-wide">Now at {t.company}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
