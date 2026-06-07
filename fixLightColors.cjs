const fs = require('fs');
const path = require('path');

function fixLightColors(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');

  content = content.replace(/text-purple-200/g, 'text-purple-800');
  content = content.replace(/text-purple-300/g, 'text-purple-800');
  content = content.replace(/text-purple-400/g, 'text-purple-700');
  content = content.replace(/text-amber-200/g, 'text-amber-800');
  content = content.replace(/text-amber-300/g, 'text-amber-800');
  content = content.replace(/text-emerald-300/g, 'text-emerald-800');
  content = content.replace(/text-gray-500/g, 'text-slate-600');
  
  fs.writeFileSync(filePath, content);
}

fixLightColors(path.join(__dirname, 'src', 'App.tsx'));
fixLightColors(path.join(__dirname, 'src', 'components', 'BookingForm.tsx'));
console.log('Fixed light colors');
