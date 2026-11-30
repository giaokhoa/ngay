import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import * as ts from 'typescript';

import { DANH_MUC_73_DUNG_SU_Q11 } from '../../../api/src/sources/hiep-ky-q11-73-sections';
import { DUONG_DAN } from '../routes';

const RENDERABLES = ['Component', 'element'] as const;
const NAV = new Set(['TRANG_CHU', 'LICH', 'LICH_NGAY', 'CHON_NGAY', 'TRA_CUU']);
const ROUTER_SOURCE = readFileSync(new URL('../router.tsx', import.meta.url), 'utf8');

interface RegisteredRoute {
  key: keyof typeof DUONG_DAN;
  renderer: 'Component' | 'element';
  importedRenderers: readonly string[];
}

/**
 * Parse the ACTUAL createBrowserRouter([...]) implementation. A key in
 * routes.ts alone is not proof that the browser can navigate to that page.
 * This guard checks the real AST as well as component imports; it is test-only
 * and is never bundled into the production browser or its date evaluator.
 */
function readRealRouter(sourceText: string): RegisteredRoute[] {
  const file = ts.createSourceFile(
    'router.tsx',
    sourceText,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );
  const calls: ts.CallExpression[] = [];
  const importedComponents = new Set<string>();
  for (const statement of file.statements) {
    if (!ts.isImportDeclaration(statement)) continue;
    const named = statement.importClause?.namedBindings;
    if (named && ts.isNamedImports(named)) {
      for (const item of named.elements) importedComponents.add(item.name.text);
    }
  }
  function scan(node: ts.Node): void {
    if (
      ts.isCallExpression(node) &&
      ts.isIdentifier(node.expression) &&
      node.expression.text === 'createBrowserRouter'
    ) {
      calls.push(node);
    }
    ts.forEachChild(node, scan);
  }
  scan(file);
  if (
    calls.length !== 1 ||
    !calls[0]!.arguments[0] ||
    !ts.isArrayLiteralExpression(calls[0]!.arguments[0])
  )
    throw new Error('D6 actual router must contain exactly one static createBrowserRouter array');

  const paths = (calls[0]!.arguments[0] as ts.ArrayLiteralExpression).elements;
  const routes: RegisteredRoute[] = [];
  for (const entry of paths) {
    if (!ts.isObjectLiteralExpression(entry)) throw new Error('D6 route is not an object literal');
    const props = entry.properties.filter(ts.isPropertyAssignment);
    const pathProps = props.filter((p) => ts.isIdentifier(p.name) && p.name.text === 'path');
    if (pathProps.length !== 1) throw new Error('D6 missing/duplicate path property');
    const path = pathProps[0]!.initializer;
    if (
      !ts.isPropertyAccessExpression(path) ||
      !ts.isIdentifier(path.expression) ||
      path.expression.text !== 'DUONG_DAN' ||
      !(path.name.text in DUONG_DAN)
    )
      throw new Error('D6 route path is not a registered DUONG_DAN key');
    const key = path.name.text as keyof typeof DUONG_DAN;
    const render = props.filter(
      (p) =>
        ts.isIdentifier(p.name) &&
        RENDERABLES.includes(p.name.text as (typeof RENDERABLES)[number]),
    );
    if (render.length !== 1) throw new Error('D6 route has missing or ambiguous renderer: ' + key);
    const renderer = (render[0]!.name as ts.Identifier).text as RegisteredRoute['renderer'];
    const names: string[] = [];
    if (renderer === 'Component') {
      const value = render[0]!.initializer;
      if (!ts.isIdentifier(value))
        throw new Error('D6 component route must reference an imported component');
      names.push(value.text);
    } else {
      ts.forEachChild(render[0]!.initializer, function inspect(node: ts.Node): void {
        if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) {
          if (!ts.isIdentifier(node.tagName)) throw new Error('D6 unsupported JSX route renderer');
          names.push(node.tagName.text);
        }
        ts.forEachChild(node, inspect);
      });
      if (!names.length) throw new Error('D6 JSX route without rendered components: ' + key);
    }
    for (const name of names) {
      if (!importedComponents.has(name))
        throw new Error('D6 renderer not imported in router: ' + name);
    }
    routes.push({ key, renderer, importedRenderers: names });
  }
  const uniqueKeys = new Set(routes.map((r) => r.key));
  const expectedKeys = Object.keys(DUONG_DAN);
  if (
    routes.length !== expectedKeys.length ||
    uniqueKeys.size !== routes.length ||
    expectedKeys.some((key) => !uniqueKeys.has(key as keyof typeof DUONG_DAN))
  )
    throw new Error('D6 actual router is missing, duplicate or mismatched with DUONG_DAN');
  return routes;
}

describe('D6 actual registered browser routes, real Q11 backend registry and import safety', () => {
  it('all 38 source-linked Q11 legacy routes have one REAL browser entry with a named imported renderer', () => {
    const entries = readRealRouter(ROUTER_SOURCE);
    expect(entries).toHaveLength(43);
    const legacy = entries.filter((route) => !NAV.has(route.key));
    expect(legacy).toHaveLength(38);
    expect(DANH_MUC_73_DUNG_SU_Q11).toHaveLength(73);
    expect(DANH_MUC_73_DUNG_SU_Q11.filter((row) => row.coVerticalHienTai)).toHaveLength(38);
    expect(DANH_MUC_73_DUNG_SU_Q11.filter((row) => !row.coVerticalHienTai)).toHaveLength(35);
    for (const source of DANH_MUC_73_DUNG_SU_Q11) {
      const registered = legacy.filter((entry) => entry.key === source.maVerticalHienTai);
      expect(registered).toHaveLength(source.coVerticalHienTai ? 1 : 0);
      if (source.coVerticalHienTai) {
        expect(registered[0]?.renderer).toBe('Component');
        expect(registered[0]?.importedRenderers).toHaveLength(1);
      }
    }
    for (const page of entries) {
      expect(DUONG_DAN[page.key]).toMatch(/^\//);
      expect(page.importedRenderers.length).toBeGreaterThan(0);
    }
  });

  it('registers the FIVE public navigation routes, including the nested shared J1/J2 selection UI', () => {
    const routes = readRealRouter(ROUTER_SOURCE).filter((entry) => NAV.has(entry.key));
    expect(routes.map((r) => r.key)).toEqual([
      'TRANG_CHU',
      'LICH',
      'LICH_NGAY',
      'CHON_NGAY',
      'TRA_CUU',
    ]);
    expect(routes.find((r) => r.key === 'CHON_NGAY')).toMatchObject({
      renderer: 'element',
      importedRenderers: ['TrangChonNgayChuyenTiep', 'TrangChu'],
    });
  });

  it('fails if a route is missing, duplicated, renamed to unknown code or imports are broken', () => {
    const replacements: readonly [string, string][] = [
      ['path: DUONG_DAN.CUOI_HOI,', 'path: DUONG_DAN.NHAP_HOC,'],
      ['path: DUONG_DAN.AN_TANG,', 'path: DUONG_DAN.ROUTE_FABRICATED,'],
      ['Component: TrangKhaiTruong,', 'Component: TrangUnknown,'],
      ['Component: TrangCuoiHoi,', 'element: undefined,'],
      ['path: DUONG_DAN.LICH,', 'id: DUONG_DAN.LICH,'],
    ];
    for (const [oldText, replacement] of replacements) {
      expect(ROUTER_SOURCE.includes(oldText)).toBe(true);
      expect(() => readRealRouter(ROUTER_SOURCE.replace(oldText, replacement))).toThrow(/D6/);
    }
  });

  it('does not confuse source-only headings with registered routes, even if the catalog changes order', () => {
    const routes = new Set(readRealRouter(ROUTER_SOURCE).map((item) => item.key));
    expect(DANH_MUC_73_DUNG_SU_Q11.map((row) => row.maMucNguon)).toEqual(
      Array.from({ length: 73 }, (_, index) => 'Q11:SECTION_' + String(index + 1).padStart(2, '0')),
    );
    for (const source of DANH_MUC_73_DUNG_SU_Q11.filter((row) => !row.coVerticalHienTai)) {
      expect(source.maVerticalHienTai).toBeUndefined();
      expect(routes.has(source.maMucNguon as keyof typeof DUONG_DAN)).toBe(false);
    }
  });
});
