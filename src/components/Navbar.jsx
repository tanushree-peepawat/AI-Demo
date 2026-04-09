import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <nav className="bg-white dark:bg-neutral-900 sticky top-0 z-50 border-b border-neutral-100 dark:border-neutral-800">
      <div className="flex justify-between items-center w-full px-8 py-4 max-w-screen-2xl mx-auto">
        <div className="flex items-center gap-8">
          <Link to="/" className="text-xl font-bold font-headline text-blue-900 dark:text-blue-50 tracking-tight">
            The Judicial Editorial
          </Link>
          <div className="hidden md:flex space-x-8">
            <Link
              to="/"
              className={`${isHome ? 'text-blue-900 dark:text-blue-400 border-b-2 border-blue-900 dark:border-blue-400' : 'text-neutral-600 dark:text-neutral-400 hover:text-blue-800 dark:hover:text-blue-300'} pb-1 font-semibold font-headline transition-colors`}
            >
              Home
            </Link>
            <Link
              to="/students"
              className={`${location.pathname === '/students' ? 'text-blue-900 dark:text-blue-400 border-b-2 border-blue-900 dark:border-blue-400' : 'text-neutral-600 dark:text-neutral-400 hover:text-blue-800 dark:hover:text-blue-300'} font-medium font-headline transition-colors`}
            >
              Students
            </Link>
            <a className="text-neutral-600 dark:text-neutral-400 font-medium font-headline hover:text-blue-800 dark:hover:text-blue-300 transition-colors" href="#">Lawyers</a>
            <a className="text-neutral-600 dark:text-neutral-400 font-medium font-headline hover:text-blue-800 dark:hover:text-blue-300 transition-colors" href="#">Media</a>
          </div>
        </div>
        <div className="flex items-center gap-4">
          {!isHome && (
            <div className="relative hidden lg:block">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-sm">search</span>
              <input
                className="bg-surface-container-low border-none rounded-full py-2 pl-10 pr-4 text-sm w-64 focus:ring-2 focus:ring-primary/20"
                placeholder="Search case law..."
                type="text"
              />
            </div>
          )}
          <button className="p-2 text-neutral-600 hover:bg-neutral-100 rounded-full transition-colors">
            <span className="material-symbols-outlined">notifications</span>
          </button>
          <button className="p-2 text-neutral-600 hover:bg-neutral-100 rounded-full transition-colors">
            <span className="material-symbols-outlined">settings</span>
          </button>
          <div className="w-8 h-8 rounded-full overflow-hidden bg-surface-container ml-2 border border-outline-variant/20">
            <img
              alt="User profile"
              className="w-full h-full object-cover"
              src={isHome ? "https://lh3.googleusercontent.com/aida-public/AB6AXuC4_YyvpfVZEvKHNjaJDZrUKoKm1lRoi7m4bTOAPDggW8oC16gAgKesNNaUJ6Hk5JQYRzu55H4YfwDL9oLGr6fhnSRc5Jxwgi8YK0zOMpFHx4Wuj1jyubFNKy1g3Bt8YnN5iftkyA57dX-kMLw8upNSOKimewZwrkz91JUYglk5fhIQpHdMghblAho4EuG4VjKSJXW-D2VH_NHl9u4QZqRnz5-c9vtas2rrVskRQFJ1mIl4sJRQSMo-bt-6ZNHdef48DC4tlSSafYQ" : "https://lh3.googleusercontent.com/aida-public/AB6AXuBLCUwf1P4MLUZ0rq1m-csf5oqS2Sn5xLoQ9ke7nyrc7UPgCikrb8RXG5zjLfqWPSXSM12NVVafmWSM03ThkXO3Hu5IbqnToiBl1lmsp4Jf1AzMsvckYcAXPfrKiKbiphZX_UYE-e0MpmrXLvJqYltvSm6zpKfsNdcil2Zc50gbIBWAWR0E2V4CrMsFZayr65Rw3sv7xTatlY_IWE_AWUdT5kUd-rXEv2qTdcyE4_ZhUaAoIpnvnhfnI7EGFU_ifecsued3-aAcY0g"}
            />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
