# Solus Tachyons Sass

Tachyons Sass partials.

Solus-Tachyons aims to leverage the tooling of Sass in the same way [tachyons-css](http://tachyons.io/) utilises PostCSS, thus enabling the creation of custom breakpoints and variable definitions when generating Tachyons modules with Sass. While there is a [tachyons-sass](https://github.com/tachyons-css/tachyons-sass) variant from which this project is forked, it does not fully leverage the potential of Sass.

Solus-Tachyons breaks from the Tachyons parent project by integrating [CSS custom properties](https://developer.mozilla.org/en-US/docs/Web/CSS/--*) alongside Sass variable definitions so that they can be used interchangeably within your projects. These features allow Tachyons scales and structure to be selectively used to provide uniformity in a project (for example, when using BEM methodology) while also allowing the option of generating selected Tachyons partials when you want to add "just a sprinkle" of Tachyons. These features are beneficial when using hybrid authoring approaches and migrating to or away from Tachyons.

## Local Setup

To develop locally with Solus-Tachyons

```bash
git clone https://github.com/solus-css/solus-tachyons-sass.git
cd solus-tachyons-sass
npm install
```

Or as an NPM dependency:

```bash
npm i https://github.com/solus-css/solus-tachyons-sass
```

### Basic Usage

```scss
@use "path/to/tachyons.scss";
```

### Development options

If you want to just use everything in tachyons/sass as a jumping off point and edit all the code yourself, you can compile all of your wonderful changes by running:

```npm start```

This will output both minified and un-minified versions of the CSS to the CSS directory and watch the sass directory for changes.
It's aliased to the command:

```npm run build:watch```

If you'd like to just build the CSS once without watching the sass directory, run:

```npm run build```

Stylelint can be used to lint the Sass source files by running the command:

```npm run lint:css```

Solus-Tachyons-SASS is bundled with [wallace-cli](https://github.com/projectwallace/wallace-cli). After a build, you can generate a report of useful statistics about your CSS in your terminal by running the command:

```npm run wallace```

## Custom CSS Properties

Solus-Tachyons includes custom CSS properties for colors and all unit based values, where the name for each property matches its Sass variable counterpart.

For example the [spacing values](http://tachyons.io/docs/layout/spacing/) for `margin-all` (ie `.ma-3`) are governed by the CSS custom property: `var(--spacing-medium)` which corresponds to the `"spacing-medium"` key of the Sass map `$spacings`.

Custom CSS properties are defined in `*-props.scss` files that appear alongside the partial definitions for that group, while global Sass variables are found in `_variables.scss`.

## Sass

Solus-Tachyons-SASS uses variables and mixins to construct Sass partials for each Tachyons module.

### Sass Variables

Sass variable names are identical to their custom property counterpart, a pattern established by [tachyons-sass](https://github.com/tachyons-css/tachyons-sass) from which this project is forked. See also [tachyons-custom](https://github.com/solus-css/tachyons-custom) which offers a near identical suite of custom variables, with the notable exception of properties related to colors [ie skins](https://github.com/solus-css/tachyons-custom/blob/master/src/_variables.css), where [tachyons-custom](https://github.com/solus-css/tachyons-custom) has a greatly expanded color property set, diverging from the parent project.

Sass global variables are defined in the file `_variables.scss`.

### Sass Mixins

The classes are built by the generator mixins in `scss/generators/`. The per-class mixins from earlier versions, such as `@include ma3`, now live in [solus-tachyons-sass-mixins](https://github.com/solus-css/solus-tachyons-sass-mixins).

### Custom Breakpoints

Breakpoints and their utility class prefixes are defined in `_variables.scss`. The mixin that does the heavy lifting can be found in `scss/generators/_breakpoints.scss`.

Adding or tweaking breakpoints can be done by modifying the key:value pairs of the `$breakpoints` map found in `_variables.scss`:

```scss
// Custom Media Query Variables
$my-super-small-breakpoint: 'screen and (min-width: 15em)' !default;
$breakpoint-not-small: 'screen and (min-width: 30em)' !default;
$breakpoint-medium: 'screen and (min-width: 30em) and (max-width: 60em)' !default;
$breakpoint-large: 'screen and (min-width: 60em)' !default;

$breakpoints: (
  '': '', // required
  'ss': $my-super-small-breakpoint,
  'ns': $breakpoint-not-small,
  'm': $breakpoint-medium,
  'l': $breakpoint-large
) !default;
```

> NOTE: Be mindful when adding arbitrary breakpoints as these will balloon the overall size of your compiled CSS, as each suite of Tachyons utility classes will be generated for every breakpoint.

## Differences between Tachyons and Solus-Tachyons

Solus-Tachyons has the same classes as Tachyons v4.12.0, with the same values but more consistent names. `npm test` checks this against the published `tachyons` package, and every intended difference is listed at the top of `test.mjs`.

### Class names

Every class is a short prefix, a hyphen, then the value. Percentages end in `p`, and negative values start with `n`.

```html
<div class="pa-3 mt-n1 w-50p r-2 f-5 fw-4">
```

| Tachyons | Solus |
| --- | --- |
| `.pa3`, `.w1`, `.mw5`, `.fw4`, `.bw2` | `.pa-3`, `.w-1`, `.mw-5`, `.fw-4`, `.bw-2` |
| `.w-50`, `.h-100`, `.mw-100`, `.min-h-100` | `.w-50p`, `.h-100p`, `.mw-100p`, `.min-h-100p` |
| `.nt1`, `.na3`, `.top--1` | `.mt-n1`, `.ma-n3`, `.top-n1` |
| `.f1` to `.f7` | `.f-1` to `.f-7` |
| `.f-5`, `.f-6` | `.f-subheadline`, `.f-headline` |
| `.br2`, `.br-100`, `.br-pill`, `.br--top` | `.r-2`, `.r-100p`, `.r-pill`, `.r-top` |
| `.b--red`, `.dt--fixed`, `.aspect-ratio--16x9` | `.b-red`, `.dt-fixed`, `.aspect-ratio-16x9` |

`.br-0` removes the right border, as in Tachyons. If you need the original names, use the [`tachyons-4.12-baseline`](https://github.com/solus-css/solus-tachyons-sass/tree/tachyons-4.12-baseline) branch.

### Additions

- Responsive border colors, such as `.b-black-l`
- `.word-normal`, `.word-wrap`, `.word-wrap-all` and `.word-nowrap`
- `.pre-wrap`

### Order of responsive classes

Tachyons' build moves all media queries to the end of the file. Solus-Tachyons keeps each module's media queries with that module, so when two classes from different modules set the same property, the later module wins even over a responsive class. For example, in `center ml-0-l`, `.center` wins.

### Lists

`.list` uses `list-style-type: ""` rather than `none`, because Safari stops announcing a list as a list when its markers are set to `none`.

Where backwards compatibility is no longer a concern, we have begun removing or augmenting styles and rules that have either been deprecated or where modern tools and techniques are available.

### Tooling

This project has adopted a few tools to speed build times, and reduce cognitive overhead. These include [dart-sass](https://www.npmjs.com/package/sass), for new Sass features, as well as [stylelint](https://www.npmjs.com/package/stylelint), and [prettier](https://www.npmjs.com/package/prettier) for code formatting. Because there doesn't appear to be a perfect configuration which will follow Tachyons formatting conventions -- we decided not to bikeshed about it and just let Stylelint+Prettier do that work.

### Color

Due to their flexibility, especially with animations, this project has chosen to use `hsl` and `hsla` color values instead of `hex`.

### IE6,7,8

Where backwards compatibility is no longer a concern, we have begun removing the styles that target older versions of IE. Fortunately, these are few and far between:

- Reference to `<command>` element removed from `_debug.scss`.
- `_clears.scss` currently uses [Nicolas Gallagher's](http://nicolasgallagher.com/micro-clearfix-hack/) clearfix hack. As most layouts no longer use floats, this module can be removed from many projects.
- `_visibility.scss` provides an accessible way to hide content using `.clip`, which in turn previously used an underscore hack targeting IE6 and below.

## License

MIT

## Contributing

1. Fork it
2. Create your feature branch (`git checkout -b my-new-feature`)
3. Commit your changes (`git commit -am 'Add some feature'`)
4. Push to the branch (`git push origin my-new-feature`)
5. Create new Pull Request

Tachyons by [@mrmrs_](https://twitter.com/mrmrs_) & [@4lpine](https://twitter.com/4lpine)
Solus-Tachyons by [bnjmnrsh](https://github.com/bnjmnrsh)
