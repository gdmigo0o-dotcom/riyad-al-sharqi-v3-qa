const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
function menuHarness(width, itemWidths, gap = 0) {
  const listeners = {};
  const context = {HTMLElement: class {}, customElements: {define: (_, cls) => context.Menu = cls},
    window: {innerWidth: 1280, enable_more_menu: true, addEventListener: (name, fn) => listeners[name] = fn, removeEventListener: name => delete listeners[name]},
    document: {}, getComputedStyle: () => ({columnGap: String(gap)}), setTimeout, clearTimeout};
  vm.createContext(context); vm.runInContext(read('src/assets/js/partials/main-menu.js'), context);
  const items = itemWidths.map(w => ({hidden: false, style: {removeProperty() {this.owner.hidden = false}, setProperty() {this.owner.hidden = true}}, getBoundingClientRect: () => ({width: w})}));
  items.forEach(item => item.style.owner = item);
  let more;
  const main = {clientWidth: width, querySelector: () => more, querySelectorAll: () => items,
    insertAdjacentHTML: () => {more = {getBoundingClientRect: () => ({width: 60}), remove: () => more = null}}};
  const menu = new context.Menu(); menu.menus = itemWidths.map((_, id) => ({id})); menu.querySelector = () => main;
  return {menu, items, context, listeners, main, get more() {return more}};
}
test('More menu uses its own width and reserves measured More width', () => {
  const h = menuHarness(250, [100, 100, 100]); h.menu.checkMenuOverflow();
  assert.deepEqual(h.items.map(i => i.hidden), [false, true, true]);
  assert.equal(h.menu.visibleMenus.length, 1); assert.equal(h.menu.overflowMenus.length, 2);
});
test('Menus that fit do not create More, and resizing restores hidden items', () => {
  const h = menuHarness(250, [100, 100, 100]); h.menu.checkMenuOverflow(); h.main.clientWidth = 300; h.menu.checkMenuOverflow();
  assert.deepEqual(h.items.map(i => i.hidden), [false, false, false]); assert.equal(h.more, null);
});
test('Menu measurement includes column gaps', () => {
  const h = menuHarness(270, [100, 100, 100], 10); h.menu.checkMenuOverflow(); assert.equal(h.menu.visibleMenus.length, 1);
});
test('Loading on mobile still registers resize; disconnect cleans listener', () => {
  const h = menuHarness(250, [100, 100, 100]); h.context.window.innerWidth = 375; h.menu.initializeResponsiveMenu();
  assert.equal(typeof h.listeners.resize, 'function'); assert.equal(h.more, undefined);
  h.context.window.innerWidth = 1280; h.menu.checkMenuOverflow(); assert.equal(h.menu.overflowMenus.length, 2);
  h.menu.disconnectedCallback(); assert.equal(h.listeners.resize, undefined);
});
function appHarness() {
  const clicks = {}; const events = {}; const classes = new Set();
  const body = {classList: {toggle: (name, value) => value ? classes.add(name) : classes.delete(name)}};
  const ctx = {AppHelpers: class {}, salla: {onReady: () => {}}, CSS: {escape: x => x}, setTimeout: fn => fn(),
    document: {body, addEventListener: (name, fn) => events[name] = fn}, window: {addEventListener: (name, fn) => events[name] = fn}};
  vm.createContext(ctx); vm.runInContext(read('src/assets/js/app.js').replace(/^import .*;\n/gm, '') + '\nglobalThis.AppClass = App;', ctx);
  const app = new ctx.AppClass(); app.onClick = (selector, fn) => clicks[selector] = fn;
  return {app, ctx, clicks, events, classes};
}
test('Nested dropdown clicks toggle the trigger parent and close outside', () => {
  const h = appHarness(); const opened = new Set(); const nested = {};
  const parent = {classList: {toggle: x => opened.has(x) ? opened.delete(x) : opened.add(x), remove: x => opened.delete(x)}, contains: t => t === nested};
  const btn = {parentElement: parent}; h.ctx.document.querySelector = () => opened.size ? btn : null;
  h.ctx.document.querySelectorAll = () => [btn]; h.app.initiateDropdowns();
  h.clicks['.dropdown__trigger']({currentTarget: btn, target: nested}); h.events.click({target: nested}); assert.ok(opened.has('is-opened'));
  h.events.click({target: {}}); assert.equal(opened.size, 0); assert.equal(h.classes.size, 0);
});
test('Nested modal trigger and close clicks resolve the correct modal', () => {
  const h = appHarness(); const changes = [];
  h.ctx.document.getElementById = id => id === 'example' ? {} : null;
  h.app.removeClass = (id, cls) => changes.push([id, cls]); h.app.toggleModal = (id, open) => changes.push([id, open]);
  h.app.initiateModals(); h.clicks['[data-modal-trigger]']({currentTarget: {dataset: {modalTrigger: 'example'}}, target: {}});
  h.events.click({target: {closest: () => ({dataset: {closeModal: 'example'}})}});
  assert.deepEqual(changes, [['#example', 'hidden'], ['#example', true], ['#example', false]]);
});
function quantityHarness(initiallyReady) {
  let change; let observerCallback; let disconnected = 0; let appended = 0; let ready = initiallyReady;
  const input = {addEventListener: (name, fn) => {if (name === 'change') change = fn}};
  const ctx = {MutationObserver: class {constructor(fn) {observerCallback = fn} observe() {} disconnect() {disconnected++}}};
  vm.createContext(ctx);
  vm.runInContext(read('src/assets/js/partials/validate-product-options.js').replace('export function', 'function'), ctx);
  ctx.appendLoadingOverlay = id => {assert.equal(id, '42'); appended++};
  ctx.observeQuantityChanges({querySelector: () => ready ? input : null}, '42', {reportValidity: () => true});
  return {get change() {return change}, get appended() {return appended}, get disconnected() {return disconnected}, hydrate() {ready = true; observerCallback()}};
}
test('Hydrated quantity input shows loading using item ID on ordinary change', () => {
  const h = quantityHarness(true); h.change({}); assert.equal(h.appended, 1);
});
test('Delayed quantity hydration binds change once and disconnects observer', () => {
  const h = quantityHarness(false); assert.equal(h.change, undefined); h.hydrate(); h.change({});
  assert.equal(h.appended, 1); assert.equal(h.disconnected, 1);
});
test('Repeated image zoom initialization binds one slider listener and one pending timer', () => {
  const listeners = []; const timers = new Map(); let next = 0; let zooms = 0;
  const image = {id: 'image', complete: true, naturalWidth: 200}; let magnified = false;
  const active = {querySelector: sel => sel === 'img' ? image : magnified ? {} : null};
  const slider = {addEventListener: (name, fn) => listeners.push(fn), querySelector: () => active};
  const ctx = {BasePage: class {}, window: {innerWidth: 1280}, document: {querySelector: () => slider},
    zoom: () => {zooms++; magnified = true}, setTimeout: fn => {timers.set(++next, fn); return next}, clearTimeout: id => timers.delete(id)};
  ctx.BasePage.initiateWhenReady = () => {};
  vm.createContext(ctx); vm.runInContext(read('src/assets/js/product.js').replace(/^import .*;\n/gm, '').replace('window.fslightbox = Fslightbox;', '') + '\nglobalThis.ProductClass = Product;', ctx);
  const product = new ctx.ProductClass(); product.initImagesZooming(); product.initImagesZooming();
  assert.equal(listeners.length, 1); assert.equal(timers.size, 1); [...timers.values()][0](); assert.equal(zooms, 1);
  timers.clear(); listeners[0](); [...timers.values()][0](); assert.equal(zooms, 1);
  ctx.window.innerWidth = 375; product.initImagesZooming(); assert.equal(timers.size, 0);
});
test('Global Twig switches are JSON booleans and backup templates are excluded', () => {
  const layout = read('src/views/layouts/master.twig');
  for (const key of ['header_is_sticky', 'imageZoom', 'enable_more_menu', 'enable_add_product_toast', 'notify_when_available_in_card']) {
    assert.match(layout, new RegExp('window\\.' + key + ' = \\{\\{[^\\n]+json_encode \\}\\};'));
  }
  const content = require(path.join(root, 'tailwind.config.js')).content;
  assert.ok(content.includes('!src/views/**/*.backup*.twig')); assert.ok(content.includes('!src/views/**/*.before-*.twig'));
});
function homeAnchorHarness(existingId) {
  const target = {id: existingId}; const marker = {id: 'ras-home-content', remove() {this.removed = true}}; const link = {setAttribute(name, value) {this[name] = value}};
  const ctx = {BasePage: class {}, window: {}, document: {getElementById: () => marker, querySelector: () => target, querySelectorAll: () => [link]}, encodeURIComponent};
  ctx.BasePage.initiateWhenReady = () => {};
  vm.createContext(ctx); vm.runInContext(read('src/assets/js/home.js').replace(/^import .*;\n/gm, '').replace('window.fslightbox = Lightbox;', '') + '\nglobalThis.HomeClass = Home;', ctx);
  new ctx.HomeClass().initStorefrontAnchor(); return {target, marker, link};
}
test('Hero anchor preserves existing home component IDs used by tabs', () => {
  const h = homeAnchorHarness('featured-tabs-1'); assert.equal(h.target.id, 'featured-tabs-1'); assert.equal(h.link.href, '#featured-tabs-1'); assert.ok(h.marker.removed);
});
test('Hero anchor assigns a destination to a section without an ID', () => {
  const h = homeAnchorHarness(''); assert.equal(h.target.id, 'ras-home-content'); assert.equal(h.link.href, '#ras-home-content');
});
