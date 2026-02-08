
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-accent/10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <span className="text-2xl font-bold tracking-tight serif mb-4 block">Vyrora</span>
            <p className="text-sm text-[#2D2926]/60 leading-relaxed max-w-xs">
              Empowering consumers with intelligent ingredient transparency and dermatology-backed comparisons for healthier skin.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-xs uppercase tracking-widest mb-6">Platform</h4>
            <ul className="space-y-4 text-sm text-[#2D2926]/60">
              <li><a href="#" className="hover:text-[#2D2926] transition-colors">All Products</a></li>
              <li><a href="#" className="hover:text-[#2D2926] transition-colors">How it Works</a></li>
              <li><a href="#" className="hover:text-[#2D2926] transition-colors">Ingredient Library</a></li>
              <li><a href="#" className="hover:text-[#2D2926] transition-colors">Dermatologist Verified</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-xs uppercase tracking-widest mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-[#2D2926]/60">
              <li><a href="#" className="hover:text-[#2D2926] transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-[#2D2926] transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-[#2D2926] transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-[#2D2926] transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-xs uppercase tracking-widest mb-6">Newsletter</h4>
            <p className="text-sm text-[#2D2926]/60 mb-4">Get skincare tips and product updates.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="email@example.com" 
                className="bg-[#FAF9F6] border border-accent/20 px-4 py-2 text-sm w-full focus:outline-none focus:border-accent"
              />
              <button className="bg-[#2D2926] text-white px-4 py-2 text-sm font-medium uppercase tracking-widest">Join</button>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-accent/5">
          <p className="text-xs text-[#2D2926]/40">© 2024 Vyrora. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="text-xs text-[#2D2926]/40 hover:text-[#2D2926]">Instagram</a>
            <a href="#" className="text-xs text-[#2D2926]/40 hover:text-[#2D2926]">Twitter</a>
            <a href="#" className="text-xs text-[#2D2926]/40 hover:text-[#2D2926]">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
