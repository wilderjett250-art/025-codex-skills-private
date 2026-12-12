import fs from 'node:fs';
import path from 'node:path';
import { routeTask } from './route-core.mjs';
const readJson = (file) => JSON.parse(fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, ''));
try {
  const request = JSON.parse(fs.readFileSync(0, 'utf8').replace(/^\uFEFF/, ''));
  const discoveryPath = request.discoveryPath || path.join(path.dirname(request.catalogPath), 'discovery-profile.json');
  const discovery = fs.existsSync(discoveryPath) ? readJson(discoveryPath) : {};
  const result = routeTask(request.prompt, readJson(request.catalogPath), readJson(request.profilePath), request.limit,
    { discovery, primaryRuntimeUnavailable: request.primaryRuntimeUnavailable === true });
  process.stdout.write(JSON.stringify(result));
} catch (error) {
  process.stderr.write(`Skill routing failed: ${error.message}\n`);
  process.exitCode = 1;
}
