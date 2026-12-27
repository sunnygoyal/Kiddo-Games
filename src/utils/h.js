/**
 * Lightweight standard JavaScript template / vnode helper.
 * Converts JSX-like calls into pristine standard HTML & SVG strings.
 * Zero external libraries or runtimes required.
 */

const PRESERVE_CASE_ATTRS = new Set([
  'viewBox',
  'preserveAspectRatio',
  'clipPathUnits',
  'gradientUnits',
  'gradientTransform',
  'patternUnits',
  'patternTransform',
  'spreadMethod',
]);

export function h(tag, props, ...children) {
  if (typeof tag === 'function') {
    return tag({ ...(props || {}), children: children.flat(Infinity) });
  }

  let attrs = '';
  if (props) {
    for (const [k, v] of Object.entries(props)) {
      if (k === 'key' || k === 'ref' || v === null || v === undefined || v === false) {
        continue;
      }

      if (k === 'className' || k === 'class') {
        attrs += ` class="${v}"`;
      } else if (k === 'style') {
        if (typeof v === 'string') {
          attrs += ` style="${v}"`;
        } else if (typeof v === 'object') {
          const s = Object.entries(v)
            .map(
              ([sk, sv]) =>
                `${sk.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase())}: ${sv}`
            )
            .join('; ');
          attrs += ` style="${s}"`;
        }
      } else if (k.startsWith('on') && typeof v === 'function') {
        // Event handlers in HTML strings can be handled via delegated events or data attributes
        continue;
      } else {
        const attrName = PRESERVE_CASE_ATTRS.has(k)
          ? k
          : k.replace(/([A-Z])/g, '-$1').toLowerCase();
        attrs += ` ${attrName}="${v}"`;
      }
    }
  }

  const body = children
    .flat(Infinity)
    .filter((c) => c !== null && c !== undefined && c !== false)
    .join('');

  return `<${tag}${attrs}>${body}</${tag}>`;
}

export function Fragment(props) {
  if (!props || !props.children) return '';
  return props.children.join('');
}
