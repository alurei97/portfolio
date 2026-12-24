/// <reference types="node" />

import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const css = readFileSync(new URL('../index.css', import.meta.url), 'utf8')

function color(value: string): number[] {
  const hex = value.match(/^#([0-9a-f]{6})$/i)
  if (!hex) throw new Error(`Expected hex color: ${value}`)
  return [0, 2, 4].map((index) =>
    Number.parseInt(hex[1].slice(index, index + 2), 16),
  )
}

function luminance(rgb: number[]): number {
  const channels = rgb.map((value) => {
    const channel = value / 255
    return channel <= 0.04045
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4
  })
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722
}

function contrast(first: number[], second: number[]): number {
  const a = luminance(first)
  const b = luminance(second)
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
}

function blend(foreground: number[], background: number[], alpha: number) {
  return foreground.map(
    (channel, index) => channel * alpha + background[index] * (1 - alpha),
  )
}

function tokens(block: string): Map<string, string> {
  return new Map(
    Array.from(block.matchAll(/--color-([\w-]+):\s*([^;]+);/g), (match) => [
      match[1],
      match[2].trim(),
    ]),
  )
}

function getColor(theme: Map<string, string>, name: string): number[] {
  const value = theme.get(name)
  if (!value) throw new Error(`Missing theme token: ${name}`)
  return color(value)
}

describe('theme text contrast', () => {
  const lightBlock = css.match(/@theme\s*\{([^}]+)\}/)?.[1]
  const darkBlock = css.match(/:root\[data-theme="dark"\]\s*\{([^}]+)\}/)?.[1]
  if (!lightBlock || !darkBlock) throw new Error('Missing theme definitions')
  const light = tokens(lightBlock)
  const dark = new Map([...light, ...tokens(darkBlock)])

  it.each([
    ['light', light],
    ['dark', dark],
  ])('%s foregrounds are readable on both surfaces', (_, theme) => {
    for (const surface of ['page-bg', 'card-bg']) {
      for (const foreground of [
        'text',
        'muted-text',
        'campaign-foreground',
        'sidequest-foreground',
        'training-foreground',
        'detail-summary',
      ]) {
        expect(
          contrast(getColor(theme, foreground), getColor(theme, surface)),
          `${foreground} on ${surface}`,
        ).toBeGreaterThanOrEqual(4.5)
      }
    }
  })

  it.each([
    ['light', light],
    ['dark', dark],
  ])('%s filled cards have readable text', (_, theme) => {
    const text = getColor(theme, 'onfill-text')
    for (const fill of ['campaign', 'sidequest', 'training']) {
      const background = getColor(theme, fill)
      expect(contrast(text, background), `${fill} text`).toBeGreaterThanOrEqual(
        4.5,
      )
      expect(
        contrast(blend(text, background, 0.9), background),
        `${fill} metadata`,
      ).toBeGreaterThanOrEqual(4.5)
    }
  })

  it.each([
    ['light', light],
    ['dark', dark],
  ])('%s dimmed card fills have readable text', (_, theme) => {
    for (const fill of ['campaign', 'sidequest', 'training']) {
      const dimmedFill = theme.get(`${fill}-dim`)
      const mix = dimmedFill?.match(
        new RegExp(
          `^color-mix\\(in srgb, var\\(--color-${fill}\\) ([\\d.]+)%, var\\(--color-page-bg\\)\\)$`,
        ),
      )
      if (!mix) throw new Error(`Invalid dimmed fill: ${fill}`)
      const background = blend(
        getColor(theme, fill),
        getColor(theme, 'page-bg'),
        Number(mix[1]) / 100,
      )
      expect(
        contrast(getColor(theme, `${fill}-dim-text`), background),
        `${fill} dimmed text`,
      ).toBeGreaterThanOrEqual(4.5)
    }
  })

  it.each([
    ['light', light],
    ['dark', dark],
  ])(
    '%s overlap labels are readable on their translucent pills',
    (_, theme) => {
      const pill = theme
        .get('detail-pill')
        ?.match(/[\d.]+/g)
        ?.map(Number)
      if (!pill || pill.length !== 4)
        throw new Error('Invalid detail pill token')
      const background = blend(pill, getColor(theme, 'card-bg'), pill[3])
      expect(
        contrast(getColor(theme, 'detail-summary'), background),
      ).toBeGreaterThanOrEqual(4.5)
    },
  )
})
