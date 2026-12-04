import { describe, expect, it } from 'vitest'
import fs from 'node:fs'
import zlib from 'node:zlib'

const file = 'public/brian-lisondra-cv.pdf'

// Read the literal string pieces of a PDF text-showing operand, handling \( \) \\ and \ddd escapes.
function literals(src) {
  let out = ''
  const re = /\(((?:\\[\s\S]|[^\\)])*)\)/g
  let m
  while ((m = re.exec(src))) {
    out += m[1].replace(/\\(\d{1,3}|[\s\S])/g, (_, c) => {
      if (/^\d/.test(c)) return String.fromCharCode(parseInt(c, 8))
      return { n: '\n', r: '\r', t: '\t', b: '\b', f: '\f' }[c] ?? c
    })
  }
  return out
}

// Inflate FlateDecode streams and join the string pieces of every `[...] TJ` and `(...) Tj`.
// TJ arrays split words with kerning numbers, so a plain substring scan would miss them.
function pdfText() {
  const raw = fs.readFileSync(file).toString('latin1')
  const parts = [raw] // raw text too: Info dictionary, annotations, non-Flate streams
  const streams = /stream\r?\n([\s\S]*?)\r?\nendstream/g
  let s
  while ((s = streams.exec(raw))) {
    let content
    try {
      content = zlib.inflateSync(Buffer.from(s[1], 'latin1')).toString('latin1')
    } catch {
      continue // not a Flate stream
    }
    const ops = /\[((?:\((?:\\[\s\S]|[^\\)])*\)|[^\](])*)\]\s*TJ|(\((?:\\[\s\S]|[^\\)])*\))\s*Tj/g
    let o
    while ((o = ops.exec(content))) parts.push(literals(o[1] ?? o[2]))
  }
  return parts.join('')
}

describe('public CV', () => {
  it('public CV exists', () => {
    expect(fs.existsSync(file)).toBe(true)
  })

  it('public CV has no private data', () => {
    const text = pdfText()
    // Positive control: proves the extractor can actually read the text.
    expect(text).toContain('Professional Summary')
    expect(text).toContain('lisondrabrian48@gmail.com')
    for (const re of [/0946/, /June 14/, /\bAge\b/, /christianbarral/, /hferolino/, /0945/, /0927/, /\bREFERENCES\b/]) {
      expect(text).not.toMatch(re)
    }
  })
})
