import test from 'ava'
import * as sass from 'sass'

test('tachyons-sass is able to be compiled by sass', (t) => {
  t.plan(1)

  t.notThrows(() => {
    sass.compile('tachyons.scss')
  })
})
