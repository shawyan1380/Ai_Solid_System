const fs = require('fs');
const path = require('path');

const pkgPath = path.join(__dirname, '..', 'node_modules', 'iconsax-react');
if (!fs.existsSync(pkgPath)) {
  console.log('iconsax-react not found in node_modules');
  process.exit(0);
}

const cjsDir = path.join(pkgPath, 'dist', 'cjs');
if (fs.existsSync(cjsDir)) {
  const allFiles = fs.readdirSync(cjsDir).filter(f => f.endsWith('.js') && f !== 'index.js');

  // Generate the missing babel helper file
  const helperContent = `'use strict';
function _extends() {
  _extends = Object.assign ? Object.assign.bind() : function (target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i];
      for (var key in source) {
        if (Object.prototype.hasOwnProperty.call(source, key)) {
          target[key] = source[key];
        }
      }
    }
    return target;
  };
  return _extends.apply(this, arguments);
}
function _objectWithoutProperties(source, excluded) {
  if (source == null) return {};
  var target = {};
  var sourceKeys = Object.keys(source);
  var key, i;
  for (i = 0; i < sourceKeys.length; i++) {
    key = sourceKeys[i];
    if (excluded.indexOf(key) >= 0) continue;
    target[key] = source[key];
  }
  return target;
}
exports._extends = _extends;
exports._objectWithoutProperties = _objectWithoutProperties;
`;

  // Find all helper filenames referenced
  const helperFiles = new Set();
  allFiles.forEach(f => {
    const content = fs.readFileSync(path.join(cjsDir, f), 'utf8');
    const matches = content.match(/_rollupPluginBabelHelpers-[a-zA-Z0-9]+\.js/g);
    if (matches) matches.forEach(m => helperFiles.add(m));
  });

  if (helperFiles.size === 0) {
    helperFiles.add('_rollupPluginBabelHelpers-4cdf345c.js');
  }

  helperFiles.forEach(hf => {
    fs.writeFileSync(path.join(cjsDir, hf), helperContent, 'utf8');
    console.log(`Created missing helper: ${hf}`);
  });

  const iconFiles = allFiles.filter(f => !f.startsWith('_'));
  const cjsExports = iconFiles.map(f => {
    const name = f.replace('.js', '');
    return `exports.${name} = require('./${f}');`;
  });
  fs.writeFileSync(path.join(cjsDir, 'index.js'), cjsExports.join('\n'), 'utf8');

  // Also create dist/esm/index.js
  const esmDir = path.join(pkgPath, 'dist', 'esm');
  if (!fs.existsSync(esmDir)) {
    fs.mkdirSync(esmDir, { recursive: true });
  }
  const esmExports = iconFiles.map(f => {
    const name = f.replace('.js', '');
    return `import _${name} from '../cjs/${f}';\nexport const ${name} = _${name};`;
  });
  fs.writeFileSync(path.join(esmDir, 'index.js'), esmExports.join('\n'), 'utf8');

  console.log(`Successfully generated iconsax-react index and helpers for ${iconFiles.length} icons.`);
}
