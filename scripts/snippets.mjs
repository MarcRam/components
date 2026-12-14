import { readFile, writeFile } from 'node:fs/promises';
import { parse } from 'parse5';
import highlight from 'highlight.js/lib/core';
import html from 'highlight.js/lib/languages/xml';
import javascript from 'highlight.js/lib/languages/javascript';
import css from 'highlight.js/lib/languages/css';

highlight.registerLanguage('html', html);
highlight.registerLanguage('javascript', javascript);
highlight.registerLanguage('css', css);

const file = new URL('../docs/index.html', import.meta.url);
const source = await readFile(file, 'utf8');
const document = parse(source, { sourceCodeLocationInfo: true });

function descendants(node, tag) {
  const children = node.childNodes ?? [];
  return children.flatMap((child) => [
    ...(child.tagName === tag ? [child] : []),
    ...descendants(child, tag),
  ]);
}

function contentRange(node) {
  const { startTag, endTag } = node.sourceCodeLocation;
  return [startTag.endOffset, endTag.startOffset];
}

function formatExample(section) {
  const samples = descendants(section, 'div').filter(({ attrs }) =>
    attrs.some(({ name, value }) => name === 'class' && value.split(/\s+/).includes('sample')),
  );
  const blocks = descendants(section, 'pre').flatMap((pre) => descendants(pre, 'code'));
  if (samples.length !== 1 || blocks.length !== 1) {
    throw new Error('Each section needs one .sample and one <pre><code> block.');
  }

  // Read source offsets so the HTML parser cannot consume shadow templates or rewrite the snippet.
  const [start, end] = contentRange(samples[0]);
  const markup = source.slice(start, end).trimEnd();
  const indent = markup.match(/^\n( +)/)?.[1] ?? '';
  const snippet = markup
    .split('\n')
    .map((line) => (line.startsWith(indent) ? line.slice(indent.length) : line))
    .join('\n')
    .trim();
  const { value } = highlight.highlight(snippet, { language: 'html' });
  const [from, to] = contentRange(blocks[0]);
  return { from, to, value };
}

const sections = descendants(document, 'section');
if (!sections.length) {
  throw new Error('No example sections found.');
}

const changes = sections.map(formatExample);

// Work backwards to keep all remaining source offsets valid.
const updated = changes
  .reverse()
  .reduce((page, { from, to, value }) => page.slice(0, from) + value + page.slice(to), source);

if (source !== updated) {
  if (!process.argv.includes('--write')) {
    throw new Error('The displayed snippets are stale. Run npm run format.');
  }
  await writeFile(file, updated);
}
console.log(`Checked ${sections.length} HTML snippets.`);
