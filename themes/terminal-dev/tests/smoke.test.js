import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import { execFileSync } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../../', import.meta.url));

test('Hugo publishes searchable writing, keeps drafts private and escapes note titles once', t => {
  const temp = mkdtempSync(join(tmpdir(), 'writing-test-'));
  t.after(() => rmSync(temp, { recursive: true, force: true }));
  const content = join(temp, 'content');
  cpSync(join(root, 'content'), content, { recursive: true });
  writeFileSync(join(content, 'notes/test.md'), '---\ndate: 2026-01-03\n---\nTools & terminals');
  writeFileSync(join(content, 'posts/test.md'), '---\ntitle: Test post\ndate: 2026-01-03\n---\nSearchable phrase');
  writeFileSync(join(content, 'posts/private.md'), '---\ntitle: Hidden draft\ndraft: true\n---\nDraft');
  execFileSync('hugo', ['--contentDir', content, '--destination', join(temp, 'site'), '--minify'], { cwd: root });
  const read = path => readFileSync(join(temp, 'site', path), 'utf8');
  const index = JSON.parse(read('index.json'));
  assert.ok(index.some(item => item.title === 'Tools & terminals'));
  assert.ok(index.some(item => item.url === '/posts/test/' && item.text.includes('Searchable phrase')));
  assert.ok(!index.some(item => item.title === 'Hidden draft'));
  assert.match(read('notes/index.xml'), /<title>Tools &amp; terminals<\/title>/);
  assert.match(read('notes/test/index.html'), /<title>Tools &(?:amp;)? terminals /);
  assert.match(read('posts/index.html'), /href="?\/notes\//);
  assert.match(read('posts/test/index.html'), /data-reader/);
  assert.match(read('index.xml'), /<title>Test post<\/title>/);
  assert.doesNotMatch(read('index.xml'), /<title>(About|Contact|Lab|Hidden draft)<\/title>/);
  assert.match(read('series/my-setup/index.xml'), /\/series\/my-setup\/01-/);
});
