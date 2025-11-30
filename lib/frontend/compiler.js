function transpileFrontend(sourceCode) {
  let transformedCode = sourceCode;

  const rules = [
    { from: /\bindonesia tampilkan\b/g, to: 'import' },
    { from: /\bdari\b/g, to: 'from' },
    { from: /\bfungsi\b/g, to: 'function' },
  ];

  rules.forEach(rule => {
    transformedCode = transformedCode.replace(rule.from, rule.to);
  });
  
  return transformedCode;
}

module.exports = transpileFrontend;