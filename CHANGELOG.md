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
