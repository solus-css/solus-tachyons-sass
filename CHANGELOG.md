# Tachyons-Haru Change Log

## v0.0.1

Initial parity release with Tachyons v4.12.0

## v0.1.0

v0.1.0 sees a refactor away from @import to use @use/@forward instead. This is likely the last Tachyons v4.12.x parity release.

This release begins to diverge from Tachyons by removing some IE\* hacks, introducing some logical properties, and adding an accessibility fix for list elements.

Also:

- New generator mixins for custom props and classes are now in `scss/generators/*`
- Individual module mixins are now deprecated and moved to their own repo.
- All vars are now generated into custom properties with `:where(HTML)` for the lowest possible specificity.
- Class declarations now use these custom properties and have built-in fallback values.
- Experimental reset (nu-reset): <https://gist.github.com/bnjmnrsh/6ca113fb4e3577e27de2228f997daa79>

## v0.1.1

v0.1.1 sees improved linting and corrects some errors when migrating to @mixin generators.

It also restores parity with Tachyons v4.12.0, which the v0.1.0 refactor had broken. `npm test` now compares every Tachyons rule with the `tachyons@4.12.0` package, and fails on any class that is not a listed Solus addition. The declarations of those additions are not checked.

Class names are back to Tachyons' own:

- Spacing and max-width classes have no hyphen: `.pa3`, not `.pa-3`; `.mw5`, not `.mw-5`.
- `.br0`, `.code`, `.tracked`, `.tracked-tight` and `.tracked-mega` replace `.br-none`, `.monospace`, `.ls-1`, `.ls-tight` and `.letter-spacing-2`.
- Base border colors such as `.b--black` are back. The responsive ones, such as `.b--black-l`, stay as a Solus addition.

Classes that were missing:

- `.pv*`, `.ph*`, `.mv*`, `.mh*`, `.hover-bg-*`, `.bt-0`, `.br-0`, `.bb-0`, `.bl-0`, `.aspect-ratio`, `.border-box`, `.color-inherit`, `.f-5`, `.f-6`, `.z-max`, the `-inherit`, `-initial` and `-unset` variants, and the nested and debug modules.

Values that were wrong:

- Most of the color palette, including `navy` and all the greens and pinks.
- `.strike`, `.no-underline`, `.v-base`, `.v-mid` and the `.word-*` classes, which had invalid values and did nothing.
- `.sans-serif`, where `BlinkMacSystemFont` had been lowercased and Chrome ignored it.

Removed, because Tachyons does not have them: responsive opacity, z-index, hover color and `.overflow-container` classes, `.br-circle`, `.min-h-25`, step 8 of the spacing scale, the negative zero margins (`.na-0`, `.nl-0-l` and so on; use `.ma0`, `.ml0-l`), and text, background and hover classes for the faintest tints.

normalize.css is the default again. Nu Reset is still included, and can be switched on in `tachyons.scss`.

## v0.2.0

Breaking: class names now follow one rule: a short prefix, a hyphen, then the value. Percentages end in `p`, and negative values start with `n`. Only names change; the tests still compare every value with Tachyons v4.12.0, apart from vendor-prefixed properties.

| Tachyons                                                                       | Solus                                                                      |                                                       |
| ------------------------------------------------------------------------------ | -------------------------------------------------------------------------- | ----------------------------------------------------- |
| `.pa3`, `.mt0`                                                                 | `.pa-3`, `.mt-0`                                                           | Spacing                                               |
| `.nt1`, `.na3`                                                                 | `.mt-n1`, `.ma-n3`                                                         | Negative margins                                      |
| `.top--1`, `.left--2`                                                          | `.top-n1`, `.left-n2`                                                      | Negative positions                                    |
| `.w1`, `.h1`, `.mw1`                                                           | `.w-1`, `.h-1`, `.mw-1`                                                    | Size steps                                            |
| `.w-50`, `.h-50`, `.mw-100`, `.min-h-100`                                      | `.w-50p`, `.h-50p`, `.mw-100p`, `.min-h-100p`                              | Percentages                                           |
| `.f1` to `.f7`                                                                 | `.f-1` to `.f-7`                                                           | Font size                                             |
| `.f-5`, `.f-6`                                                                 | `.f-subheadline`, `.f-headline`                                            | `.f-5` and `.f-6` are now the old `.f5` and `.f6`     |
| `.fw4`, `.bw2`                                                                 | `.fw-4`, `.bw-2`                                                           | Font weight, border width                             |
| `.br0` to `.br4`                                                               | `.r-0` to `.r-4`                                                           | Border radius. `.br-0` still removes the right border |
| `.br-100`, `.br-pill`                                                          | `.r-100p`, `.r-pill`                                                       |                                                       |
| `.br--top`, `.br--right`, `.br--bottom`, `.br--left`                           | `.r-top`, `.r-right`, `.r-bottom`, `.r-left`                               |                                                       |
| `.br-inherit`, `.br-initial`, `.br-unset`                                      | `.r-inherit`, `.r-initial`, `.r-unset`                                     |                                                       |
| `.b--red`, `.b--dashed`                                                        | `.b-red`, `.b-dashed`                                                      | Border color and style                                |
| `.dt--fixed`, `.absolute--fill`, `.striped--light-gray`, `.aspect-ratio--16x9` | `.dt-fixed`, `.absolute-fill`, `.striped-light-gray`, `.aspect-ratio-16x9` | One hyphen, never two                                 |

Responsive suffixes work as before: `.pa3-ns` is `.pa-3-ns`. The matching keys in the Sass maps and the CSS custom properties are renamed in the same way: `--f5` is `--f-5`, `--w-50` is `--w-50p`, `--br2` is `--r-2`.

Fixed: `.word-nowrap` and `.word-normal` now undo `.word-wrap`, so `.word-wrap .word-nowrap-ns` works.

For the original Tachyons class names, use the `tachyons-4.12-baseline` branch.
