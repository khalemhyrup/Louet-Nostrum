import React from 'react';
import { useStore } from '../context/StoreContext';

export const Footer: React.FC = () => {
  const { navigateTo } = useStore();

  return (
    <footer className="bg-[#111111] text-white pt-12 pb-8 px-6 md:px-12 text-xs font-semibold" id="main-footer">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-zinc-800" id="footer-links-grid">
        {/* Column 1: Featured Links */}
        <div className="flex flex-col space-y-3" id="footer-col-featured">
          <button onClick={() => navigateTo('home')} className="hover:text-gray-400 text-left font-black tracking-wider uppercase cursor-pointer">Find a Store</button>
          <button onClick={() => navigateTo('home')} className="hover:text-gray-400 text-left font-black tracking-wider uppercase cursor-pointer">Become a Member</button>
          <button onClick={() => navigateTo('home')} className="hover:text-gray-400 text-left font-black tracking-wider uppercase cursor-pointer">Feedback</button>
          <button onClick={() => navigateTo('home')} className="hover:text-gray-400 text-left font-black tracking-wider uppercase cursor-pointer">Promo Codes</button>
        </div>

        {/* Column 2: Help Guides */}
        <div className="flex flex-col space-y-2.5 text-zinc-400" id="footer-col-help">
          <h4 className="font-black text-white uppercase tracking-wider mb-1">Get Help</h4>
          <button onClick={() => navigateTo('home')} className="hover:text-white text-left cursor-pointer">Order Status</button>
          <button onClick={() => navigateTo('home')} className="hover:text-white text-left cursor-pointer">Delivery</button>
          <button onClick={() => navigateTo('home')} className="hover:text-white text-left cursor-pointer">Returns</button>
          <button onClick={() => navigateTo('home')} className="hover:text-white text-left cursor-pointer">Payment Options</button>
          <button onClick={() => navigateTo('home')} className="hover:text-white text-left cursor-pointer">Contact Us</button>
        </div>

        {/* Column 3: About Louet Nostrum */}
        <div className="flex flex-col space-y-2.5 text-zinc-400" id="footer-col-about">
          <h4 className="font-black text-white uppercase tracking-wider mb-1">About Us</h4>
          <button onClick={() => navigateTo('home')} className="hover:text-white text-left cursor-pointer">News</button>
          <button onClick={() => navigateTo('home')} className="hover:text-white text-left cursor-pointer">Careers</button>
          <button onClick={() => navigateTo('home')} className="hover:text-white text-left cursor-pointer">Investors</button>
          <button onClick={() => navigateTo('home')} className="hover:text-white text-left cursor-pointer">Sustainability</button>
        </div>

        {/* Column 4: Newsletter / Region selection */}
        <div className="flex flex-col space-y-4" id="footer-col-region">
          <h4 className="font-black text-white uppercase tracking-wider">Language & region</h4>
          <div className="flex items-center space-x-2 text-zinc-300">
            <span className="text-sm">🇮🇩</span>
            <span className="font-bold hover:text-white cursor-pointer">Indonesia | English</span>
          </div>
          <p className="text-[10px] text-zinc-500 leading-relaxed font-medium">
            © 2026 Louet Nostrum, Inc. All rights reserved. Crafted to perfection in the serverless cloud workspace.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 pt-6 text-[10px] text-zinc-500 font-medium" id="footer-sub-links">
        <div className="flex flex-wrap justify-center md:justify-start gap-4">
          <button onClick={() => navigateTo('home')} className="hover:text-white cursor-pointer">Guides</button>
          <button onClick={() => navigateTo('home')} className="hover:text-white cursor-pointer">Terms of Sale</button>
          <button onClick={() => navigateTo('home')} className="hover:text-white cursor-pointer">Terms of Use</button>
          <button onClick={() => navigateTo('home')} className="hover:text-white cursor-pointer">Louet Nostrum Privacy Policy</button>
        </div>
        <p className="text-zinc-600">Made by pramdhanirizqy for educational purposes.</p>
      </div>
    </footer>
  );
};
