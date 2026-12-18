import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
const root = join(process.cwd(), 'src/skysygn');
function files(dir: string): string[] { return readdirSync(dir, {withFileTypes:true}).flatMap(e => e.isDirectory() ? files(join(dir,e.name)) : /\.tsx?$/.test(e.name) && !e.name.includes('.test.') ? [join(dir,e.name)] : []); }
const source = files(root).map(p => readFileSync(p,'utf8')).join('\n');
describe('SkySygn data isolation', () => {
  it('only targets sygn tables and the private skysygn-documents bucket', () => {
    const names = [...source.matchAll(/\.from\(['"]([^'"]+)['"]\)/g)].map(m => m[1]);
    expect(names).toContain('sygn_documents');
    expect(names).toContain('skysygn-documents');
    expect(names.every(n => n?.startsWith('sygn_') || n === 'skysygn-documents')).toBe(true);
  });
  it('only calls sygn RPCs', () => {
    const names = [...source.matchAll(/\.rpc\(['"]([^'"]+)['"]/g)].map(m => m[1]);
    expect(names).toContain('sygn_share_document');
    expect(names).toContain('sygn_complete_signature');
    expect(names.every(n => n?.startsWith('sygn_'))).toBe(true);
  });
  it('namespaces cache keys so another application cannot reuse private results', () => {
    const keys = [...source.matchAll(/queryKey:\s*\[\s*['"]([^'"]+)['"]/g)].map(m => m[1]);
    expect(keys.length).toBeGreaterThan(0);
    expect(keys.every(k => k?.startsWith('skysygn-'))).toBe(true);
  });
});
