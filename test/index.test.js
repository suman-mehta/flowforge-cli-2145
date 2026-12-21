import test from 'node:test';
import assert from 'node:assert/strict';
import { writeFile, readFile, rm, mkdtemp } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import os from 'node:os';
import path from 'node:path';

const CLI_PATH = path.resolve('src', 'index.js');

test('flowforge init creates a valid project scaffold', async (t) => {
  const tmpDir = await mkdtemp(path.join(os.tmpdir(), 'flowforge-test-'));
  const projectName = 'sampleproj';

  const result = spawnSync('node', [CLI_PATH, 'init', projectName], {
    cwd: tmpDir,
    stdio: 'pipe',
    encoding: 'utf-8'
  });

  assert.equal(result.status, 0, 'CLI should exit with code 0');
  const projectPath = path.resolve(tmpDir, projectName);
  const pkgPath = path.join(projectPath, 'package.json');
  const indexPath = path.join(projectPath, 'index.js');

  const pkgContent = await readFile(pkgPath, 'utf-8');
  const pkg = JSON.parse(pkgContent);
  assert.equal(pkg.name, projectName, 'package.json name should match project name');

  const indexContent = await readFile(indexPath, 'utf-8');
  assert.ok(indexContent.includes('console.log'), 'index.js should contain starter code');

  // Cleanup
  await rm(tmpDir, { recursive: true, force: true });
});
