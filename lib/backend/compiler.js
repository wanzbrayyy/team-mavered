function transpileBackend(sourceCode) {
  let transformedCode = sourceCode;

  const rules = [
    { from: /\bwanz indonesia\b/g, to: 'const' },
    { from: /\bwanz\b/g, to: 'let' },
    { from: /\bbutuh\b/g, to: 'require' },
    { from: /\bfungsi\b/g, to: 'function' },
    { from: /\bcetak\b/g, to: 'console.log' },
  ];

  rules.forEach(rule => {
    transformedCode = transformedCode.replace(rule.from, rule.to);
  });
  
  return transformedCode;
}

module.exports = transpileBackend;