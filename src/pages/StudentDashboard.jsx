import React from 'react';

const StudentDashboard = () => {
  return (
    <main className="flex-1 px-8 pb-12">
      {/* Header Section */}
      <section className="mt-8 mb-10 max-w-5xl">
        <h1 className="font-headline text-5xl font-bold text-primary mb-4 leading-tight">Student Dashboard</h1>
        <p className="font-body text-secondary text-lg max-w-2xl leading-relaxed">Welcome back, Counsel. Your personalized curriculum is synthesized and ready for review.</p>
      </section>

      {/* AI Prominent Actions */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12 max-w-6xl">
        <div className="group relative overflow-hidden bg-primary p-8 rounded-xl text-white editorial-shadow transition-transform hover:-translate-y-1">
          <div className="relative z-10">
            <span className="material-symbols-outlined text-4xl mb-4 opacity-80">description</span>
            <h3 className="font-headline text-2xl mb-2">Summarize with AI</h3>
            <p className="text-on-primary-container text-sm font-light leading-relaxed mb-6">Instantly distill complex rulings into actionable insights.</p>
            <button className="bg-white/10 hover:bg-white/20 border border-white/20 py-2 px-4 rounded-lg text-sm transition-colors backdrop-blur-sm">Launch Tool</button>
          </div>
          <div className="absolute -right-10 -bottom-10 opacity-10">
            <span className="material-symbols-outlined text-[160px]">auto_awesome</span>
          </div>
        </div>

        <div className="group relative overflow-hidden bg-surface-container-lowest p-8 rounded-xl border border-outline-variant/20 editorial-shadow transition-transform hover:-translate-y-1">
          <span className="material-symbols-outlined text-4xl mb-4 text-tertiary">school</span>
          <h3 className="font-headline text-2xl mb-2 text-primary">Learn this topic</h3>
          <p className="text-secondary text-sm font-light leading-relaxed mb-6">Interactive AI-guided modules for procedural law and ethics.</p>
          <button className="bg-primary text-white py-2 px-6 rounded-lg text-sm transition-colors hover:bg-primary-container">Start Session</button>
        </div>

        <div className="group relative overflow-hidden bg-surface-container-high p-8 rounded-xl transition-transform hover:-translate-y-1">
          <span className="material-symbols-outlined text-4xl mb-4 text-primary">quiz</span>
          <h3 className="font-headline text-2xl mb-2 text-on-surface">Generate Quiz</h3>
          <p className="text-secondary text-sm font-light leading-relaxed mb-6">Test your retention with AI-generated LSAT-style challenges.</p>
          <button className="text-primary font-semibold text-sm flex items-center gap-2 hover:gap-3 transition-all">
            Create Now <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </div>
      </section>

      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-10 max-w-6xl">
        {/* Courses & Active Learning */}
        <div className="xl:col-span-2 space-y-12">
          {/* Section: Courses */}
          <div>
            <div className="flex justify-between items-end mb-6">
              <h2 className="font-headline text-3xl text-primary border-l-4 border-tertiary-container pl-4">Active Courses</h2>
              <a className="text-xs uppercase tracking-widest text-outline hover:text-primary font-bold" href="#">View Curriculum</a>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/10 hover:border-primary/30 transition-all flex flex-col gap-4">
                <div className="h-40 w-full rounded-lg overflow-hidden bg-neutral-200">
                  <img
                    alt="Legal Gavel"
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAgZDSkV2tSfpRYbEumMZNJIdl6F3HCoKcvyahB2AsPgn05vSrcAmk-JY-jUWOySybTnkYR94wqkFBr7GEibX_ioMOlRt0KjbcNkeD8paj-AUwEMXqK8TL6x0hZLb8nFWaNWC8UQEsR-DjkAvx2ADOeOCAyAynP6q05aYLrxZcC7kr432t9xF4__P1slFrdrW1m9ss6ipcEVF6b8E2l0WpCsoDtJLN1XN5-deWjhd9kjvzcGU23_ECslGFo_L1KgHXPx49gWltp-SM"
                  />
                </div>
                <div>
                  <h4 className="font-headline text-xl text-primary">Constitutional Law II</h4>
                  <p className="text-xs text-outline mb-4 uppercase font-semibold">Professor Julian Thorne</p>
                  <div className="w-full bg-surface-container rounded-full h-1 mb-2">
                    <div className="bg-primary h-1 rounded-full" style={{ width: '75%' }}></div>
                  </div>
                  <p className="text-[10px] text-secondary text-right">75% Complete</p>
                </div>
              </div>
              <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/10 hover:border-primary/30 transition-all flex flex-col gap-4">
                <div className="h-40 w-full rounded-lg overflow-hidden bg-neutral-200">
                  <img
                    alt="Legal Briefs"
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAtMJuFw6oZjT_rini6cqKiLFph0Y6EUKfqaUJbRU7ZZ00EUcitdIDYoTe2RG_ksa0ubQvs5jN8M2WgL56pguYWv3g9BkHGkbo6eBiLQa88FS8VnF1z-KNYjR8KXGpgg4_DgJxVIBT3dRSTGTGet2Jgktl7sbSf1Um5f5muCD0QiLP-L3gcDiIeeIAC8YD-vN7bMSbXj54g1rv6aBqrBXkakXi8qNkCrZCa50xC5VCOWzC-fuAS0otUePlY5Ie6H1trbmkAWPp7KsI"
                  />
                </div>
                <div>
                  <h4 className="font-headline text-xl text-primary">Civil Procedure</h4>
                  <p className="text-xs text-outline mb-4 uppercase font-semibold">Professor Elena Rodriguez</p>
                  <div className="w-full bg-surface-container rounded-full h-1 mb-2">
                    <div className="bg-primary h-1 rounded-full" style={{ width: '42%' }}></div>
                  </div>
                  <p className="text-[10px] text-secondary text-right">42% Complete</p>
                </div>
              </div>
            </div>
          </div>

          {/* Section: Summaries */}
          <div>
            <div className="flex justify-between items-end mb-6">
              <h2 className="font-headline text-3xl text-primary border-l-4 border-tertiary-container pl-4">Recent AI Summaries</h2>
              <span className="material-symbols-outlined text-outline cursor-pointer hover:text-primary">more_horiz</span>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-5 bg-white rounded-xl border-l-4 border-primary shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded bg-primary-fixed flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>description</span>
                  </div>
                  <div>
                    <p className="font-semibold text-primary">Chevron U.S.A., Inc. v. NRDC</p>
                    <p className="text-xs text-secondary italic">Administrative Law Core Analysis</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-outline font-medium">Synthesized 2h ago</p>
                  <button className="text-primary text-xs font-bold mt-1">Read Brief</button>
                </div>
              </div>
              <div className="flex items-center justify-between p-5 bg-white rounded-xl border-l-4 border-outline-variant/30 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded bg-surface-container flex items-center justify-center text-secondary">
                    <span className="material-symbols-outlined">description</span>
                  </div>
                  <div>
                    <p className="font-semibold text-on-surface">Miranda v. Arizona</p>
                    <p className="text-xs text-secondary italic">5th Amendment Protections Overview</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-outline font-medium">Yesterday</p>
                  <button className="text-primary text-xs font-bold mt-1">Read Brief</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Content: Quizzes & Study Sheets */}
        <div className="space-y-10">
          {/* Quizzes Card */}
          <div className="bg-surface-container-low rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-6">
              <span className="material-symbols-outlined text-tertiary">rocket_launch</span>
              <h3 className="font-headline text-xl text-primary">Quiz Performance</h3>
            </div>
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-secondary">Property Law</span>
                <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-[10px] font-bold">92%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-secondary">Torts II</span>
                <span className="px-2 py-1 bg-amber-100 text-amber-800 rounded text-[10px] font-bold">68%</span>
              </div>
              <div className="pt-4 border-t border-outline-variant/30 text-center">
                <button className="w-full py-3 bg-white text-primary text-sm font-bold rounded-lg border border-primary hover:bg-primary-fixed transition-colors">Resume Torts Quiz</button>
              </div>
            </div>
          </div>

          {/* Study Sheets */}
          <div className="space-y-4">
            <h3 className="font-headline text-xl text-primary px-2">Pinned Study Sheets</h3>
            <div className="bg-white p-4 rounded-xl editorial-shadow border border-outline-variant/10 relative overflow-hidden group cursor-pointer">
              <div className="absolute top-0 right-0 p-3">
                <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors" style={{ fontVariationSettings: "'FILL' 1" }}>push_pin</span>
              </div>
              <p className="text-[10px] uppercase font-bold text-tertiary-fixed-variant tracking-widest mb-2">Ethics</p>
              <h4 className="font-headline text-lg text-primary mb-2">ABA Model Rules Checklist</h4>
              <p className="text-xs text-secondary line-clamp-2">Complete breakdown of conflict of interest guidelines for the MPRE.</p>
              <div className="mt-4 flex gap-2">
                <span className="px-2 py-1 bg-surface-container rounded text-[9px] text-outline font-bold">128 PAGES</span>
                <span className="px-2 py-1 bg-surface-container rounded text-[9px] text-outline font-bold">PDF</span>
              </div>
            </div>
            <div className="bg-white p-4 rounded-xl editorial-shadow border border-outline-variant/10 relative overflow-hidden group cursor-pointer">
              <div className="absolute top-0 right-0 p-3 text-outline">
                <span className="material-symbols-outlined">push_pin</span>
              </div>
              <p className="text-[10px] uppercase font-bold text-on-secondary-fixed-variant tracking-widest mb-2">Criminal Law</p>
              <h4 className="font-headline text-lg text-primary mb-2">Homicide Mens Rea Matrix</h4>
              <p className="text-xs text-secondary line-clamp-2">Comparative chart for Common Law vs MPC mental states.</p>
              <div className="mt-4 flex gap-2">
                <span className="px-2 py-1 bg-surface-container rounded text-[9px] text-outline font-bold">5 PAGES</span>
                <span className="px-2 py-1 bg-surface-container rounded text-[9px] text-outline font-bold">CANVAS</span>
              </div>
            </div>
          </div>

          {/* AI Assistant Panel */}
          <div className="glass-panel p-6 rounded-2xl border border-primary/10 shadow-xl mt-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white">
                <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
              </div>
              <div>
                <h4 className="font-bold text-primary text-sm">Lexis AI Assistant</h4>
                <p className="text-[10px] text-outline">Ready for your prompt</p>
              </div>
            </div>
            <textarea
              className="w-full bg-surface-container-lowest border-none rounded-lg p-3 text-sm focus:ring-1 focus:ring-primary/20 placeholder:text-outline/50 mb-3"
              placeholder="Explain the Dormant Commerce Clause..."
              rows="3"
            ></textarea>
            <button className="w-full py-2 bg-primary text-white text-xs font-bold rounded-lg hover:bg-primary-container transition-all">Synthesize Explanation</button>
          </div>
        </div>
      </div>
    </main>
  );
};

export default StudentDashboard;
