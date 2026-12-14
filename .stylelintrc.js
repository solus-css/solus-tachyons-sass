module.exports = {
  extends: [
    'stylelint-config-standard-scss',
    'stylelint-config-recess-order',
    'stylelint-prettier/recommended'
  ],
  rules: {
    // recommended rules
    'comment-empty-line-before': null,
    'scss/dollar-variable-empty-line-before': [
      'never',
      {
        ignore: [
          'after-comment',
          'inside-single-line-block',
          'after-dollar-variable'
        ]
      }
    ],
    // Chrome only recognises BlinkMacSystemFont in this exact case
    'value-keyword-case': [
      'lower',
      { ignoreKeywords: ['BlinkMacSystemFont', 'Consolas'] }
    ],
    'scss/at-rule-no-unknown': true,
    'scss/at-mixin-pattern': null,
    'at-rule-empty-line-before': [
      'always',
      {
        ignore: ['after-comment', 'first-nested'],
        except: [
          'after-same-name',
          'blockless-after-blockless',
          'blockless-after-same-name-blockless',
          'inside-block'
        ]
      }
    ]
  }
}
