// Převod Markdown <-> HTML pro pracovní listy (Zadání & Tahák)

export function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function inlineFormat(str) {
  let s = escapeHtml(str);
  s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  return s;
}

export function parseMarkdown(raw) {
  if (!raw || !raw.trim()) {
    return '<p><em>Klikni na Upravit v dokumentu a napiš obsah.</em></p>';
  }

  const codeBlocks = [];
  const text = raw.replace(/\r\n/g, '\n').replace(/```[\w-]*\n([\s\S]*?)```/g, (_, code) => {
    const idx = codeBlocks.length;
    codeBlocks.push(`<pre><code>${escapeHtml(code.trimEnd())}</code></pre>`);
    return `@@CODEBLOCK_${idx}@@`;
  });

  const lines = text.split('\n');
  const tokens = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line) {
      i++;
      continue;
    }

    if (/^@@CODEBLOCK_(\d+)@@$/.test(line)) {
      tokens.push({ type: 'html', html: codeBlocks[Number(line.match(/\d+/)[0])] });
      i++;
      continue;
    }

    if (/^---+$/.test(line)) {
      tokens.push({ type: 'hr', html: '' });
      i++;
      continue;
    }

    if (line.startsWith('### ')) {
      tokens.push({ type: 'h3', html: `<h3>${inlineFormat(line.slice(4))}</h3>` });
      i++;
      continue;
    }

    if (line.startsWith('## ') || line.startsWith('# ')) {
      tokens.push({
        type: 'h2',
        html: `<h2>${inlineFormat(line.replace(/^#{1,2}\s+/, ''))}</h2>`,
      });
      i++;
      continue;
    }

    // Boxy (> nebo >!)
    if (line.startsWith('>')) {
      const isWarn = line.startsWith('>!') || line.startsWith('> !');
      const buf = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        buf.push(lines[i].trim().replace(/^>\s*!?\s*/, ''));
        i++;
      }
      tokens.push({
        type: 'html',
        html: `<div class="callout ${isWarn ? 'warn' : ''}">${buf.map(inlineFormat).join('<br>')}</div>`,
      });
      continue;
    }

    // Tabulky
    if (
      line.startsWith('|') &&
      i + 1 < lines.length &&
      /^\|[\s:|\-]+\|$/.test(lines[i + 1].trim())
    ) {
      const headers = line
        .slice(1, -1)
        .split('|')
        .map((c) => `<th>${inlineFormat(c.trim())}</th>`)
        .join('');
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        const cells = lines[i]
          .trim()
          .slice(1, -1)
          .split('|')
          .map((c) => `<td>${inlineFormat(c.trim())}</td>`)
          .join('');
        rows.push(`<tr>${cells}</tr>`);
        i++;
      }
      tokens.push({
        type: 'html',
        html: `<table><thead><tr>${headers}</tr></thead><tbody>${rows.join('')}</tbody></table>`,
      });
      continue;
    }

    // Checklist ([ ])
    if (/^(\-|\*)?\s*\[\s?\]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^(\-|\*)?\s*\[\s?\]\s+/.test(lines[i].trim())) {
        const txt = lines[i].trim().replace(/^(\-|\*)?\s*\[\s?\]\s+/, '');
        items.push(
          `<li><span class="cb" contenteditable="false"></span><span class="cb-text">${inlineFormat(txt)}</span></li>`
        );
        i++;
      }
      tokens.push({ type: 'html', html: `<ul class="checklist">${items.join('')}</ul>` });
      continue;
    }

    // Odrážky
    if (/^[-*]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(`<li>${inlineFormat(lines[i].trim().replace(/^[-*]\s+/, ''))}</li>`);
        i++;
      }
      tokens.push({ type: 'html', html: `<ul>${items.join('')}</ul>` });
      continue;
    }

    // Číslovaný seznam
    if (/^\d+\.\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(`<li>${inlineFormat(lines[i].trim().replace(/^\d+\.\s+/, ''))}</li>`);
        i++;
      }
      tokens.push({ type: 'html', html: `<ol>${items.join('')}</ol>` });
      continue;
    }

    // Odstavec
    const pLines = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(#{1,3}\s|>|[-*]\s|\d+\.\s|(\-|\*)?\s*\[\s?\]\s|\||---+$|@@CODEBLOCK_\d+@@$)/.test(
        lines[i].trim()
      )
    ) {
      pLines.push(inlineFormat(lines[i].trim()));
      i++;
    }
    if (pLines.length === 0) {
      pLines.push(inlineFormat(lines[i].trim()));
      i++;
    }
    tokens.push({ type: 'html', html: `<p>${pLines.join('<br>')}</p>` });
  }

  // Seskupení do karet
  const out = [];
  let leadBuf = [];
  let currentSection = null;
  let currentStep = null;

  function flushStep() {
    if (currentStep) {
      currentSection.items.push(`<div class="step-card">${currentStep.join('\n')}</div>`);
      currentStep = null;
    }
  }

  function flushSection() {
    if (!currentSection) return;
    flushStep();
    const cls = currentSection.hasSteps ? 'doc-section has-steps' : 'doc-section';
    out.push(`<section class="${cls}">${currentSection.items.join('\n')}</section>`);
    currentSection = null;
  }

  tokens.forEach((tok) => {
    if (tok.type === 'hr') return;

    if (tok.type === 'h2') {
      if (leadBuf.length) {
        out.push(`<div class="doc-lead">${leadBuf.join('\n')}</div>`);
        leadBuf = [];
      }
      flushSection();
      currentSection = { hasSteps: false, items: [tok.html] };
      return;
    }

    if (tok.type === 'h3' && currentSection) {
      flushStep();
      currentSection.hasSteps = true;
      currentStep = [tok.html];
      return;
    }

    if (currentStep) currentStep.push(tok.html);
    else if (currentSection) currentSection.items.push(tok.html);
    else leadBuf.push(tok.html);
  });

  if (leadBuf.length) out.push(`<div class="doc-lead">${leadBuf.join('\n')}</div>`);
  flushSection();

  return out.join('\n');
}

// HTML -> Markdown (zpětný převod z přímé editace v dokumentu)
function inlineToMd(node) {
  if (node.nodeType === Node.TEXT_NODE) {
    return node.nodeValue.replace(/\u00a0/g, ' ').replace(/\n/g, ' ');
  }
  if (node.nodeType !== Node.ELEMENT_NODE) return '';
  if (node.classList.contains('no-export') || node.classList.contains('cb')) return '';

  const tag = node.tagName.toUpperCase();
  if (tag === 'BR') return '\n';

  if (tag === 'CODE') {
    const txt = node.textContent.replace(/\u00a0/g, ' ').trim();
    return txt ? `\`${txt}\`` : '';
  }

  const inner = Array.from(node.childNodes).map(inlineToMd).join('');
  if (!inner) return '';

  if (tag === 'STRONG' || tag === 'B') return inner.trim() ? `**${inner.trim()}**` : inner;
  if (tag === 'EM' || tag === 'I') return inner.trim() ? `*${inner.trim()}*` : inner;
  return inner;
}

export function htmlToMarkdown(root) {
  const blocks = [];

  function walk(container) {
    Array.from(container.childNodes).forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const t = node.nodeValue.trim();
        if (t) blocks.push(t);
        return;
      }
      if (node.nodeType !== Node.ELEMENT_NODE) return;
      if (node.classList.contains('no-export')) return;

      const tag = node.tagName.toUpperCase();

      if (
        tag === 'SECTION' ||
        node.classList.contains('step-card') ||
        node.classList.contains('doc-lead')
      ) {
        walk(node);
        return;
      }

      if (tag === 'H1' || tag === 'H2') {
        const txt = inlineToMd(node).replace(/\n+/g, ' ').trim();
        if (txt) blocks.push(`## ${txt}`);
        return;
      }

      if (tag === 'H3') {
        const txt = inlineToMd(node).replace(/\n+/g, ' ').trim();
        if (txt) blocks.push(`### ${txt}`);
        return;
      }

      if (tag === 'PRE') {
        blocks.push('```\n' + node.textContent.replace(/\n+$/, '') + '\n```');
        return;
      }

      if (node.classList.contains('callout')) {
        const prefix = node.classList.contains('warn') ? '>! ' : '> ';
        const lines = inlineToMd(node)
          .split('\n')
          .map((l) => l.trim())
          .filter(Boolean);
        if (lines.length) {
          blocks.push(lines.map((l, idx) => (idx === 0 ? prefix : '> ') + l).join('\n'));
        }
        return;
      }

      if (tag === 'TABLE') {
        const trs = Array.from(node.querySelectorAll('tr'));
        if (!trs.length) return;
        const tableLines = [];
        trs.forEach((tr, rowIdx) => {
          const cells = Array.from(tr.children).map((c) =>
            inlineToMd(c).replace(/\n+/g, ' ').replace(/\|/g, '/').trim()
          );
          tableLines.push(`| ${cells.join(' | ')} |`);
          if (rowIdx === 0) {
            tableLines.push(`| ${cells.map(() => '---').join(' | ')} |`);
          }
        });
        blocks.push(tableLines.join('\n'));
        return;
      }

      if (tag === 'UL' && node.classList.contains('checklist')) {
        const items = Array.from(node.children)
          .filter((c) => c.tagName === 'LI')
          .map((li) => `[ ] ${inlineToMd(li).replace(/\n+/g, ' ').trim()}`)
          .filter((s) => s !== '[ ] ');
        if (items.length) blocks.push(items.join('\n'));
        return;
      }

      if (tag === 'UL') {
        const items = Array.from(node.children)
          .filter((c) => c.tagName === 'LI')
          .map((li) => `- ${inlineToMd(li).replace(/\n+/g, ' ').trim()}`)
          .filter((s) => s !== '- ');
        if (items.length) blocks.push(items.join('\n'));
        return;
      }

      if (tag === 'OL') {
        const items = Array.from(node.children)
          .filter((c) => c.tagName === 'LI')
          .map((li, idx) => `${idx + 1}. ${inlineToMd(li).replace(/\n+/g, ' ').trim()}`)
          .filter((s) => !/^\d+\.\s*$/.test(s));
        if (items.length) blocks.push(items.join('\n'));
        return;
      }

      if (tag === 'P' || tag === 'DIV') {
        const hasBlockChild = Array.from(node.children).some((c) =>
          /^(P|DIV|SECTION|H1|H2|H3|UL|OL|TABLE|PRE)$/.test(c.tagName)
        );
        if (hasBlockChild) walk(node);
        else {
          const txt = inlineToMd(node).trim();
          if (txt) blocks.push(txt);
        }
        return;
      }

      const fallback = inlineToMd(node).trim();
      if (fallback) blocks.push(fallback);
    });
  }

  walk(root);
  return blocks.join('\n\n');
}

export function slugify(str) {
  return (str || 'novy-ukol')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

// Stáhne úkol jako ES modul připravený k přímému vložení do src/data/ukoly/
export function downloadUkolJs(u) {
  const cleanObj = {
    id: u.id,
    nazev: u.nazev,
    zadani: u.zadani,
    tahak: u.tahak,
  };
  const fileContent = `export default ${JSON.stringify(cleanObj, null, 2)};\n`;
  const blob = new Blob([fileContent], { type: 'application/javascript;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${cleanObj.id}.js`;
  a.click();
  URL.revokeObjectURL(url);
}
