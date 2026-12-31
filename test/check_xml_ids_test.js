'use strict';

const assert = require('node:assert');
const { spawnSync } = require('node:child_process');
const path = require('node:path');
const test = require('node:test');

const root = path.join(__dirname, '..');
const gruntBin = path.join(root, 'node_modules', 'grunt', 'bin', 'grunt');

// Run a check_xml_ids target from the Gruntfile in a separate process, as failing targets abort grunt.
function run(target, ...options) {
  return spawnSync(process.execPath, [gruntBin, '--no-color', ...options, 'check_xml_ids:' + target], {
    cwd: root,
    encoding: 'utf8'
  });
}

function assertFails(target, message) {
  const result = run(target);

  assert.notStrictEqual(result.status, 0, result.stdout);
  assert.ok(result.stdout.includes(message), result.stdout);
}

test('passes when all files contain the same ids', () => {
  const result = run('equal_files');

  assert.strictEqual(result.status, 0, result.stdout);
  assert.ok(result.stdout.includes('File "test/fixtures/same10-1.xml" contains all ids'), result.stdout);
  assert.ok(result.stdout.includes('File "test/fixtures/same10-2.xml" contains all ids'), result.stdout);
});

test('fails when a file is missing one id', () => {
  assertFails('missing_one', 'File "test/fixtures/same10-missing-one.xml" is missing 1 id: "Seven"');
});

test('fails when a file is missing two ids', () => {
  assertFails('missing_two', 'File "test/fixtures/same10-missing-two.xml" is missing 2 ids: ');
});

test('fails when another file has one extra id', () => {
  assertFails('plus_one', 'File "test/fixtures/same10-1.xml" is missing 1 id: "Eleven"');
});

test('fails when another file has two extra ids', () => {
  assertFails('plus_two', 'File "test/fixtures/same10-1.xml" is missing 2 ids: "Eleven", "Twelve"');
});

test('fails when a file cannot be parsed', () => {
  assertFails('invalid_xml', 'File "test/fixtures/invalid/unclosed-tag.xml" could not be parsed: ');
});

test('skips a file that cannot be parsed when using --force', () => {
  const result = run('invalid_xml', '--force');

  assert.strictEqual(result.status, 0, result.stdout);
  assert.ok(result.stdout.includes('unclosed-tag.xml" could not be parsed: '), result.stdout);
  assert.ok(result.stdout.includes('File "test/fixtures/same10-1.xml" contains all ids'), result.stdout);
});
