import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-neutral-900 mt-12 border-t border-neutral-100 dark:border-neutral-800">
      <div className="flex flex-col md:flex-row justify-between items-center w-full px-8 py-12 max-w-screen-2xl mx-auto">
        <div className="mb-8 md:mb-0">
          <span className="font-headline font-bold text-lg text-primary">The Judicial Editorial</span>
          <p className="font-body text-xs uppercase tracking-widest text-neutral-400 mt-2">Professional Legal Intelligence</p>
        </div>
        <div className="flex flex-wrap justify-center gap-8 mb-8 md:mb-0">
          <a className="font-body text-xs uppercase tracking-widest text-neutral-400 hover:text-neutral-900 transition-opacity" href="#">Privacy Policy</a>
          <a className="font-body text-xs uppercase tracking-widest text-neutral-400 hover:text-neutral-900 transition-opacity" href="#">Terms of Service</a>
          <a className="font-body text-xs uppercase tracking-widest text-neutral-400 hover:text-neutral-900 transition-opacity" href="#">Compliance</a>
          <a className="font-body text-xs uppercase tracking-widest text-neutral-400 hover:text-neutral-900 transition-opacity" href="#">Contact</a>
        </div>
        <div className="text-neutral-400 text-xs font-body uppercase tracking-widest text-center md:text-right">
          © 2024 The Judicial Editorial.<br/>Professional Legal Intelligence.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
