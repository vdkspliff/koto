/**
 * Anki text and package importer (Japanese-aware & XSS-hardened)
 *
 * Features:
 * 1. Client-side ZIP extraction with size limits.
 * 2. SQLite extraction supporting Anki template filters: {{furigana:}}, {{kanji:}}, {{kana:}}, {{text:}}.
 * 3. Bracket furigana conversion: 食[た]べる -> <ruby>食<rt>た</rt></ruby>べる.
 * 4. Authentic Cloze expansion for {{c1::answer::hint}}.
 * 5. RFC-4180 multiline CSV/TSV parsing with Anki #separator:/#deck: headers.
 * 6. Strict allowlist HTML sanitization (never decodes &lt;/&gt; into live HTML).
 */

const MAX_PACKAGE_BYTES = 100 * 1024 * 1024;
const ALLOWED_TAGS = new Set(['b', 'strong', 'i', 'em', 'u', 'sub', 'sup', 'br', 'ruby', 'rt', 'rp', 'code']);

// Matches Kanji stem + bracketed Kana reading (e.g. 日本語[にほんご], 食[た]べる)
const BRACKET_FURIGANA_RE = /([\u4E00-\u9FFF\u3400-\u4DBF々ヶ]+)\[([\u3040-\u309F\u30A0-\u30FFー・]+)\]/g;

export async function parseAnkiApkg(arrayBuffer) {
  if (arrayBuffer.byteLength > MAX_PACKAGE_BYTES) {
    throw new Error('Anki package exceeds the 100 MB limit.');
  }

  const { unzipSync } = await import('./vendor/fflate.js');
  const files = unzipSync(new Uint8Array(arrayBuffer), {
    filter: file => {
      if (!['collection.anki2', 'collection.anki21', 'collection.anki21b'].includes(file.name)) return false;
      if (file.originalSize > MAX_PACKAGE_BYTES) throw new Error('Anki database exceeds the 100 MB limit.');
      return true;
    }
  });

  if (files['collection.anki21b']) {
    throw new Error(
      'This newer Anki 23.10+ (.anki21b) package is compressed with Zstandard. In Anki, export with “Support older Anki versions” checked, or export as Notes in Plain Text.'
    );
  }

  const data = files['collection.anki21'] || files['collection.anki2'];
  if (!data) throw new Error('Anki package has no collection database.');

  let SQL;
  if (typeof process !== 'undefined' && process.versions?.node) {
    const { default: initialize } = await import('sql.js');
    SQL = await initialize();
  } else {
    const { default: initialize } = await import('./vendor/sql-wasm-browser.js');
    SQL = await initialize({ locateFile: file => new URL(`./vendor/${file}`, import.meta.url).href });
  }

  return parseAnkiDatabase(data, SQL);
}

/**
 * Converts Japanese bracket furigana (食[た]べる) to semantic <ruby> markup.
 */
export function convertBracketFurigana(text, mode = 'furigana') {
  if (!text) return '';
  if (mode === 'kanji') return text.replace(BRACKET_FURIGANA_RE, '$1');
  if (mode === 'kana') return text.replace(BRACKET_FURIGANA_RE, '$2');
  return text.replace(BRACKET_FURIGANA_RE, '<ruby>$1<rt>$2</rt></ruby>');
}

/**
 * Parses Anki exported text/CSV/TSV respecting multiline quoted fields.
 */
export function parseAnkiText(text) {
  if (!text || typeof text !== 'string') return [];

  let currentDeck = 'Default';
  let separator = '\t';

  // Strip header directive lines before RFC-4180 record parsing
  const rawLines = text.replace(/^\uFEFF/, '').split(/\r?\n/);
  const dataLines = [];
  let inHeader = true;

  for (const line of rawLines) {
    const trimmed = line.trim();
    if (inHeader && trimmed.startsWith('#')) {
      const lower = trimmed.toLowerCase();
      if (lower.startsWith('#separator:')) {
        const sepValue = trimmed.slice(11).trim().toLowerCase();
        if (sepValue === 'tab' || sepValue === '\t') separator = '\t';
        else if (sepValue === 'comma' || sepValue === ',') separator = ',';
        else if (sepValue === 'semicolon' || sepValue === ';') separator = ';';
        else if (sepValue === 'pipe' || sepValue === '|') separator = '|';
        else if (sepValue.length === 1) separator = sepValue;
      } else if (lower.startsWith('#deck:')) {
        currentDeck = trimmed.slice(6).trim() || 'Default';
      }
      continue;
    }
    if (trimmed) inHeader = false;
    dataLines.push(line);
  }

  const rows = parseDelimitedRecords(dataLines.join('\n'), separator);
  const finalCards = [];

  for (const fields of rows) {
    if (fields.length < 2) continue;

    const rawFront = fields[0] || '';
    const rawBack = fields[1] || '';
    const rawSub = fields[2] || '';
    const customDeck = fields[3]?.trim() || currentDeck;
    const rawDesc = fields[4] || '';

    const { folder, deck } = normalizeAnkiDeck(customDeck);

    let front = cleanHtmlTags(convertBracketFurigana(rawFront, 'kanji'));
    let sub = cleanHtmlTags(rawSub);

    // Extract kana reading automatically if front used bracket furigana and no explicit reading was given
    BRACKET_FURIGANA_RE.lastIndex = 0;
    if (!sub && BRACKET_FURIGANA_RE.test(rawFront)) {
      BRACKET_FURIGANA_RE.lastIndex = 0;
      sub = cleanHtmlTags(convertBracketFurigana(rawFront, 'kana'));
    }

    // Legacy pipe shorthand (漢字|かんじ) when not using cloze syntax
    if (front.includes('|') && !front.includes('{{c')) {
      const [stem, reading] = front.split('|');
      front = stem.trim();
      if (!sub && reading) sub = reading.trim();
    }

    const baseCard = {
      front,
      back: cleanHtmlTags(convertBracketFurigana(rawBack, 'furigana')),
      sub: sub || undefined,
      description: cleanHtmlTags(convertBracketFurigana(rawDesc, 'furigana')) || undefined,
      folder: folder || undefined,
      deck: deck || 'Default'
    };

    if (!baseCard.front && !baseCard.back) continue;
    finalCards.push(...expandClozeCards(baseCard));
  }

  return finalCards;
}

export function normalizeAnkiDeck(deckName) {
  if (!deckName) return { folder: undefined, deck: 'Default' };
  const delimiter = deckName.includes('::') ? '::' : deckName.includes(' / ') ? ' / ' : null;
  if (!delimiter) return { folder: undefined, deck: deckName.trim() || 'Default' };

  const parts = deckName.split(delimiter).map(p => p.trim()).filter(Boolean);
  if (parts.length > 1) {
    return { folder: parts[0], deck: parts.slice(1).join(' / ') };
  }
  return { folder: undefined, deck: parts[0] || 'Default' };
}

export function expandClozeCards(card) {
  const clozeRegex = /\{\{c(\d+)::(.*?)\}\}/gi;
  const matches = [...String(card.front || '').matchAll(clozeRegex)];
  if (!matches.length) return [card];

  const sortedIndices = [...new Set(matches.map(m => parseInt(m[1], 10)))].sort((a, b) => a - b);
  return sortedIndices.map(targetIdx => {
    const frontText = card.front.replace(clozeRegex, (_match, idxStr, content) => {
      const idx = parseInt(idxStr, 10);
      const [answer, hint] = content.split('::');
      if (idx === targetIdx) return hint ? `[ ${hint} ]` : '[ ... ]';
      return answer;
    });

    const backText = card.front.replace(clozeRegex, (_match, idxStr, content) => {
      const idx = parseInt(idxStr, 10);
      const [answer] = content.split('::');
      return idx === targetIdx ? `[ ${answer} ]` : answer;
    });

    const combinedBack = card.back ? `${backText}<br><br>${card.back}` : backText;
    return {
      ...card,
      front: frontText.trim(),
      back: combinedBack.trim(),
      sub: card.sub ? `${card.sub} (c${targetIdx})` : undefined
    };
  });
}

function applyTemplateFilters(rawValue, filterChain) {
  let value = String(rawValue || '');
  const filters = filterChain.split(':').map(f => f.trim().toLowerCase()).filter(Boolean);

  for (const filter of filters) {
    if (filter === 'furigana') value = convertBracketFurigana(value, 'furigana');
    else if (filter === 'kanji') value = convertBracketFurigana(value, 'kanji');
    else if (filter === 'kana') value = convertBracketFurigana(value, 'kana');
    else if (filter === 'text') value = value.replace(/<[^>]*>/g, '');
  }
  return value;
}

function renderAnkiTemplate(templateStr, values, frontSide = '') {
  let output = String(templateStr || '');

  // Resolve nested Mustache conditionals ({{#Field}}...{{/Field}}, {{^Field}}...{{/Field}})
  const condRegex = /\{\{([#^])([^}]+)\}\}((?:(?!\{\{[#^]).)*?)\{\{\/\2\}\}/gs;
  for (let pass = 0; pass < 5; pass++) {
    const next = output.replace(condRegex, (_all, kind, name, content) => {
      const hasValue = Boolean(String(values[name.trim()] || '').trim());
      return (kind === '#') === hasValue ? content : '';
    });
    if (next === output) break;
    output = next;
  }

  output = output.replace(/\{\{FrontSide\}\}/g, frontSide);
  output = output.replace(/\{\{((?:[^}:]+:)*)([^}]+)\}\}/g, (_match, filters, name) => {
    const raw = values[name.trim()] || '';
    return filters ? applyTemplateFilters(raw, filters) : raw;
  });

  return cleanHtmlTags(output);
}

function parseAnkiDatabase(bytes, SQL) {
  const database = new SQL.Database(bytes);
  try {
    const collection = database.exec('SELECT decks, models FROM col LIMIT 1')[0];
    if (!collection?.values.length) throw new Error('Anki database is missing collection metadata.');

    const [decksJSON, modelsJSON] = collection.values[0];
    const decks = JSON.parse(decksJSON);
    const models = JSON.parse(modelsJSON);

    const records = database.exec(
      'SELECT notes.id, notes.mid, notes.flds, cards.did, cards.ord FROM notes JOIN cards ON cards.nid = notes.id ORDER BY cards.id'
    )[0];
    if (!records?.values.length) throw new Error('No cards found in the Anki package.');

    const result = [];
    for (const [, modelId, rawFields, deckId, ordinal] of records.values) {
      const model = models[String(modelId)];
      const rawDeck = decks[String(deckId)]?.name;
      if (!model || !rawDeck) {
        throw new Error('Unsupported Anki metadata. Export with older-version compatibility or use text export.');
      }

      const fields = String(rawFields).split('\x1f');
      const { folder, deck } = normalizeAnkiDeck(rawDeck);

      if (model.type === 1) {
        const source = {
          front: cleanHtmlTags(fields[0] || ''),
          back: cleanHtmlTags(fields[1] || ''),
          folder,
          deck
        };
        const expanded = expandClozeCards(source);
        const indices = [...new Set([...source.front.matchAll(/\{\{c(\d+)::/gi)].map(m => Number(m[1])))].sort(
          (a, b) => a - b
        );
        const selected = expanded[indices.indexOf(Number(ordinal) + 1)];
        if (selected) result.push(selected);
      } else {
        const template = model.tmpls?.find(item => Number(item.ord) === Number(ordinal));
        if (!template) throw new Error('Anki card template is missing.');

        const values = Object.fromEntries((model.flds || []).map((field, idx) => [field.name, fields[idx] || '']));
        const front = renderAnkiTemplate(template.qfmt, values);
        const back = renderAnkiTemplate(template.afmt, values, front);
        if (!front && !back) continue;
        result.push({ front, back, folder, deck });
      }
    }

    if (!result.length) throw new Error('No supported cards found in this package.');
    return result;
  } finally {
    database.close();
  }
}

/**
 * RFC-4180 compliant delimiter parser supporting escaped quotes ("") and multiline quoted fields.
 */
function parseDelimitedRecords(input, sep) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    const next = input[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i += 1;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else if (ch === '"' && field.length === 0) {
      inQuotes = true;
    } else if (ch === sep) {
      row.push(field.trim());
      field = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && next === '\n') i += 1;
      row.push(field.trim());
      if (row.some(cell => cell.length > 0)) rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field.trim());
    if (row.some(cell => cell.length > 0)) rows.push(row);
  }

  return rows;
}

/**
 * Strict allowlist HTML sanitizer for Anki card content.
 * Preserves safe inline formatting & <ruby>/<rt> furigana, strips all attributes and scripts,
 * and intentionally keeps &lt;/&gt; escaped to prevent XSS resurrection.
 */
export function cleanHtmlTags(html) {
  if (!html) return '';

  const stripped = String(html)
    // Remove Anki media tags & dangerous element blocks
    .replace(/\[sound:[^\]]+\]/gi, '')
    .replace(/<(script|style|iframe|object|embed)\b[^>]*>[\s\S]*?<\/\1>/gi, '')
    // Normalize block breaks to <br>
    .replace(/<br\s*\/?>/gi, '<br>')
    .replace(/<\/(div|p|li|tr|h[1-6])>/gi, '<br>')
    // Strip disallowed tags and ALL attributes from allowed tags
    .replace(/<\/?([a-z][a-z0-9]*)\b[^>]*>/gi, (match, rawTag) => {
      const tag = rawTag.toLowerCase();
      if (!ALLOWED_TAGS.has(tag)) return '';
      if (tag === 'br') return '<br>';
      const isClosing = match.startsWith('</');
      return isClosing ? `</${tag}>` : `<${tag}>`;
    })
    // Decode only safe typographic entities (NEVER &lt; or &gt;)
    .replace(/&nbsp;/gi, ' ')
    .replace(/&quot;/gi, '"')
    .replace(/&#0?39;/gi, "'")
    .replace(/&mdash;/gi, '—')
    .replace(/&ndash;/gi, '–')
    .replace(/&amp;/gi, '&')
    // Collapse excess line breaks
    .replace(/(<br>\s*){3,}/gi, '<br><br>')
    .replace(/^(<br>)+|(<br>)+$/gi, '')
    .trim();

  return stripped;
}
