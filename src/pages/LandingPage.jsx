import React from 'react';

const LandingPage = () => {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="max-w-5xl mx-auto pt-24 pb-16 px-8 text-center">
        <h1 className="font-headline text-5xl md:text-6xl font-extrabold text-primary mb-6 tracking-tight">
          Intelligent Legal Discovery.
        </h1>
        <p className="font-body text-lg text-outline max-w-2xl mx-auto mb-12">
          Curated insights and AI-driven research for the Moroccan legal landscape. Access codes, case law, and professional tools in one unified interface.
        </p>

        {/* AI Input Box */}
        <div className="max-w-3xl mx-auto relative group">
          <div className="absolute inset-0 bg-primary/5 blur-2xl rounded-full opacity-50 group-hover:opacity-100 transition-opacity"></div>
          <div className="relative bg-surface-container-lowest border-b-2 border-transparent focus-within:border-primary transition-all rounded-xl editorial-shadow p-2">
            <div className="flex items-center px-4 py-2">
              <span className="material-symbols-outlined text-primary/40 mr-3">gavel</span>
              <input
                className="w-full bg-transparent border-none focus:ring-0 text-on-surface placeholder:text-outline/60 py-4 font-body"
                placeholder="Ask about Family Code, Commercial Law, or recent precedents..."
                type="text"
              />
              <button className="bg-primary text-on-primary px-6 py-3 rounded-lg flex items-center gap-2 hover:opacity-90 transition-all font-semibold whitespace-nowrap">
                <span>Search</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
          </div>
          <p className="mt-4 text-xs text-outline/80 font-body italic">
            AI provides guidance, not legal advice. Always consult a certified professional.
          </p>
        </div>
      </section>

      {/* Bento Grid Content */}
      <section className="max-w-7xl mx-auto px-8 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Large Featured: Moroccan Codes */}
          <div className="md:col-span-8 bg-surface-container-low rounded-xl p-8 flex flex-col justify-between relative overflow-hidden group">
            <div className="relative z-10">
              <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center mb-6 editorial-shadow">
                <span className="material-symbols-outlined text-primary">menu_book</span>
              </div>
              <h2 className="font-headline text-3xl font-bold text-primary mb-3">Moroccan Codes & Laws</h2>
              <p className="text-outline max-w-md font-body leading-relaxed mb-8">
                Complete digital library of the Moudawana, Penal Code, and Civil Procedure. Updated with the latest legislative amendments.
              </p>
              <div className="flex flex-wrap gap-3">
                <span className="px-3 py-1 bg-secondary-container text-on-secondary-container text-xs font-semibold rounded-full">Family Code</span>
                <span className="px-3 py-1 bg-secondary-container text-on-secondary-container text-xs font-semibold rounded-full">Commercial</span>
                <span className="px-3 py-1 bg-secondary-container text-on-secondary-container text-xs font-semibold rounded-full">Real Estate</span>
              </div>
            </div>
            <div className="absolute right-0 bottom-0 w-1/3 h-full opacity-10 group-hover:opacity-20 transition-opacity">
              <img
                alt="Legal library"
                className="object-cover h-full w-full"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBWtWfhUcs0R-PN2wbifujLSKu2y3MvWy9ra8HmYcZAcBH9cb-zweXvDstB5jGpcq9zzEZN-byuNbwJWdkaKkO1XB4WgYEQCJEzgtcPaeJBB7XnRJoDyb9vyo0M5nBgKw-WjR6PoMpHecnwkrOaA-ynCCUiMa0nqxui-SYZ-u4Ab5Ch5RGZsXBu3T4Mt7cdgGLtE4n6DyLiDDgfrWxVrGGhYmWN0sUwsdwt1fSRWojs4THW_jLanss_BzrP6OAUF3svOu9ih6EI1Fg"
              />
            </div>
          </div>

          {/* Case Law Explorer */}
          <div className="md:col-span-4 bg-primary text-on-primary rounded-xl p-8 flex flex-col justify-between">
            <div>
              <span className="material-symbols-outlined text-on-primary/60 text-4xl mb-4">account_balance</span>
              <h3 className="font-headline text-2xl font-bold mb-3">Case Law Explorer</h3>
              <p className="text-on-primary/80 text-sm font-body leading-relaxed">
                Search through Court of Cassation rulings and regional tribunal decisions.
              </p>
            </div>
            <button className="mt-8 text-sm font-bold flex items-center gap-2 hover:gap-3 transition-all">
              EXPLORE PRECEDENTS <span className="material-symbols-outlined text-sm">arrow_right_alt</span>
            </button>
          </div>

          {/* Student Section */}
          <div className="md:col-span-4 bg-surface-container-lowest border border-outline-variant/10 rounded-xl p-6 editorial-shadow">
            <div className="w-10 h-10 bg-tertiary/5 text-tertiary rounded-lg flex items-center justify-center mb-4">
              <span className="material-symbols-outlined">school</span>
            </div>
            <h4 className="font-headline text-xl font-bold text-primary mb-2">Student Section</h4>
            <p className="text-outline text-sm font-body mb-6">
              Summary notes, exam prep, and simplified concepts for Law faculties in Casablanca, Rabat, and beyond.
            </p>
            <ul className="space-y-3">
              <li className="flex items-center text-xs font-semibold text-primary/80 gap-2">
                <span className="w-1 h-1 bg-primary rounded-full"></span> Methodology Guides
              </li>
              <li className="flex items-center text-xs font-semibold text-primary/80 gap-2">
                <span className="w-1 h-1 bg-primary rounded-full"></span> Mock Case Files
              </li>
            </ul>
          </div>

          {/* Citizen Actions */}
          <div className="md:col-span-4 bg-surface-container-lowest border border-outline-variant/10 rounded-xl p-6 editorial-shadow">
            <div className="w-10 h-10 bg-primary/5 text-primary rounded-lg flex items-center justify-center mb-4">
              <span className="material-symbols-outlined">groups</span>
            </div>
            <h4 className="font-headline text-xl font-bold text-primary mb-2">Citizen Actions</h4>
            <p className="text-outline text-sm font-body mb-6">
              Know your rights. Simple guides for administrative procedures, consumer protection, and labor rights.
            </p>
            <a className="text-primary text-xs font-bold uppercase tracking-widest hover:underline" href="#">Access Guides</a>
          </div>

          {/* Lawyer Tools */}
          <div className="md:col-span-4 bg-surface-container-lowest border border-outline-variant/10 rounded-xl p-6 editorial-shadow">
            <div className="w-10 h-10 bg-secondary/5 text-secondary rounded-lg flex items-center justify-center mb-4">
              <span className="material-symbols-outlined">work</span>
            </div>
            <h4 className="font-headline text-xl font-bold text-primary mb-2">Lawyer Tools</h4>
            <p className="text-outline text-sm font-body mb-6">
              Advanced AI drafting for contracts, summons, and legal memoranda tailored to local practice.
            </p>
            <div className="flex gap-2">
              <span className="bg-surface-container-high px-2 py-1 text-[10px] rounded uppercase font-bold">Drafting</span>
              <span className="bg-surface-container-high px-2 py-1 text-[10px] rounded uppercase font-bold">Analysis</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default LandingPage;
