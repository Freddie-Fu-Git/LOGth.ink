import assert from 'node:assert/strict'
import { test } from 'node:test'
import { unified } from '@astrojs/markdown-remark'
import remarkMath from 'remark-math'
import rehypeKatex from 'rehype-katex'
import { generateSlug } from '../src/lib/slug.ts'

test('article slugs remain stable after separating server-only hashing', () => {
  assert.equal(generateSlug('hello'), 'KNnWsV2M')
  assert.equal(generateSlug('中文测试'), 'xtwgiEPX')
  assert.equal(generateSlug(Buffer.from('hello')), 'KNnWsV2M')
})

test('patched KaTeX renders inline and display math through the Markdown processor', async () => {
  const renderer = await unified({ remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex] }).createRenderer({ syntaxHighlight: false })
  const { code } = await renderer.render('Inline $E=mc^2$.\n\n$$\n\\frac{1}{2} + \\sqrt{x}\n$$')
  assert.match(code, /class="katex"/)
  assert.match(code, /class="katex-display"/)
  assert.match(code, /<mfrac>/)
  assert.match(code, /<msqrt>/)
  assert.doesNotMatch(code, /katex-error/)
})

test('math rendering keeps unsafe HTML links disabled', async () => {
  const renderer = await unified({ remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex] }).createRenderer({ syntaxHighlight: false })
  const { code } = await renderer.render('$\\href{javascript:alert(1)}{click}$')
  assert.doesNotMatch(code, /href=["']javascript:/i)
})
