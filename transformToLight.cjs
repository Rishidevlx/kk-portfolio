const fs = require('fs');
const path = require('path');

function convertToLightMode(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');

  // Background colors
  content = content.replace(/bg-\[#080808\]/g, 'bg-white');
  content = content.replace(/bg-\[#0b0b13\]/g, 'bg-slate-50');
  content = content.replace(/bg-\[#0b0b12\]/g, 'bg-white');
  content = content.replace(/bg-\[#09090f\]/g, 'bg-white');
  content = content.replace(/bg-\[#0a0a10\]/g, 'bg-slate-50');
  content = content.replace(/bg-\[#0c0c16\]/g, 'bg-slate-50');
  content = content.replace(/bg-\[#121225\]/g, 'bg-white');
  content = content.replace(/bg-\[#08080c\]/g, 'bg-white');
  content = content.replace(/bg-\[#050508\]/g, 'bg-slate-100');
  
  // Background opacities and gradients
  content = content.replace(/bg-white\/\[0\.02\]/g, 'bg-slate-50');
  content = content.replace(/bg-white\/\[0\.03\]/g, 'bg-slate-100');
  content = content.replace(/bg-white\/\[0\.04\]/g, 'bg-slate-100');
  content = content.replace(/bg-white\/\[0\.01\]/g, 'bg-white');
  content = content.replace(/bg-white\/5/g, 'bg-black/5');
  content = content.replace(/bg-white\/10/g, 'bg-black/10');
  content = content.replace(/bg-white\/20/g, 'bg-black/20');
  content = content.replace(/from-white\/10/g, 'from-black/10');
  content = content.replace(/from-white\/5/g, 'from-black/5');
  content = content.replace(/from-\[#0b0b12\]/g, 'from-white');
  content = content.replace(/to-\[#0d0d1e\]\/40/g, 'to-slate-50');
  content = content.replace(/from-\[#0a0a10\]/g, 'from-slate-50');

  // Text colors
  // For text-white, we want to replace it to text-slate-900, BUT not in buttons.
  // We'll replace all text-white to text-slate-900, then specifically fix buttons and colorful spans.
  content = content.replace(/text-white/g, 'text-slate-900');
  content = content.replace(/text-\[#f3f4f6\]/g, 'text-slate-900');
  content = content.replace(/text-gray-400/g, 'text-slate-600');
  content = content.replace(/text-gray-300/g, 'text-slate-700');
  content = content.replace(/text-gray-200/g, 'text-slate-800');
  
  // Fix button/accent texts back to white
  content = content.replace(/from-purple-500 to-indigo-600 text-slate-900/g, 'from-purple-500 to-indigo-600 text-white');
  content = content.replace(/from-purple-500 hover:to-purple-600 text-slate-900/g, 'from-purple-500 hover:to-purple-600 text-white');
  content = content.replace(/bg-\[#a855f7\] hover:text-slate-900/g, 'bg-[#a855f7] hover:text-white');
  content = content.replace(/text-slate-900 font-bold px-4 py-2/g, 'text-white bg-[#080808] hover:bg-purple-600 hover:text-white font-bold px-4 py-2'); // Let's connect button
  content = content.replace(/bg-black\/65/g, 'bg-white/80 text-slate-900');
  
  // In booking form fix CTA buttons
  content = content.replace(/hover:to-indigo-700 text-slate-900/g, 'hover:to-indigo-700 text-white');

  // Borders
  content = content.replace(/border-white\/5/g, 'border-slate-200');
  content = content.replace(/border-white\/10/g, 'border-slate-300');
  content = content.replace(/border-white\/\[0\.04\]/g, 'border-slate-200');
  content = content.replace(/border-white\/\[0\.03\]/g, 'border-slate-200');
  content = content.replace(/border-\[#0b0b13\]/g, 'border-slate-200');
  content = content.replace(/border-\[#080808\]/g, 'border-white');
  
  // Booking Form specific fixes
  content = content.replace(/bg-\[#0b0b12\]/g, 'bg-white');
  content = content.replace(/border-purple-500 text-slate-900/g, 'border-purple-500 text-purple-900 font-bold bg-purple-50');

  // Input fields in booking form
  content = content.replace(/focus:border-purple-500 transition-colors/g, 'focus:border-purple-500 transition-colors bg-white border-slate-300 shadow-sm');
  
  // Drop your uploaded portrait text fix
  content = content.replace(/text-slate-900 font-display/g, 'text-slate-900 font-display');

  fs.writeFileSync(filePath, content);
}

convertToLightMode(path.join(__dirname, 'src', 'App.tsx'));
convertToLightMode(path.join(__dirname, 'src', 'components', 'BookingForm.tsx'));

console.log('Successfully converted to light mode!');
