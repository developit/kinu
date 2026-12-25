import ts from 'typescript';
import {readFileSync} from 'node:fs';

const {options, fileNames} = ts.parseJsonConfigFileContent(
  ts.readConfigFile('tsconfig.json', ts.sys.readFile).config,
  ts.sys,
  process.cwd(),
);
const entry = 'src/index.ts';
const globals = fileNames.filter((file) => file.endsWith('.d.ts'));
const program = ts.createProgram([entry, ...globals], options);
const checker = program.getTypeChecker();
const root = program.getSourceFile(entry);
const modules = new Map();

// Group by public re-export path, not by local declaration. For example,
// ComboboxOption is an alias of Item but belongs on the Combobox page.
for (const node of root.statements) {
  if (!ts.isExportDeclaration(node) || node.isTypeOnly) continue;
  const path = node.moduleSpecifier?.text;
  if (
    !node.exportClause &&
    !checker.getExportsOfModule(
      checker.getSymbolAtLocation(node.moduleSpecifier),
    ).length
  )
    continue;
  if (!path || !node.exportClause || !ts.isNamedExports(node.exportClause))
    throw Error('Expected explicit named exports in ' + node.getText());
  const folder = path.split('/').at(-1);
  const entries = modules.get(folder) ?? [];
  for (const spec of node.exportClause.elements) {
    if (spec.isTypeOnly) continue;
    const symbol = checker.getAliasedSymbol(
      checker.getSymbolAtLocation(spec.name),
    );
    entries.push({name: spec.name.text, symbol});
  }
  modules.set(folder, entries);
}

const tags = (symbol) => symbol.getJsDocTags(checker);
const deprecated = (symbol) =>
  tags(symbol).some((tag) => tag.name === 'deprecated');

function propInfo(prop) {
  const decl = prop.declarations?.find((d) =>
    /^(?:.*\/)?src\/components\//.test(d.getSourceFile().fileName),
  );
  if (!decl) return; // omit the shared HTML / Preact surface
  // Expand Kinu's literal unions but keep native attribute types compact.
  function display(node) {
    if (ts.isUnionTypeNode(node)) return node.types.map(display).join(' | ');
    if (ts.isTypeReferenceNode(node)) {
      const alias = checker.getSymbolAtLocation(node.typeName)
        ?.declarations?.[0];
      if (
        alias &&
        ts.isTypeAliasDeclaration(alias) &&
        ts.isUnionTypeNode(alias.type) &&
        alias.type.types.every(ts.isLiteralTypeNode)
      )
        return display(alias.type);
    }
    if (ts.isIndexedAccessTypeNode(node)) {
      const tag = ts.isTypeReferenceNode(node.objectType)
        ? checker.getSymbolAtLocation(node.objectType.typeName)
        : undefined;
      const intrinsic = tag?.declarations?.[0]?.type ?? node.objectType;
      const match = intrinsic
        .getText()
        .match(/^JSX\.IntrinsicElements\['(\w+)'\]$/);
      if (match) return 'native ' + match[1] + '.' + prop.name;
    }
    return node.getText().replace("BaseProps['children']", 'ComponentChildren');
  }
  const text = display(decl.type);
  const fallback = tags(prop).find((tag) => tag.name === 'default');
  return {
    name: prop.name + (prop.flags & ts.SymbolFlags.Optional ? '?' : ''),
    type: text,
    doc: ts
      .displayPartsToString(prop.getDocumentationComment(checker))
      .replace(/\s+/g, ' '),
    fallback: ts.displayPartsToString(fallback?.text),
  };
}

// Only describe DOM we can identify. A provider may render no element.
const wrappers = new Map();
for (const file of program.getSourceFiles()) {
  if (file.isDeclarationFile) continue;
  function index(node) {
    // The overlay factories in src/lib/overlay.tsx.
    if (ts.isCallExpression(node)) {
      const [, k, , tag] = node.arguments;
      const renders = {
        overlayRoot: k && ts.isStringLiteral(k) ? (node.arguments[2]?.text ?? 'span') : 'provider',
        commandChild: 'decorator',
        overlayContent: tag?.text ?? 'dialog',
      }[node.expression.getText()];
      const signature = renders && checker.getTypeAtLocation(node).getCallSignatures()[0];
      if (signature) wrappers.set(signature, renders);
    }
    if (
      ts.isCallExpression(node) &&
      node.expression.getText() === 'createSimpleComponent'
    ) {
      const tag = node.arguments[1];
      const signature = checker.getTypeAtLocation(node).getCallSignatures()[0];
      if (signature && tag && ts.isStringLiteral(tag))
        wrappers.set(signature, tag.text);
      else if (signature && tag && ts.isArrowFunction(tag)) {
        const body = ts.isParenthesizedExpression(tag.body)
          ? tag.body.expression
          : tag.body;
        if (
          ts.isConditionalExpression(body) &&
          ts.isPropertyAccessExpression(body.condition) &&
          ts.isStringLiteral(body.whenTrue) &&
          ts.isStringLiteral(body.whenFalse)
        ) {
          wrappers.set(signature, {
            tag: body.whenFalse.text,
            alternate: body.whenTrue.text,
            prop: body.condition.name.text,
          });
        }
      }
    }
    ts.forEachChild(node, index);
  }
  index(file);
}

function rendering(signature) {
  if (wrappers.has(signature)) return wrappers.get(signature);
  const decl = signature?.declaration;
  if (!decl || !ts.isFunctionDeclaration(decl)) return;
  function find(node) {
    if (
      ts.isCallExpression(node) &&
      node.expression.getText() === 'applyPropsToChildren'
    )
      return 'decorator';
    if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) {
      const tag = node.tagName.getText();
      if (/^[a-z]/.test(tag)) return tag;
      const child = checker
        .getTypeAtLocation(node.tagName)
        .getCallSignatures()[0];
      if (wrappers.has(child)) return wrappers.get(child);
    }
    return ts.forEachChild(node, find);
  }
  return (
    find(decl) ??
    (/\.Provider(?![\s\S]*\bh\()/.test(decl.getText()) ? 'provider' : undefined)
  );
}

export function apiFor(folder) {
  const entries = modules.get(folder);
  if (!entries) throw Error('Missing exports for ' + folder);
  const groups = new Map();
  function visit(name, symbol, ancestors = []) {
    const type = checker.getTypeOfSymbolAtLocation(symbol, root);
    if (ancestors.includes(type)) return;
    const signature = type.getCallSignatures()[0];
    const param = signature?.parameters[0];
    const props = param && checker.getTypeOfSymbolAtLocation(param, root);
    const key = signature ?? type;
    if (!groups.has(key)) {
      groups.set(key, {
        names: [],
        renders: rendering(signature),
        props: props
          ? (props.isIntersection() ? props.types : [props])
              .flatMap((t) => t.getProperties())
              .map(propInfo)
              .filter(Boolean)
          : [],
      });
    }
    groups.get(key).names.push({name, deprecated: deprecated(symbol)});
    if (!signature || deprecated(symbol)) return;
    for (const child of type.getProperties()) {
      if (
        checker.getTypeOfSymbolAtLocation(child, root).getCallSignatures()
          .length
      )
        visit(name + '.' + child.name, child, [...ancestors, type]);
    }
  }
  for (const {name, symbol} of entries) visit(name, symbol);
  return [...groups.values()];
}

export function checkCoverage(folders) {
  const documented = new Set(
    [...modules.values()].flat().map((item) => item.name),
  );
  for (const symbol of checker.getExportsOfModule(
    checker.getSymbolAtLocation(root),
  )) {
    const target =
      symbol.flags & ts.SymbolFlags.Alias
        ? checker.getAliasedSymbol(symbol)
        : symbol;
    if (target.flags & ts.SymbolFlags.Value && !documented.has(symbol.name))
      throw Error('Undocumented public value: ' + symbol.name);
  }
  for (const folder of modules.keys())
    if (!folders.has(folder)) throw Error('Undocumented exports in ' + folder);
}

export function example(usage) {
  const source = ts.createSourceFile(
    'example.tsx',
    usage,
    ts.ScriptTarget.Latest,
    true,
  );
  const names = new Set();
  function collect(node) {
    if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) {
      const name = node.tagName.getText().split('.')[0];
      if (/^[A-Z]/.test(name)) names.add(name);
    }
    ts.forEachChild(node, collect);
  }
  collect(source);
  return `import {${[...names].sort().join(', ')}} from 'kinu';\n\n${usage}`;
}

// Compile snippets as separate consumer modules, without sharing imports.
export function validate(markdown, published) {
  const files = new Map();
  const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
  const css = pkg.exports['./style.css'];
  if (!css) throw Error('Missing kinu/style.css export');
  if (published) readFileSync(css);
  files.set('style.d.ts', "declare module 'kinu/style.css';");
  for (const [slug, body] of markdown) {
    let i = 0;
    for (const [, code] of body.matchAll(/^```tsx\n([\s\S]*?)^```/gm))
      files.set(`docs-${slug}-${++i}.tsx`, code);
  }
  const config = {
    ...options,
    noUnusedLocals: false,
    noUncheckedSideEffectImports: published,
  };
  if (published) {
    config.paths = undefined;
    readFileSync('dist/index.d.ts');
  }
  const host = ts.createCompilerHost(config);
  const load = host.getSourceFile;
  host.getSourceFile = (file, ...args) =>
    files.has(file)
      ? ts.createSourceFile(file, files.get(file), config.target, true)
      : load(file, ...args);
  const test = ts.createProgram(
    [...files.keys(), ...(published ? [] : globals)],
    config,
    host,
  );
  const errors = ts.getPreEmitDiagnostics(test);
  if (errors.length) throw Error(ts.formatDiagnostics(errors, host));
  console.log(`Checked ${files.size - 1} TSX examples`);
}
