const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const walk = dir => fs.readdirSync(dir, {withFileTypes: true}).flatMap(e => e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]);
test('All source JavaScript parses as modules', async () => {
  const babel = await import('@babel/core');
  for (const file of walk(path.join(root, 'src/assets/js')).filter(f => f.endsWith('.js'))) {
    assert.doesNotThrow(() => babel.parseSync(fs.readFileSync(file, 'utf8'), {sourceType: 'module', configFile: false, babelrc: false}), file);
  }
});
test('Theme configuration and locales are valid JSON', () => {
  for (const file of [path.join(root, 'twilight.json'), path.join(root, 'package.json'), ...walk(path.join(root, 'src/locales'))]) {
    assert.doesNotThrow(() => JSON.parse(fs.readFileSync(file, 'utf8')), file);
  }
});
test('Generated JavaScript and CSS are syntactically valid', () => {
  for (const file of walk(path.join(root, 'public')).filter(f => f.endsWith('.js'))) {
    assert.doesNotThrow(() => new vm.Script(fs.readFileSync(file, 'utf8'), {filename: file}));
  }
  const postcss = require('postcss');
  assert.doesNotThrow(() => postcss.parse(fs.readFileSync(path.join(root, 'public/app.css'), 'utf8')));
});
test('Twig block structure is balanced (not a runtime compiler)', () => {
  const opens = new Set(['if', 'for', 'block', 'macro', 'embed', 'with', 'apply', 'autoescape', 'verbatim']);
  for (const file of walk(path.join(root, 'src/views')).filter(f => f.endsWith('.twig'))) {
    const source = fs.readFileSync(file, 'utf8').replace(/\{#[\s\S]*?#\}/g, ''); const stack = [];
    for (const [, tag, body] of source.matchAll(/\{%\s*(\w+)([\s\S]*?)%\}/g)) {
      if (opens.has(tag) || (tag === 'set' && !body.includes('='))) stack.push(tag);
      else if (tag.startsWith('end')) assert.equal(stack.pop(), tag.slice(3), file);
    }
    assert.deepEqual(stack, [], file);
  }
});
