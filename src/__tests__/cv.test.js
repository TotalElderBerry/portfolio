import { describe, expect, it } from 'vitest'
import fs from 'node:fs'
import zlib from 'node:zlib'

const file = 'public/brian-lisondra-cv.pdf'

function pdfText() {
  const raw = fs.readFileSync(file).toString('latin1')
  let out = raw
  const re = /stream\r?\n([\s\S]*?)\r?\nendstream/g
  let m
  while ((m = re.exec(raw))) {
    try {
      out += zlib.inflateSync(Buffer.from(m[1], 'latin1')).toString('latin1')
    } catch {
      /* not a Flate stream */
    }
  }
  return out
}

describe('public CV', () => {
  it('public CV exists', () => {
    expect(fs.existsSync(file)).toBe(true)
  })

  it('public CV has no private data', () => {
    // Best-effort only: the PDF uses subset fonts, so raw stream text is glyph-encoded.
    // The authoritative check is a PDFKit text re-extract at generation time.
    const text = pdfText()
    for (const s of ['0946', 'June 14', 'Age', 'christianbarral', 'hferolino', '0945', '0927', 'REFERENCES']) {
      expect(text).not.toContain(s)
    }
  })
})
