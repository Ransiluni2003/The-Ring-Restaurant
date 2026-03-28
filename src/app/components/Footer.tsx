import { Instagram, Facebook, Twitter } from 'lucide-react';
import logo from 'figma:asset/7258607b033d2ede700ccf918eac1703917df36d.png';

export function Footer() {
  return (
    <footer className="bg-zinc-950 py-12 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <img src={logo} alt="The Ring Restaurant" className="h-24 w-auto mb-4" />
            <p className="text-gray-400 text-sm">
              Where culinary artistry meets timeless elegance. Experience dining
              reimagined.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <a href="#home" className="hover:text-amber-500 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-amber-500 transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-amber-500 transition-colors">
                  Menu
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-amber-500 transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="text-white mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-gray-400 hover:text-amber-500 hover:bg-zinc-700 transition-all"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-gray-400 hover:text-amber-500 hover:bg-zinc-700 transition-all"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-gray-400 hover:text-amber-500 hover:bg-zinc-700 transition-all"
              >
                <Twitter size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-zinc-800 text-center text-gray-500 text-sm">
          <p>&copy; 2026 The Ring Restaurant. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}