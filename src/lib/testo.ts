/**
 * Testo con formattazione semplice delle schede (campo "descrizione").
 *
 * Il pannello salva Markdown semplice; chi incolla a mano può usare anche i tag <b>, <strong>,
 * <i>, <em>, <br>. Qui si accetta solo questo: paragrafi (riga vuota), a capo (riga singola),
 * elenchi puntati (-, *, •) e numerati (1. o 1)), **grassetto**, *corsivo*.
 * Tutto il resto viene mostrato come testo, quindi non si può inserire HTML arbitrario.
 */
const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Toglie i tag di un tipo se aperture e chiusure non tornano, per non lasciare HTML rotto */
function bilancia(s: string, tag: string): string {
  const aperti = (s.match(new RegExp(`<${tag}>`, 'g')) ?? []).length;
  const chiusi = (s.match(new RegExp(`</${tag}>`, 'g')) ?? []).length;
  return aperti === chiusi ? s : s.replace(new RegExp(`</?${tag}>`, 'g'), '');
}

function inline(raw: string): string {
  let s = escape(raw);
  // tag HTML ammessi, scritti a mano (non quelli preceduti da \, che il Markdown considera testo)
  s = s.replace(/(?<!\\)&lt;(\/?)(b|strong)\s*(?<!\\)&gt;/gi, '<$1strong>').replace(/(?<!\\)&lt;(\/?)(i|em)\s*(?<!\\)&gt;/gi, '<$1em>');
  s = s.replace(/(?<!\\)&lt;br\s*\/?(?<!\\)&gt;/gi, '<br>');
  // escape del Markdown: \- \* \&lt; ecc. diventano il carattere stesso
  s = s.replace(/\\(&lt;|&gt;|&amp;)/g, '$1').replace(/\\([\\`*_{}\[\]()#+\-.!|~])/g, '\u0000$1');
  // Markdown: **grassetto** e *corsivo* (i caratteri con escape, marcati con \0, non contano)
  s = s.replace(/\*\*(?=\S)([\s\S]*?\S)\*\*/g, '<strong>$1</strong>').replace(/__(?=\S)([\s\S]*?\S)__/g, '<strong>$1</strong>');
  s = s.replace(/(^|[^*\u0000])\*(?=\S)([^*]*?[^\s\u0000])\*/g, '$1<em>$2</em>');
  s = s.replace(/\u0000/g, '');
  s = bilancia(bilancia(s, 'strong'), 'em');
  return s.replace(/<strong>\s+/g, '<strong>').replace(/\s+<\/strong>/g, '</strong>');
}

const PUNTO = /^\s*(?:[-*•])\s+(.*)$/;
const NUMERO = /^\s*\d+[.)]\s+(.*)$/;

/** HTML sicuro della descrizione */
export function testoRicco(md?: string): string {
  if (!md?.trim()) return '';
  const out: string[] = [];
  for (const blocco of md.replace(/\r\n?/g, '\n').trim().split(/\n\s*\n/)) {
    let testo: string[] = [];
    let lista: { tipo: 'ul' | 'ol'; voci: string[] } | null = null;
    const chiudiTesto = () => { if (testo.length) out.push(`<p>${testo.map(inline).join('<br>')}</p>`); testo = []; };
    const chiudiLista = () => { if (lista) out.push(`<${lista.tipo}>${lista.voci.map((v) => `<li>${inline(v)}</li>`).join('')}</${lista.tipo}>`); lista = null; };
    for (const riga of blocco.split('\n')) {
      const p = riga.match(PUNTO), n = riga.match(NUMERO);
      const tipo = p ? 'ul' : n ? 'ol' : null;
      if (tipo) {
        chiudiTesto();
        if (lista && lista.tipo !== tipo) chiudiLista();
        lista ??= { tipo, voci: [] };
        lista.voci.push((p ?? n)![1]);
      } else if (riga.trim()) {
        chiudiLista();
        testo.push(riga.trim());
      }
    }
    chiudiTesto();
    chiudiLista();
  }
  return out.join('\n');
}

/** Solo testo, per title, description e dati strutturati */
export function testoSemplice(md?: string): string {
  if (!md?.trim()) return '';
  return md
    .replace(/\\([\\`*_{}\[\]()#+\-.!<>|~])/g, '$1')
    .replace(/<br\s*\/?>/gi, ' ').replace(/<\/?(b|strong|i|em)\s*>/gi, '')
    .replace(/\*\*|__/g, '').replace(/(^|\s)\*(\S)/g, '$1$2').replace(/(\S)\*(\s|$)/g, '$1$2')
    .split('\n').map((r) => r.replace(PUNTO, '$1').replace(NUMERO, '$1').trim()).filter(Boolean)
    .map((r) => (/[.:;!?]$/.test(r) ? r : `${r}.`)).join(' ')
    .replace(/\s+/g, ' ').trim();
}
