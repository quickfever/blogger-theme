import { DOMParser } from '@xmldom/xmldom';
import { SAMPLE_BLOG, SAMPLE_POSTS, getPopularPosts } from './sample-data.js';

const VOID_ELEMENTS = new Set([
  'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link',
  'meta', 'param', 'source', 'track', 'wbr',
  'circle', 'ellipse', 'line', 'path', 'polygon', 'polyline', 'rect', 'stop',
]);

const RAW_HTML_PATHS = new Set(['data:post.body', 'data:comment.body']);

const NODE_TYPE = {
  ELEMENT: 1,
  TEXT: 3,
  CDATA: 4,
  COMMENT: 8,
};

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeAttr(value) {
  return escapeHtml(value).replace(/"/g, '&quot;');
}

function tokenizeExpr(expr) {
  const tokens = [];
  let i = 0;
  const s = expr.trim();

  while (i < s.length) {
    const ch = s[i];
    if (/\s/.test(ch)) {
      i++;
      continue;
    }
    if (ch === '(' || ch === ')') {
      tokens.push({ type: ch, value: ch });
      i++;
      continue;
    }
    if (ch === '"' || ch === "'") {
      const quote = ch;
      let j = i + 1;
      let str = '';
      while (j < s.length && s[j] !== quote) {
        if (s[j] === '\\' && j + 1 < s.length) {
          str += s[j + 1];
          j += 2;
        } else {
          str += s[j];
          j++;
        }
      }
      tokens.push({ type: 'STRING', value: str });
      i = j + 1;
      continue;
    }
    const twoChar = s.slice(i, i + 2);
    if (twoChar === '==' || twoChar === '!=' || twoChar === '<=' || twoChar === '>=') {
      tokens.push({ type: 'OP', value: twoChar });
      i += 2;
      continue;
    }
    if (ch === '<' || ch === '>') {
      tokens.push({ type: 'OP', value: ch });
      i++;
      continue;
    }
    if (/[0-9]/.test(ch)) {
      let j = i;
      while (j < s.length && /[0-9.]/.test(s[j])) j++;
      tokens.push({ type: 'NUMBER', value: Number(s.slice(i, j)) });
      i = j;
      continue;
    }
    let j = i;
    while (j < s.length && /[A-Za-z0-9_.:-]/.test(s[j])) j++;
    const word = s.slice(i, j);
    if (!word) {
      i++;
      continue;
    }
    if (word === 'and' || word === 'or' || word === 'not') {
      tokens.push({ type: 'KW', value: word });
    } else if (word === 'true') {
      tokens.push({ type: 'BOOL', value: true });
    } else if (word === 'false') {
      tokens.push({ type: 'BOOL', value: false });
    } else {
      tokens.push({ type: 'IDENT', value: word });
    }
    i = j;
  }
  return tokens;
}

function resolvePath(pathStr, ctx) {
  const clean = pathStr.startsWith('data:') ? pathStr.slice(5) : pathStr;
  const parts = clean.split('.');
  let current = ctx;
  for (const part of parts) {
    if (current == null || typeof current !== 'object') {
      return undefined;
    }
    current = current[part];
  }
  return current;
}

function evalExpr(expr, ctx) {
  if (!expr || !expr.trim()) return undefined;
  const tokens = tokenizeExpr(expr);
  let pos = 0;

  const peek = () => tokens[pos];
  const consume = () => tokens[pos++];

  function parseOr() {
    let left = parseAnd();
    while (peek()?.type === 'KW' && peek()?.value === 'or') {
      consume();
      const right = parseAnd();
      left = isTruthy(left) || isTruthy(right);
    }
    return left;
  }

  function parseAnd() {
    let left = parseNot();
    while (peek()?.type === 'KW' && peek()?.value === 'and') {
      consume();
      const right = parseNot();
      left = isTruthy(left) && isTruthy(right);
    }
    return left;
  }

  function parseNot() {
    if (peek()?.type === 'KW' && peek()?.value === 'not') {
      consume();
      return !isTruthy(parseNot());
    }
    return parseComparison();
  }

  function parseComparison() {
    let left = parsePrimary();
    while (peek()?.type === 'OP') {
      const op = consume().value;
      const right = parsePrimary();
      if (op === '==') left = left == right;
      else if (op === '!=') left = left != right;
      else if (op === '<') left = Number(left) < Number(right);
      else if (op === '<=') left = Number(left) <= Number(right);
      else if (op === '>') left = Number(left) > Number(right);
      else if (op === '>=') left = Number(left) >= Number(right);
    }
    return left;
  }

  function parsePrimary() {
    const tok = peek();
    if (!tok) return undefined;
    if (tok.type === '(') {
      consume();
      const val = parseOr();
      if (peek()?.type === ')') consume();
      return val;
    }
    if (tok.type === 'STRING' || tok.type === 'NUMBER' || tok.type === 'BOOL') {
      consume();
      return tok.value;
    }
    if (tok.type === 'IDENT') {
      consume();
      return resolvePath(tok.value, ctx);
    }
    consume();
    return undefined;
  }

  return parseOr();
}

function isTruthy(val) {
  if (Array.isArray(val)) return val.length > 0;
  return Boolean(val);
}

function getChildElements(node) {
  const result = [];
  for (let i = 0; i < (node.childNodes?.length || 0); i++) {
    const child = node.childNodes[i];
    if (child.nodeType === NODE_TYPE.ELEMENT) result.push(child);
  }
  return result;
}

function buildContext(options = {}) {
  const viewMode = options.view || 'home';
  const query = String(options.q || '').trim();
  const labelFilter = String(options.label || '').trim();
  const postId = String(options.post || 'dia-browser').trim();

  const isLayout = viewMode === 'layout';
  const isPost = viewMode === 'post';
  const isLabel = viewMode === 'label';
  const isSearch = viewMode === 'search';
  const isError = viewMode === 'error';
  const isArchive = viewMode === 'archive';
  const isHomepage = viewMode === 'home' || isLayout;
  const isMultipleItems = isHomepage || isLabel || isSearch || isArchive;
  const isSingleItem = isPost;

  let posts = SAMPLE_POSTS;
  let pageName = '';
  let pageTitle = SAMPLE_BLOG.pageTitle;
  let featuredImage = '';
  let viewDescription = SAMPLE_BLOG.metaDescription;
  let canonicalUrl = SAMPLE_BLOG.canonicalUrl;

  if (isPost) {
    const match = SAMPLE_POSTS.find((p) => p.id === postId) || SAMPLE_POSTS[1];
    posts = [match];
    pageName = match.title;
    pageTitle = `${match.title} - ${SAMPLE_BLOG.title}`;
    featuredImage = match.featuredImage;
    viewDescription = match.snippet;
    canonicalUrl = `${SAMPLE_BLOG.canonicalUrl}${match.id}.html`;
  } else if (isLabel && labelFilter) {
    const lower = labelFilter.toLowerCase();
    posts = SAMPLE_POSTS.filter((p) =>
      p.labels.some((l) => l.name.toLowerCase() === lower)
    );
    pageName = labelFilter;
    pageTitle = `${labelFilter} - ${SAMPLE_BLOG.title}`;
    viewDescription = `Browse all ${labelFilter} articles and guides on ${SAMPLE_BLOG.title}.`;
  } else if (isSearch && query) {
    const lower = query.toLowerCase();
    posts = SAMPLE_POSTS.filter(
      (p) =>
        p.title.toLowerCase().includes(lower) ||
        p.snippet.toLowerCase().includes(lower) ||
        p.labels.some((l) => l.name.toLowerCase().includes(lower))
    );
    pageName = `Search: ${query}`;
    pageTitle = `Search results for ${query} - ${SAMPLE_BLOG.title}`;
    viewDescription = `Search results for "${query}" on ${SAMPLE_BLOG.title}.`;
  } else if (isError) {
    posts = [];
    pageName = 'Page Not Found';
    pageTitle = `404 — Page Not Found - ${SAMPLE_BLOG.title}`;
  } else if (isArchive) {
    pageName = 'November 2026 Archive';
    pageTitle = `November 2026 Archive - ${SAMPLE_BLOG.title}`;
  }

  const popularPosts = getPopularPosts();

  return {
    blog: {
      ...SAMPLE_BLOG,
      pageName,
      pageTitle,
      canonicalUrl,
      metaDescription: viewDescription,
    },
    view: {
      isHomepage,
      isMultipleItems,
      isSingleItem,
      isPost,
      isPage: false,
      isLabelSearch: isLabel,
      isSearch,
      isArchive,
      isError,
      featuredImage,
      title: pageTitle,
      description: viewDescription,
      url: canonicalUrl,
      search: {
        label: labelFilter,
        query,
        resultsMessage: isSearch ? `Search results for "${query}"` : '',
      },
      archive: {
        rangeMessage: isArchive ? 'November 2026' : '',
      },
    },
    _meta: {
      viewMode,
      isLayout,
      posts,
      popularPosts,
      query,
      labelFilter,
      olderPageUrl: isHomepage ? '/live?view=home&page=2' : '',
      newerPageUrl: '',
    },
  };
}

function buildWidgetData(widgetEl, baseCtx) {
  const type = widgetEl.getAttribute('type') || '';
  const title = widgetEl.getAttribute('title') || '';
  const id = widgetEl.getAttribute('id') || '';

  if (type === 'Header') {
    return {
      ...baseCtx,
      title: baseCtx.blog.title || title,
      imagePlacement: 'BEHIND',
      sourceUrl: '',
    };
  }
  if (type === 'LinkList') {
    return {
      ...baseCtx,
      title,
      id,
      links: [],
    };
  }
  if (type === 'PopularPosts') {
    return {
      ...baseCtx,
      title,
      id,
      posts: baseCtx._meta.popularPosts,
    };
  }
  if (type === 'Blog') {
    return {
      ...baseCtx,
      title,
      id,
      posts: baseCtx._meta.posts,
      olderPageUrl: baseCtx._meta.olderPageUrl,
      newerPageUrl: baseCtx._meta.newerPageUrl,
    };
  }
  return { ...baseCtx, title, id };
}

function cleanScriptText(text) {
  return text
    .replace(/^\s*\/\/\s*<!\[CDATA\[\s*/g, '')
    .replace(/\s*\/\/\s*\]\]>\s*$/g, '')
    .replace(/^\s*<!\[CDATA\[\s*/g, '')
    .replace(/\s*\]\]>\s*$/g, '');
}

function extractIncludables(widgetEl) {
  const map = new Map();
  for (const child of getChildElements(widgetEl)) {
    if (child.tagName === 'b:includable') {
      const id = child.getAttribute('id');
      if (id) map.set(id, child);
    }
  }
  return map;
}

function renderConditionalChain(nodes, startIndex, ctx, includables, state) {
  const ifNode = nodes[startIndex];
  const branches = [{ cond: ifNode.getAttribute('cond'), children: [] }];
  let current = branches[0];

  for (let i = 0; i < (ifNode.childNodes?.length || 0); i++) {
    const child = ifNode.childNodes[i];
    if (child.nodeType === NODE_TYPE.ELEMENT && child.tagName === 'b:elseif') {
      current = { cond: child.getAttribute('cond'), children: [] };
      branches.push(current);
    } else if (child.nodeType === NODE_TYPE.ELEMENT && child.tagName === 'b:else') {
      current = { cond: null, children: [] };
      branches.push(current);
    } else {
      current.children.push(child);
    }
  }

  for (const branch of branches) {
    if (branch.cond === null || isTruthy(evalExpr(branch.cond, ctx))) {
      return renderNodeList(branch.children, ctx, includables, state);
    }
  }
  return '';
}

function renderNodeList(nodes, ctx, includables, state) {
  let out = '';
  for (let i = 0; i < nodes.length; i++) {
    out += renderNode(nodes[i], ctx, includables, state);
  }
  return out;
}

function renderChildren(node, ctx, includables, state) {
  const children = [];
  for (let i = 0; i < (node.childNodes?.length || 0); i++) {
    children.push(node.childNodes[i]);
  }
  return renderNodeList(children, ctx, includables, state);
}

function renderElementAttributes(el, ctx, extraClasses = [], extraId = null) {
  const attrs = new Map();

  for (let i = 0; i < (el.attributes?.length || 0); i++) {
    const attr = el.attributes[i];
    const name = attr.name;
    if (name.startsWith('xmlns') || name.startsWith('b:')) continue;
    if (name.startsWith('expr:')) {
      const targetName = name.slice(5);
      const val = evalExpr(attr.value, ctx);
      if (val !== undefined && val !== null) {
        attrs.set(targetName, String(val));
      }
    } else {
      attrs.set(name, attr.value);
    }
  }

  if (extraClasses.length > 0) {
    const existing = attrs.get('class') ? attrs.get('class').split(/\s+/).filter(Boolean) : [];
    for (const cls of extraClasses) {
      if (!existing.includes(cls)) existing.push(cls);
    }
    attrs.set('class', existing.join(' '));
  }

  if (extraId && !attrs.has('id')) {
    attrs.set('id', extraId);
  }

  let out = '';
  for (const [k, v] of attrs.entries()) {
    out += ` ${k}="${escapeAttr(v)}"`;
  }
  return out;
}

function collectBClasses(el, ctx) {
  const classes = [];
  for (let i = 0; i < (el.childNodes?.length || 0); i++) {
    const child = el.childNodes[i];
    if (child.nodeType === NODE_TYPE.ELEMENT && child.tagName === 'b:class') {
      const cond = child.getAttribute('cond');
      const name = child.getAttribute('name');
      if (name && (!cond || isTruthy(evalExpr(cond, ctx)))) {
        classes.push(name);
      }
    }
  }
  return classes;
}

function renderNode(node, ctx, includables, state) {
  if (!node) return '';

  if (node.nodeType === NODE_TYPE.TEXT) {
    return escapeHtml(node.nodeValue || '');
  }
  if (node.nodeType === NODE_TYPE.CDATA) {
    return node.nodeValue || '';
  }
  if (node.nodeType === NODE_TYPE.COMMENT) {
    return '';
  }
  if (node.nodeType !== NODE_TYPE.ELEMENT) {
    return '';
  }

  const tag = node.tagName;

  if (tag === 'b:class') {
    return '';
  }

  if (tag === 'b:skin') {
    const rawCss = node.textContent || '';
    const skinVars = new Map();
    const varRegex = /<Variable\b[^>]*name=["']([^"']+)["'][^>]*value=["']([^"']+)["'][^>]*\/?>/gi;
    let m;
    while ((m = varRegex.exec(rawCss)) !== null) {
      skinVars.set(m[1], m[2]);
    }
    const varRegexAlt = /<Variable\b[^>]*value=["']([^"']+)["'][^>]*name=["']([^"']+)["'][^>]*\/?>/gi;
    while ((m = varRegexAlt.exec(rawCss)) !== null) {
      if (!skinVars.has(m[2])) skinVars.set(m[2], m[1]);
    }
    const css = rawCss.replace(/\$\(([A-Za-z0-9_.-]+)\)/g, (full, name) =>
      skinVars.has(name) ? skinVars.get(name) : full
    );
    state.skinCss = css;
    return `<style data-qf-source="b:skin">\n${css}\n</style>`;
  }

  if (tag === 'b:template-skin') {
    const css = node.textContent || '';
    state.templateSkinCss = css;
    if (state.isLayout) {
      return `<style data-qf-source="b:template-skin">\n${css}\n</style>`;
    }
    return '';
  }

  if (tag === 'b:if') {
    return renderConditionalChain([node], 0, ctx, includables, state);
  }

  if (tag === 'b:loop') {
    const valuesExpr = node.getAttribute('values');
    const varName = node.getAttribute('var') || 'item';
    const indexName = node.getAttribute('index');
    const limitAttr = node.getAttribute('limit');
    const list = evalExpr(valuesExpr, ctx);
    if (!Array.isArray(list) || list.length === 0) return '';
    const max = limitAttr ? Math.min(list.length, Number(limitAttr)) : list.length;
    let out = '';
    for (let idx = 0; idx < max; idx++) {
      const nextCtx = { ...ctx, [varName]: list[idx] };
      if (indexName) nextCtx[indexName] = idx;
      out += renderChildren(node, nextCtx, includables, state);
    }
    return out;
  }

  if (tag === 'b:include') {
    const name = node.getAttribute('name');
    if (name === 'all-head-content') {
      return `<!-- simulated Blogger all-head-content -->\n<meta name="generator" content="Blogger XML Live Preview" />`;
    }
    const target = includables.get(name);
    if (!target) {
      state.warnings.push(`Missing includable "${name}" referenced by <b:include>`);
      return '';
    }
    const targetVar = target.getAttribute('var');
    const dataExpr = node.getAttribute('data');
    let nextCtx = ctx;
    if (targetVar && dataExpr) {
      nextCtx = { ...ctx, [targetVar]: evalExpr(dataExpr, ctx) };
    }
    return renderChildren(target, nextCtx, includables, state);
  }

  if (tag === 'b:section') {
    const secId = node.getAttribute('id') || '';
    const secName = node.getAttribute('name') || secId;
    const widgetsHtml = renderChildren(node, ctx, includables, state);
    if (state.isLayout) {
      return `<div class="section" id="${escapeAttr(secId)}"><div class="qf-layout-section-label">${escapeHtml(secName)} <span class="qf-layout-id">#${escapeHtml(secId)}</span></div>${widgetsHtml}</div>`;
    }
    return widgetsHtml;
  }

  if (tag === 'b:widget') {
    const visible = node.getAttribute('visible');
    if (visible === 'false') return '';
    const widgetId = node.getAttribute('id') || '';
    const widgetTitle = node.getAttribute('title') || widgetId;
    const widgetType = node.getAttribute('type') || 'Widget';
    if (state.isLayout) {
      return `<div class="widget" id="${escapeAttr(widgetId)}"><div class="qf-layout-widget-card"><div class="qf-layout-widget-top"><strong>${escapeHtml(widgetTitle)}</strong><span class="qf-layout-widget-type">${escapeHtml(widgetType)}</span></div><div class="qf-layout-widget-meta">Widget ID: <code>${escapeHtml(widgetId)}</code> &bull; Locked: ${escapeHtml(node.getAttribute('locked') || 'false')}</div></div></div>`;
    }
    const widgetIncludables = extractIncludables(node);
    const main = widgetIncludables.get('main');
    if (!main) return '';
    const widgetCtx = buildWidgetData(node, ctx);
    return renderChildren(main, widgetCtx, widgetIncludables, state);
  }

  if (tag.startsWith('data:')) {
    const val = resolvePath(tag, ctx);
    if (val === undefined || val === null) return '';
    if (RAW_HTML_PATHS.has(tag)) return String(val);
    return escapeHtml(val);
  }

  if (tag === 'script') {
    const attrs = renderElementAttributes(node, ctx);
    const raw = cleanScriptText(node.textContent || '');
    return `<script${attrs}>${raw}</script>`;
  }

  if (tag === 'style') {
    const attrs = renderElementAttributes(node, ctx);
    const raw = cleanScriptText(node.textContent || '');
    return `<style${attrs}>${raw}</style>`;
  }

  const extraClasses = tag === 'body' ? collectBClasses(node, ctx) : [];
  const extraId = tag === 'body' && state.isLayout ? 'layout' : null;
  const attrs = renderElementAttributes(node, ctx, extraClasses, extraId);

  if (VOID_ELEMENTS.has(tag.toLowerCase())) {
    return `<${tag}${attrs} />`;
  }

  let inner = renderChildren(node, ctx, includables, state);

  if (tag === 'head') {
    inner += buildPreviewHelperStyles(state);
  }

  if (tag === 'body') {
    inner += buildPreviewHelperScript(ctx, state);
  }

  return `<${tag}${attrs}>${inner}</${tag}>`;
}

function buildPreviewHelperStyles(state) {
  const layoutHelper = state.isLayout
    ? `
    <style data-qf-source="studio-layout-helper">
      .qf-layout-section-label {
        font-size: 11px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.06em;
        color: #475569;
        margin-bottom: 10px;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .qf-layout-id {
        font-family: ui-monospace, monospace;
        font-weight: 600;
        color: #94a3b8;
        text-transform: none;
      }
      .qf-layout-widget-card {
        background: #f8fafc;
        border: 1px dashed #94a3b8;
        border-radius: 6px;
        padding: 12px 14px;
      }
      .qf-layout-widget-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        font-size: 13px;
        color: #0f172a;
      }
      .qf-layout-widget-type {
        font-size: 10px;
        font-weight: 700;
        text-transform: uppercase;
        background: #e2e8f0;
        color: #334155;
        padding: 2px 7px;
        border-radius: 3px;
      }
      .qf-layout-widget-meta {
        margin-top: 4px;
        font-size: 11.5px;
        color: #64748b;
      }
      .qf-layout-widget-meta code {
        background: #e2e8f0;
        padding: 1px 4px;
        border-radius: 3px;
        font-size: 11px;
      }
    </style>`
    : '';

  const filterBannerStyle = `
    <style data-qf-source="studio-filter-banner">
      .qf-live-filter-banner {
        max-width: 1200px;
        margin: 16px auto 0;
        padding: 10px 16px;
        background: #ffffff;
        border: 1px solid rgba(0, 0, 0, 0.08);
        border-radius: 10px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        font-family: -apple-system, BlinkMacSystemFont, Inter, sans-serif;
        font-size: 13px;
        color: #1d1d1f;
      }
      .qf-live-filter-banner a {
        color: #0071e3;
        font-weight: 600;
        text-decoration: none;
      }
      .qf-live-filter-banner a:hover {
        text-decoration: underline;
      }
      .qf-live-empty {
        max-width: 1200px;
        margin: 24px auto;
        padding: 36px 20px;
        text-align: center;
        background: #ffffff;
        border: 1px dashed rgba(0, 0, 0, 0.14);
        border-radius: 12px;
        color: #6e6e73;
        font-family: -apple-system, BlinkMacSystemFont, Inter, sans-serif;
      }
    </style>`;

  return `${layoutHelper}${filterBannerStyle}`;
}

function buildPreviewHelperScript(ctx, state) {
  const { labelFilter, query, posts } = ctx._meta;
  const isLabel = ctx.view.isLabelSearch;
  const isSearch = ctx.view.isSearch;
  let bannerHtml = '';

  if (isLabel && labelFilter) {
    bannerHtml = `<div class="qf-live-filter-banner"><span>Showing <strong>${posts.length}</strong> post(s) labeled <strong>${escapeHtml(labelFilter)}</strong></span><a href="/live?view=home">Back to homepage</a></div>`;
  } else if (isSearch && query) {
    bannerHtml = `<div class="qf-live-filter-banner"><span>Search results for <strong>&ldquo;${escapeHtml(query)}&rdquo;</strong> (${posts.length} match${posts.length === 1 ? '' : 'es'})</span><a href="/live?view=home">Clear search</a></div>`;
  }

  const bannerScript = bannerHtml
    ? `<script>
        (function() {
          var main = document.querySelector('.qf-main-wrap');
          if (main && !document.querySelector('.qf-archive-banner')) {
            var wrap = document.createElement('div');
            wrap.innerHTML = ${JSON.stringify(bannerHtml)};
            main.parentNode.insertBefore(wrap.firstChild, main);
          }
          ${posts.length === 0 ? `
          var grid = document.querySelector('.qf-articles-section');
          if (grid) {
            var empty = document.createElement('div');
            empty.className = 'qf-live-empty';
            empty.innerHTML = 'No sample posts match this filter. Try searching for <strong>Windows</strong>, <strong>Android</strong>, or <strong>Browser</strong>.';
            grid.appendChild(empty);
          }` : ''}
        })();
      </script>`
    : '';

  const navInterceptor = state.isLayout
    ? ''
    : `<script>
        document.addEventListener('click', function(e) {
          var a = e.target.closest('a');
          if (!a) return;
          var href = a.getAttribute('href') || '';
          if (href.indexOf('/search/label/') === 0) {
            e.preventDefault();
            var label = decodeURIComponent(href.slice('/search/label/'.length));
            window.location.href = '/live?view=label&label=' + encodeURIComponent(label);
          } else if (href.indexOf('#') === 0 && href.length > 1) {
            e.preventDefault();
          }
        });
        document.addEventListener('submit', function(e) {
          var form = e.target;
          var qInput = form.querySelector('input[name="q"]');
          if (qInput) {
            e.preventDefault();
            var q = qInput.value.trim();
            window.location.href = '/live?view=search&q=' + encodeURIComponent(q);
          }
        });
      </script>`;

  return `${bannerScript}${navInterceptor}`;
}

export function validateBloggerXml(xmlString) {
  const errors = [];
  const warnings = [];

  try {
    const parser = new DOMParser({
      onError: (level, msg) => {
        if (level === 'warning') {
          warnings.push(String(msg));
        } else {
          errors.push(String(msg));
        }
      },
    });
    const doc = parser.parseFromString(xmlString, 'text/xml');
    if (!doc || !doc.documentElement) {
      errors.push('XML document has no root element.');
    }
  } catch (err) {
    errors.push(err instanceof Error ? err.message : String(err));
  }

  return { valid: errors.length === 0, errors, warnings };
}

export function renderBloggerTheme(xmlString, options = {}) {
  const errors = [];
  const warnings = [];

  let doc;
  try {
    const parser = new DOMParser({
      onError: (level, msg) => {
        if (level === 'warning') {
          warnings.push(String(msg));
        } else {
          errors.push(String(msg));
        }
      },
    });
    doc = parser.parseFromString(xmlString, 'text/xml');
  } catch (err) {
    return {
      ok: false,
      html: '',
      errors: [err instanceof Error ? err.message : String(err)],
      warnings,
    };
  }

  if (!doc || !doc.documentElement || errors.length > 0) {
    return {
      ok: false,
      html: '',
      errors: errors.length > 0 ? errors : ['Failed to parse theme XML.'],
      warnings,
    };
  }

  const ctx = buildContext(options);
  const state = {
    isLayout: ctx._meta.isLayout,
    warnings,
    skinCss: '',
    templateSkinCss: '',
  };

  const renderedRoot = renderNode(doc.documentElement, ctx, new Map(), state);
  const html = `<!DOCTYPE html>\n${renderedRoot}`;

  return {
    ok: true,
    html,
    errors: [],
    warnings: state.warnings,
    view: ctx._meta.viewMode,
    stats: {
      bytes: Buffer.byteLength(xmlString, 'utf8'),
      hasSkin: Boolean(state.skinCss.trim()),
      hasTemplateSkin: Boolean(state.templateSkinCss.trim()),
      postCount: ctx._meta.posts.length,
    },
  };
}
