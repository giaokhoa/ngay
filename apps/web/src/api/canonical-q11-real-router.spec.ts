import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import * as ts from 'typescript';

import { DANH_MUC_73_DUNG_SU_Q11 } from '../../../api/src/sources/hiep-ky-q11-73-sections';
import { DUONG_DAN } from '../routes';

const RENDERABLES = ['Component', 'element', 'lazy'] as const;
const NAV = new Set(['TRANG_CHU', 'LICH', 'LICH_NGAY', 'CHON_NGAY', 'TRA_CUU']);
const ROUTER_SOURCE = readFileSync(new URL('../router.tsx', import.meta.url), 'utf8');

interface RegisteredRoute {
  key: keyof typeof DUONG_DAN;
  renderer: 'Component' | 'element' | 'lazy';
  importedRenderers: readonly string[];
  lazyModule?: string;
}

/**
 * D9: Static-only validation of React Router's route.lazy API.
 * Verify the literal imported module and the actual named export on disk,
 * not just an unused import/route-key string. No arbitrary expressions,
 * path traversal, default-export guessing, or dynamic route names.
 */
function readLiteralLazyPage(expr: ts.Expression): { name: string; modulePath: string } {
  if (
    !ts.isArrowFunction(expr) ||
    !expr.modifiers?.some((modifier) => modifier.kind === ts.SyntaxKind.AsyncKeyword)
  )
    throw new Error('D6 lazy route must be an async arrow');
  const body = ts.isParenthesizedExpression(expr.body) ? expr.body.expression : expr.body;
  if (!ts.isObjectLiteralExpression(body) || body.properties.length !== 1)
    throw new Error('D6 lazy route must return one literal Component');
  const component = body.properties[0];
  if (
    !component ||
    !ts.isPropertyAssignment(component) ||
    !ts.isIdentifier(component.name) ||
    component.name.text !== 'Component' ||
    !ts.isPropertyAccessExpression(component.initializer)
  )
    throw new Error('D6 lazy route must export an exact Component');
  const access = component.initializer;
  if (
    !ts.isParenthesizedExpression(access.expression) ||
    !ts.isAwaitExpression(access.expression.expression)
  )
    throw new Error('D6 lazy route must await its module');
  const importCall = access.expression.expression.expression;
  if (
    !ts.isCallExpression(importCall) ||
    importCall.expression.kind !== ts.SyntaxKind.ImportKeyword ||
    importCall.arguments.length !== 1 ||
    !importCall.arguments[0] ||
    !ts.isStringLiteral(importCall.arguments[0])
  )
    throw new Error('D6 lazy route module path must be a string literal');
  const modulePath = importCall.arguments[0].text;
  if (!/^\.\/pages\/[a-z0-9-]+$/.test(modulePath))
    throw new Error('D6 lazy route module must be a safe local page path');
  const name = access.name.text;
  let source: string;
  try {
    source = readFileSync(new URL('../' + modulePath.slice(2) + '.tsx', import.meta.url), 'utf8');
  } catch {
    throw new Error('D6 lazy route module file does not exist: ' + modulePath);
  }
  const ast = ts.createSourceFile(
    modulePath + '.tsx',
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );
  const actualNamedExport = ast.statements.some(
    (statement) =>
      ts.isFunctionDeclaration(statement) &&
      statement.name?.text === name &&
      statement.modifiers?.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword),
  );
  if (!actualNamedExport)
    throw new Error(
      'D6 lazy route has no matching named function export: ' + modulePath + '.' + name,
    );
  return { name, modulePath };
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
    let lazyModule: string | undefined;
    if (renderer === 'lazy') {
      const literal = readLiteralLazyPage(render[0]!.initializer);
      names.push(literal.name);
      lazyModule = literal.modulePath;
    } else if (renderer === 'Component') {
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
    if (renderer !== 'lazy') {
      for (const name of names) {
        if (!importedComponents.has(name))
          throw new Error('D6 renderer not imported in router: ' + name);
      }
    }
    routes.push({ key, renderer, importedRenderers: names, ...(lazyModule ? { lazyModule } : {}) });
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
  it('all 38 source-linked Q11 legacy routes have a REAL entry and matching named module export', () => {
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
        expect(registered[0]?.renderer).toBe('lazy');
        expect(registered[0]?.importedRenderers).toHaveLength(1);
        expect(registered[0]?.lazyModule).toMatch(/^\.\/pages\/[a-z0-9-]+$/);
      }
    }
    for (const page of entries) {
      expect(DUONG_DAN[page.key]).toMatch(/^\//);
      expect(page.importedRenderers.length).toBeGreaterThan(0);
    }
  });

  it('D9 route splitting: all 38 actual Q11 legacy pages load by explicit named dynamic imports', () => {
    const entries = readRealRouter(ROUTER_SOURCE);
    const legacy = entries.filter((route) => !NAV.has(route.key));
    expect(legacy).toHaveLength(38);
    expect(legacy.filter((route) => route.renderer === 'lazy')).toHaveLength(38);
    expect(new Set(legacy.map((route) => route.lazyModule)).size).toBe(37);
    expect(legacy.filter((route) => route.lazyModule === './pages/earthwork-pages')).toHaveLength(
      2,
    );
    expect(ROUTER_SOURCE).not.toContain('import { TrangCuoiHoi } from');
    expect(ROUTER_SOURCE).not.toMatch(/import [^;]+ from ['"]\.\/pages\//);
    for (const route of entries.filter((x) => NAV.has(x.key))) {
      expect(route.renderer).toBe('lazy');
      expect(route.lazyModule).toMatch(/^\.\/pages\/[a-z0-9-]+$/);
    }
  });

  it('registers FIVE public navigation routes preserving J1/J2 source-only composition', () => {
    const routes = readRealRouter(ROUTER_SOURCE).filter((entry) => NAV.has(entry.key));
    expect(routes.map((r) => r.key)).toEqual([
      'TRANG_CHU',
      'LICH',
      'LICH_NGAY',
      'CHON_NGAY',
      'TRA_CUU',
    ]);
    expect(routes.map((r) => r.renderer)).toEqual(['lazy', 'lazy', 'lazy', 'lazy', 'lazy']);
    expect(routes.map((r) => r.lazyModule)).toEqual([
      './pages/public-calendar-page',
      './pages/public-calendar-page',
      './pages/public-calendar-page',
      './pages/chon-ngay-page',
      './pages/public-calendar-page',
    ]);
    expect(routes.find((r) => r.key === 'CHON_NGAY')).toMatchObject({
      renderer: 'lazy',
      importedRenderers: ['TrangChonNgay'],
      lazyModule: './pages/chon-ngay-page',
    });

    const wrapperText = readFileSync(
      new URL('../pages/chon-ngay-page.tsx', import.meta.url),
      'utf8',
    );
    const wrapperAst = ts.createSourceFile(
      'chon-ngay-page.tsx',
      wrapperText,
      ts.ScriptTarget.Latest,
      true,
      ts.ScriptKind.TSX,
    );
    const imports = wrapperAst.statements.filter(ts.isImportDeclaration);
    expect(imports.map((stmt) => (stmt.moduleSpecifier as ts.StringLiteral).text)).toEqual([
      './home-page',
      './public-calendar-page',
    ]);
    const wrapper = wrapperAst.statements.find(
      (stmt) => ts.isFunctionDeclaration(stmt) && stmt.name?.text === 'TrangChonNgay',
    );
    if (!wrapper || !ts.isFunctionDeclaration(wrapper)) throw new Error('D6 missing J1/J2 wrapper');
    const tags: string[] = [];
    const visit = (node: ts.Node): void => {
      if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) {
        if (!ts.isIdentifier(node.tagName)) throw new Error('D6 invalid selection JSX');
        tags.push(node.tagName.text);
      }
      ts.forEachChild(node, visit);
    };
    visit(wrapper);
    expect(tags).toEqual(['TrangChonNgayChuyenTiep', 'TrangChu']);
  });

  it('fails if a route is missing, duplicated, renamed to unknown code or imports are broken', () => {
    const replacements: readonly [string, string][] = [
      ['path: DUONG_DAN.CUOI_HOI,', 'path: DUONG_DAN.NHAP_HOC,'],
      ['path: DUONG_DAN.AN_TANG,', 'path: DUONG_DAN.ROUTE_FABRICATED,'],
      ["import('./pages/wedding-page')", "import('./pages/absent-route')"],
      ['.TrangCuoiHoi', '.TrangFakeCuoiHoi'],
      ['lazy: async () => ({ Component:', 'lazy: () => ({ Component:'],
      ['.TrangLichCongKhai', '.TrangUnknown'],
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
