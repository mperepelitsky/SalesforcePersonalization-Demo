/**
 * build-schema.js
 *
 * Merges all individual schema source files in schema/engagement/ and
 * schema/profile/ into a single schema/full-schema.json for upload to
 * Salesforce Data Cloud.
 *
 * Usage:
 *   node scripts/build-schema.js
 *
 * Output:
 *   schema/full-schema.json  (overwritten each run)
 */

const fs   = require('fs');
const path = require('path');

const ROOT       = path.resolve(__dirname, '..');
const ENGAGEMENT = path.join(ROOT, 'schema', 'engagement');
const PROFILE    = path.join(ROOT, 'schema', 'profile');
const OUTPUT     = path.join(ROOT, 'schema', 'full-schema.json');

function readSchemaDir(dir) {
  return fs.readdirSync(dir)
    .filter(f => f.endsWith('.json'))
    .sort()
    .flatMap(f => {
      const fullPath = path.join(dir, f);
      const content  = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
      if (!Array.isArray(content.records)) {
        throw new Error(`Expected "records" array in ${fullPath}`);
      }
      return content.records;
    });
}

const engagementRecords = readSchemaDir(ENGAGEMENT);
const profileRecords    = readSchemaDir(PROFILE);

const fullSchema = {
  records: [...engagementRecords, ...profileRecords]
};

fs.writeFileSync(OUTPUT, JSON.stringify(fullSchema, null, 2), 'utf8');

console.log(`✓ Merged ${engagementRecords.length} engagement + ${profileRecords.length} profile records`);
console.log(`✓ Written to: ${OUTPUT}`);
