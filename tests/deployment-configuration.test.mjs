import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

test('single authoritative Wrangler config and explicit main-only deployment',()=>{
  assert.ok(fs.existsSync('wrangler.jsonc'));
  for(const file of ['wrangler.toml','wrangler.json'])assert.equal(fs.existsSync(file),false,'Conflicting deployment config: '+file);
  const cfg=fs.readFileSync('wrangler.jsonc','utf8');
  assert.match(cfg,/"name"\s*:\s*"religion-knowledge"/);
  assert.match(cfg,/"command"\s*:\s*"npm run build:reader-site"/);
  assert.match(cfg,/"directory"\s*:\s*"\.\/dist\/reader-site"/);
  const deploy=fs.readFileSync('.github/workflows/deploy.yml','utf8');
  assert.match(deploy,/github\.event\.workflow_run\.head_branch == 'main'/);
  assert.match(deploy,/github\.event\.workflow_run\.event == 'push'/);
  assert.match(deploy,/command: deploy --config wrangler\.jsonc/);
  const version=deploy.match(/wranglerVersion: "(\d+\.\d+\.\d+)"/)?.[1];
  assert.ok(version,'Use a tested exact Wrangler version');
  const dry=fs.readFileSync('.github/workflows/validate-deployment-packaging.yml','utf8');
  assert.ok(dry.includes('wrangler@'+version+' -- wrangler deploy --config wrangler.jsonc --dry-run'));
  assert.doesNotMatch(dry,/secrets\.|CLOUDFLARE_API_TOKEN|CLOUDFLARE_ACCOUNT_ID|wrangler-action@/);
  const pkg=JSON.parse(fs.readFileSync('package.json','utf8'));
  assert.equal(pkg.scripts['deploy:reader-site'],'wrangler deploy --config wrangler.jsonc');
});
