import { readFileSync } from 'node:fs'
import test from 'ava'
import { transform } from 'lightningcss'
import postcss from 'postcss'
import * as sass from 'sass'

// Tachyons v4.12.0 is the reference. Everything Solus does differently on
// purpose is listed here; any other difference fails the tests.

// Tachyons class names that Solus renames. The first matching pattern wins.
const RENAMES = [
  // `br` is border-right, so border radius is `r`
  [/^br-100(?=$|-)/, 'r-100p'],
  [/^br--?(pill|inherit|initial|unset|top|right|bottom|left)(?=$|-)/, 'r-$1'],
  [/^br(\d)/, 'r-$1'],
  // A percentage ends in `p`, so that `w-5` and `w-50p` cannot be confused
  [/^(w|h|mw|min-h)-(\d+)/, '$1-$2p'],
  // A negative value starts with `n`: the opposite of `mt-1` is `mt-n1`
  [/^n([arblt])(\d)/, 'm$1-n$2'],
  [/^(top|right|bottom|left)--(\d)/, '$1-n$2'],
  // A number always follows a hyphen
  [/^([a-z]+)(\d)/, '$1-$2'],
  // There is only ever one hyphen
  [/--/, '-']
]

// Tachyons classes that Solus drops: second names for f-headline and
// f-subheadline, which clash with the renamed f5 and f6.
const REMOVED = /^\.f-[56](-ns|-m|-l)?$/

// Classes Solus adds.
const ADDITIONS = [
  /^b-.+-(ns|m|l)$/, // Tachyons has no responsive border colors
  /^word-(normal|wrap|wrap-all|nowrap)(-ns|-m|-l)?$/,
  /^pre-wrap(-ns|-m|-l)?$/
]

// Declarations where Solus differs from the published Tachyons CSS.
const DEVIATIONS = [
  // From normalize.css, which Tachyons trims
  [/^main$/, { display: 'block' }],
  // Safari stops announcing lists as lists when the marker is `none`
  [/^\.list$/, { 'list-style-type': '""' }],
  // Tachyons means to scroll sideways only, but a later `overflow: scroll` wins
  [/^\.pre$/, { overflow: 'auto hidden' }],
  // IE6 hacks, which the Tachyons build turned into real declarations
  [/^\.cf$/, { zoom: undefined }],
  [/\.clip(-ns|-m|-l)?$/, { position: 'fixed!important' }],
  [/\.f[lr](-ns|-m|-l)?$/, { display: undefined }]
]

const tachyons = readFileSync(
  new URL('./node_modules/tachyons/css/tachyons.css', import.meta.url),
  'utf8'
)
const solus = sass.compile('tachyons.scss', {
  logger: sass.Logger.silent
}).css

/** Replace every var() as a browser would: its value, or its fallback when it has none. */
function resolveVars (css) {
  const props = {}
  for (const [, name, value] of css.matchAll(/(--[\w-]+):\s*([^;}]+)/g)) {
    props[name] ??= value
  }
  const pattern = /var\((--[\w-]+)(?:,\s*((?:[^()]|\([^()]*\))*))?\)/g
  return css.replace(pattern, (_, name, fallback) => {
    const value = props[name] ?? fallback
    if (value === undefined) throw new Error(`${name} is not defined`)
    return value
  })
}

function rename (name) {
  const [pattern, replacement] = RENAMES.find(([pattern]) => pattern.test(name)) ?? []
  return pattern ? name.replace(pattern, replacement) : name
}

/** Give the classes of a Tachyons selector their Solus names. */
const toSolus = (selector) =>
  selector.replace(/\.([a-z][\w-]*)/gi, (_, name) => `.${rename(name)}`)

/** Map of "media selector" to its final declarations, in a normal form. */
function parse (css, translate = (selector) => selector) {
  const { code } = transform({
    filename: 'in.css',
    code: Buffer.from(resolveVars(css)),
    minify: true,
    errorRecovery: true
  })
  const rules = new Map()
  postcss.parse(code.toString()).walkDecls((decl) => {
    const rule = decl.parent
    if (rule.type !== 'rule' || /^-(webkit|moz|ms)-/.test(decl.prop)) return
    const media = rule.parent.type === 'atrule' ? rule.parent.params : ''
    for (const original of rule.selectors) {
      const selector = translate(original)
      if (selector === null) continue
      const key = `${media} ${selector}`.trim()
      if (!rules.has(key)) rules.set(key, {})
      rules.get(key)[decl.prop] = normalize(decl)
    }
  })
  return rules
}

/** Widths such as 33.33333% and calc(100% / 3) are equal to 3 decimals. */
function normalize ({ value, important }) {
  return value
    .replace(/-webkit-transform [^,]+,(?=transform)/, '')
    .replace(/\d*\.\d{4,}/g, (n) => String(Number(Number(n).toFixed(3)))) +
    (important ? '!important' : '')
}

const deviations = (key) =>
  Object.assign({}, ...DEVIATIONS.filter(([pattern]) => pattern.test(key)).map(([, declarations]) => declarations))

const classNames = (rules) =>
  new Set([...rules.keys()].flatMap((key) =>
    [...key.matchAll(/\.(-?[a-z_][\w-]*)/gi)].map((match) => match[1])
  ))

const expected = parse(tachyons, (selector) =>
  REMOVED.test(selector) ? null : toSolus(selector)
)
const actual = parse(solus)

test('every Tachyons rule exists with the same declarations', (t) => {
  const problems = []
  for (const [key, declarations] of expected) {
    const want = { ...declarations, ...deviations(key) }
    const got = actual.get(key) ?? {}
    for (const prop of new Set([...Object.keys(want), ...Object.keys(got)])) {
      if (want[prop] !== got[prop]) {
        problems.push(`${key} { ${prop}: ${got[prop]} } should be ${want[prop]}`)
      }
    }
  }
  t.deepEqual(problems, [])
})

test('there are no classes beyond Tachyons and the listed additions', (t) => {
  const known = classNames(expected)
  const extra = [...classNames(actual)].filter(
    (name) => !known.has(name) && !ADDITIONS.some((pattern) => pattern.test(name))
  )
  t.deepEqual(extra, [])
})

test('a value always follows a single hyphen', (t) => {
  // An aspect ratio such as 16x9 is a single value, and n1 is a negative one
  const names = [...classNames(actual)].map((name) => name.replace(/(?<=-)(\d+x|n)(?=\d)/, ''))
  t.deepEqual(names.filter((name) => /[a-z]\d|--/i.test(name)), [])
})

test('no two Tachyons classes share a Solus name', (t) => {
  const original = [...classNames(parse(tachyons))].filter((name) => !REMOVED.test(`.${name}`))
  t.is(new Set(original.map(rename)).size, original.length)
})

test('responsive display classes override the base ones in both directions', (t) => {
  const order = [...actual.keys()]
  const last = (name) => order.indexOf(name)
  for (const [key] of actual) {
    if (!/\.(dn|db|dt|dtc|flex|inline-flex)-(ns|m|l)$/.test(key)) continue
    for (const base of ['.dn', '.db', '.dt', '.dtc', '.flex', '.inline-flex']) {
      t.true(last(key) > last(base), `${key} must come after ${base}`)
    }
  }
})
