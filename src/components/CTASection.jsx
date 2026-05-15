export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-400 py-14">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <a href="#" className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#8F3BFF] flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-white">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M2 17l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span className="font-bold text-white text-[17px]">AI Forge</span>
            </a>
            <p className="text-[14px] leading-relaxed">
              Building the next generation of AI-enhanced software engineers.
            </p>
          </div>

          {/* Programs */}
          <div>
            <h4 className="text-white font-semibold text-[14px] mb-4">Programs</h4>
            <ul className="space-y-2.5">
              {['Foundations', 'Building Products', 'Leadership Track', 'Enterprise', 'Free Prep'].map((item) => (
                <li key={item}>
                  <a href="#courses" className="text-[14px] hover:text-white transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold text-[14px] mb-4">Company</h4>
            <ul className="space-y-2.5">
              {['About', 'Blog', 'Careers', 'Privacy', 'Terms'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-[14px] hover:text-white transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Community */}
          <div>
            <h4 className="text-white font-semibold text-[14px] mb-4">Community</h4>
            <ul className="space-y-2.5">
              {['Discord', 'Twitter', 'LinkedIn', 'YouTube'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-[14px] hover:text-white transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[13px]">© {year} AI Forge. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a href="#" className="text-[13px] hover:text-white transition-colors">Privacy</a>
            <a href="#" className="text-[13px] hover:text-white transition-colors">Terms</a>
            <a href="#" className="text-[13px] hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
