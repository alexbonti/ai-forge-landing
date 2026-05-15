const courses = [
  {
    title: "AI Engineering Foundations",
    level: "Beginner",
    duration: "8 weeks",
    description: "Master the fundamentals of building with LLMs. Prompt engineering, RAG, agents, and production deployment.",
    price: "$499",
    highlights: ["OpenAI & Anthropic APIs", "LangChain & LlamaIndex", "Deploy to production"],
    popular: true,
  },
  {
    title: "Building AI Products",
    level: "Intermediate",
    duration: "10 weeks",
    description: "Take an idea from concept to launch. Build real AI products that users love and pay for.",
    price: "$799",
    highlights: ["Full-stack AI apps", "Vector databases", "Stripe + auth integration"],
    popular: false,
  },
  {
    title: "AI Leadership Track",
    level: "Advanced",
    duration: "12 weeks",
    description: "Architect enterprise AI systems. Lead teams, define strategy, and ship at scale.",
    price: "$1,299",
    highlights: ["Multimodal systems", "AI team strategy", "Enterprise security"],
    popular: false,
  },
];

export default function CourseSection() {
  return (
    <section id="courses" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-[13px] font-semibold tracking-wide uppercase" style={{ color: '#8F3BFF' }}>
            Curriculum
          </span>
          <h2 className="text-3xl md:text-[44px] font-bold tracking-tight text-slate-900 mt-3 mb-4">
            Our Programs
          </h2>
          <p className="text-lg text-slate-500 max-w-xl mx-auto">
            Step-by-step, hands-on courses designed by engineers who have built AI systems at Google, OpenAI, and Stripe.
          </p>
        </div>

        {/* Course Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {courses.map((course) => (
            <div
              key={course.title}
              className={`relative bg-white rounded-2xl border p-8 flex flex-col transition-all duration-300 hover:shadow-xl hover:shadow-slate-200/50 ${
                course.popular ? 'border-[#8F3BFF]/30 shadow-lg shadow-purple-500/10' : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              {course.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-[#8F3BFF] text-white text-[12px] font-bold rounded-full tracking-wide uppercase">
                  Most Popular
                </div>
              )}

              <div className="flex items-center gap-3 mb-4">
                <span className={`text-[12px] font-semibold px-2.5 py-1 rounded-lg ${
                  course.level === 'Beginner'
                    ? 'bg-emerald-50 text-emerald-700'
                    : course.level === 'Intermediate'
                    ? 'bg-amber-50 text-amber-700'
                    : 'bg-rose-50 text-rose-700'
                }`}>
                  {course.level}
                </span>
                <span className="text-[13px] text-slate-400">{course.duration}</span>
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-2">{course.title}</h3>
              <p className="text-[15px] text-slate-500 leading-relaxed mb-5 flex-grow">{course.description}</p>

              <ul className="space-y-2 mb-8">
                {course.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2.5 text-[14px] text-slate-600">
                    <svg className="w-4 h-4 text-emerald-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    {h}
                  </li>
                ))}
              </ul>

              <div className="pt-5 border-t border-slate-100">
                <div className="flex items-baseline gap-1 mb-5">
                  <span className="text-3xl font-bold text-slate-900">{course.price}</span>
                  <span className="text-slate-400 text-sm">one-time</span>
                </div>
                <a
                  href="#cta"
                  className={`block text-center py-3 rounded-xl text-[14px] font-semibold transition-all active:scale-[0.98] ${
                    course.popular
                      ? 'bg-[#8F3BFF] text-white hover:bg-[#7a2ce6] shadow-lg shadow-purple-500/20'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  Enroll Now
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
