import React from 'react';

const Sidebar = () => {
  return (
    <aside className="hidden lg:flex flex-col fixed left-0 top-16 h-[calc(100vh-64px)] p-4 space-y-2 bg-neutral-50 dark:bg-neutral-950 w-64 border-r-0 z-40">
      <div className="mb-8 px-4 py-6 bg-surface-container-low rounded-xl">
        <h3 className="text-lg font-semibold text-blue-900 font-headline">Legal Insights</h3>
        <p className="text-xs text-neutral-500 font-body uppercase tracking-wider">AI Research Assistant</p>
      </div>
      <a className="flex items-center gap-3 px-4 py-3 text-neutral-500 hover:pl-6 transition-all duration-300 font-body text-sm" href="#">
        <span className="material-symbols-outlined">history</span> History
      </a>
      <a className="flex items-center gap-3 px-4 py-3 text-neutral-500 hover:pl-6 transition-all duration-300 font-body text-sm" href="#">
        <span className="material-symbols-outlined">bookmark</span> Saved Items
      </a>
      <a className="flex items-center gap-3 px-4 py-3 text-neutral-500 hover:pl-6 transition-all duration-300 font-body text-sm" href="#">
        <span className="material-symbols-outlined">gavel</span> Case Law
      </a>
      <a className="flex items-center gap-3 px-4 py-3 bg-white dark:bg-neutral-900 text-blue-900 dark:text-blue-400 font-bold rounded-l-lg shadow-sm border-r-4 border-primary transition-all duration-300 font-body text-sm" href="#">
        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span> AI Drafts
      </a>
    </aside>
  );
};

export default Sidebar;
