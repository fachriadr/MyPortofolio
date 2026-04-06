/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Github, Linkedin, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-12 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center space-y-8 md:space-y-0">
        <div className="flex flex-col items-center md:items-start space-y-4">
          <a href="#home" className="text-2xl font-bold tracking-tight text-gray-900">
            PORTFOLIO<span className="text-blue-600">.</span>
          </a>
          <p className="text-sm text-gray-500 max-w-xs text-center md:text-left">
            Building digital products that make a difference. 
            Designed and developed with ❤️ in Jakarta.
          </p>
        </div>

        <div className="flex flex-col items-center md:items-end space-y-6">
          <div className="flex items-center space-x-6">
            <a href="#" className="p-2 text-gray-400 hover:text-blue-600 transition-colors">
              <Github size={20} />
            </a>
            <a href="#" className="p-2 text-gray-400 hover:text-blue-600 transition-colors">
              <Linkedin size={20} />
            </a>
            <a href="#" className="p-2 text-gray-400 hover:text-blue-600 transition-colors">
              <Twitter size={20} />
            </a>
          </div>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
            © 2026 Modern Portfolio. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
