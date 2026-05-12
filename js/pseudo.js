function interpretPseudo(source){
  const vars = {};
  let output = '';
  const lines = source.split('\n').map(l=>l.trim()).filter(Boolean);
  function val(expr){
    expr = expr.trim();
    if(/^".*"$/.test(expr)) return expr.slice(1,-1);
    if(/^'.*'$/.test(expr)) return expr.slice(1,-1);
    const key = expr.toLowerCase();
    if(vars[key] !== undefined) return vars[key];
    const safe = expr.replace(/([a-zA-ZÀ-ú_]\w*)/g, m => vars[m.toLowerCase()] !== undefined ? JSON.stringify(vars[m.toLowerCase()]) : m).replace(/MOD/gi,'%');
    try { return Function('return (' + safe + ')')(); } catch { return expr; }
  }
  for(const line of lines){
    if(/^(ALGORITMO|VAR|INÍCIO|FIM|\/\/)/i.test(line)) continue;
    if(/^\w+\s*:/i.test(line)) continue;
    if(line.includes('<-')){
      const [name, expr] = line.split('<-');
      vars[name.trim().toLowerCase()] = val(expr);
      continue;
    }
    let leia = line.match(/^LEIA\s*\(\s*(\w+)\s*:\s*(.+)\)$/i);
    if(leia){ vars[leia[1].toLowerCase()] = val(leia[2]); continue; }
    let escreva = line.match(/^ESCREVA\s*\((.*)\)$/i);
    if(escreva){
      output += escreva[1].split(',').map(p => val(p)).join('') + '\n';
      continue;
    }
  }
  return output.trim() || '(nenhuma saída)';
}
