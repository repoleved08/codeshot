import hljs from 'highlight.js/lib/core'
import bash from 'highlight.js/lib/languages/bash'
import cpp from 'highlight.js/lib/languages/cpp'
import css from 'highlight.js/lib/languages/css'
import go from 'highlight.js/lib/languages/go'
import java from 'highlight.js/lib/languages/java'
import javascript from 'highlight.js/lib/languages/javascript'
import json from 'highlight.js/lib/languages/json'
import kotlin from 'highlight.js/lib/languages/kotlin'
import markdown from 'highlight.js/lib/languages/markdown'
import php from 'highlight.js/lib/languages/php'
import python from 'highlight.js/lib/languages/python'
import ruby from 'highlight.js/lib/languages/ruby'
import rust from 'highlight.js/lib/languages/rust'
import sql from 'highlight.js/lib/languages/sql'
import swift from 'highlight.js/lib/languages/swift'
import typescript from 'highlight.js/lib/languages/typescript'
import xml from 'highlight.js/lib/languages/xml'
import yaml from 'highlight.js/lib/languages/yaml'
import type { LanguageFn } from 'highlight.js'
import { Resvg } from '@resvg/resvg-js'
import sharp from 'sharp'
import { writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const languageRegistry: Record<string, { label: string, grammar: string }> = {
  javascript: { label: 'JavaScript', grammar: 'javascript' },
  js: { label: 'JavaScript', grammar: 'javascript' },
  typescript: { label: 'TypeScript', grammar: 'typescript' },
  ts: { label: 'TypeScript', grammar: 'typescript' },
  html: { label: 'HTML', grammar: 'xml' },
  xml: { label: 'HTML', grammar: 'xml' },
  css: { label: 'CSS', grammar: 'css' },
  vue: { label: 'Vue', grammar: 'xml' },
  python: { label: 'Python', grammar: 'python' },
  py: { label: 'Python', grammar: 'python' },
  bash: { label: 'Bash', grammar: 'bash' },
  sh: { label: 'Bash', grammar: 'bash' },
  json: { label: 'JSON', grammar: 'json' },
  go: { label: 'Go', grammar: 'go' },
  golang: { label: 'Go', grammar: 'go' },
  rust: { label: 'Rust', grammar: 'rust' },
  zig: { label: 'Zig', grammar: 'zig' },
  laravel: { label: 'Laravel', grammar: 'php' },
  php: { label: 'PHP', grammar: 'php' },
  'c++': { label: 'C++', grammar: 'cpp' },
  cpp: { label: 'C++', grammar: 'cpp' },
  java: { label: 'Java', grammar: 'java' },
  sql: { label: 'SQL', grammar: 'sql' },
  ruby: { label: 'Ruby', grammar: 'ruby' },
  rb: { label: 'Ruby', grammar: 'ruby' },
  swift: { label: 'Swift', grammar: 'swift' },
  kotlin: { label: 'Kotlin', grammar: 'kotlin' },
  yaml: { label: 'YAML', grammar: 'yaml' },
  yml: { label: 'YAML', grammar: 'yaml' },
  markdown: { label: 'Markdown', grammar: 'markdown' },
  md: { label: 'Markdown', grammar: 'markdown' },
}

for (const [name, grammar] of Object.entries({
  bash, cpp, css, go, java, javascript, json, kotlin, markdown,
  php, python, ruby, rust, sql, swift, typescript, xml, yaml,
})) {
  hljs.registerLanguage(name, grammar)
}

const zig: LanguageFn = highlighter => ({
  name: 'Zig',
  keywords: 'align addrspace allowzero and anyframe anytype asm async await break callconv catch comptime const continue defer else enum errdefer error export extern fn for if inline noalias noinline nosuspend opaque or orelse packed pub resume return linksection struct suspend switch test threadlocal try union unreachable usingnamespace var volatile while',
  contains: [
    highlighter.C_LINE_COMMENT_MODE,
    highlighter.C_BLOCK_COMMENT_MODE,
    highlighter.QUOTE_STRING_MODE,
    highlighter.C_NUMBER_MODE,
    { className: 'built_in', begin: /\b(?:std|debug|print|Allocator|ArrayList|AutoHashMap|alloc|free)\b/ },
    { className: 'type', begin: /\b(?:u\d+|i\d+|f\d+|usize|isize|bool|void|anyerror|type)\b/ },
  ],
})
hljs.registerLanguage('zig', zig)

const themes = {
  Midnight: { background: '#17191f', ink: '#e8e8ed', muted: '#858a98', keyword: '#c4a1ff', string: '#a8d8a0', number: '#f2bd7d', title: '#8fc5f2', property: '#efb6d2' },
  Nord: { background: '#202b38', ink: '#e5edf5', muted: '#91a0b2', keyword: '#b48ead', string: '#a3be8c', number: '#d08770', title: '#88c0d0', property: '#ebcb8b' },
  Dracula: { background: '#282a36', ink: '#f8f8f2', muted: '#a0a0b5', keyword: '#bd93f9', string: '#f1fa8c', number: '#ffb86c', title: '#8be9fd', property: '#ff79c6' },
  Paper: { background: '#faf8f3', ink: '#34332f', muted: '#8d887c', keyword: '#7446a8', string: '#36745c', number: '#a35c20', title: '#246d9b', property: '#a64268' },
  Olive: { background: '#20231e', ink: '#e8e9df', muted: '#979d8d', keyword: '#d1c27b', string: '#a8d8a0', number: '#f2bd7d', title: '#8fc5f2', property: '#efb6d2' },
} as const

const backgrounds = {
  Aurora: ['#dce8d2', '#d9d9eb', '#f2d7ce'],
  Peach: ['#f8d1b5', '#f2b8b1', '#e8c4d6'],
  Ocean: ['#b8dfdd', '#b9d2ed', '#d0c8eb'],
  Citrus: ['#e4e8b8', '#c7dfc2', '#b9dcd4'],
  Berry: ['#e7bdd3', '#d0bce8', '#b9cbea'],
  Nightfall: ['#48516f', '#665277', '#a16270'],
  Lemonade: ['#f2e6b7', '#f2c7ae', '#eeb9b9'],
} as const

let fontPathPromise: Promise<string> | undefined

async function getFontPath() {
  if (!fontPathPromise) {
    fontPathPromise = (async () => {
      const font = await useStorage('assets:server').getItemRaw('fonts/RobotoMono-Regular.ttf')
      if (!font) throw new Error('Bundled rendering font is unavailable')
      const path = join(tmpdir(), 'codeshot-roboto-mono.ttf')
      await writeFile(path, font)
      return path
    })()
  }
  return fontPathPromise
}

export type RenderImageOptions = {
  code: string
  language: string
  title: string
  format: 'png' | 'jpeg' | 'jpg'
  theme: keyof typeof themes
  background: keyof typeof backgrounds
  fontSize: number
  padding: number
  backgroundOpacity: number
  glass: number
  lineNumbers: boolean
}

function escapeXml(value: string) {
  return value.replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&apos;',
  })[character]!)
}

function decodeHighlightEntities(value: string) {
  return value.replace(/&(#x[\da-f]+|#\d+|amp|lt|gt|quot|apos);/gi, (entity, code: string) => {
    const lower = code.toLowerCase()
    if (lower === 'amp') return '&'
    if (lower === 'lt') return '<'
    if (lower === 'gt') return '>'
    if (lower === 'quot') return '"'
    if (lower === 'apos') return "'"
    if (lower.startsWith('#x')) return String.fromCodePoint(Number.parseInt(lower.slice(2), 16))
    if (lower.startsWith('#')) return String.fromCodePoint(Number.parseInt(lower.slice(1), 10))
    return entity
  })
}

function tokenColor(className: string, palette: typeof themes[keyof typeof themes]) {
  if (/comment|quote|doctag/.test(className)) return palette.muted
  if (/string|regexp|template-tag/.test(className)) return palette.string
  if (/keyword|meta|selector-tag/.test(className)) return palette.keyword
  if (/number|literal|symbol|bullet/.test(className)) return palette.number
  if (/title|built_in|type|class|function/.test(className)) return palette.title
  if (/attr|attribute|property|variable|params/.test(className)) return palette.property
  return palette.ink
}

function highlightedTspans(line: string, grammar: string, palette: typeof themes[keyof typeof themes]) {
  const html = hljs.highlight(line || ' ', { language: grammar, ignoreIllegals: true }).value
  const tokenPattern = /<span class="([^"]+)">|<\/span>|([^<]+)|<[^>]*>/g
  const classes: string[] = []
  const spans: string[] = []
  let match: RegExpExecArray | null
  while ((match = tokenPattern.exec(html))) {
    if (match[1]) {
      classes.push(match[1])
    } else if (match[0] === '</span>') {
      classes.pop()
    } else if (match[2]) {
      const text = escapeXml(decodeHighlightEntities(match[2]))
      spans.push(`<tspan fill="${tokenColor(classes.at(-1) ?? '', palette)}">${text}</tspan>`)
    }
  }
  return spans.join('')
}

function makeSvg(options: RenderImageOptions) {
  const language = languageRegistry[options.language.toLowerCase()]!
  const palette = themes[options.theme]
  const stops = backgrounds[options.background]
  const lines = options.code.split('\n')
  const longestLine = Math.max(1, ...lines.map(line => line.length))
  const lineHeight = options.fontSize * 1.8
  const gutter = options.lineNumbers ? 46 : 0
  const width = Math.ceil(Math.max(440, longestLine * options.fontSize * 0.62) + options.padding * 2 + gutter + 36)
  const headerY = 42
  const firstBaseline = 18 + 20 + 27 + 18 + options.fontSize * 1.2
  const height = Math.ceil(firstBaseline + lines.length * lineHeight + 36)
  const cardX = 18
  const cardY = 18
  const cardWidth = width - 36
  const cardHeight = height - 36
  const codeX = cardX + options.padding + gutter
  const textSize = options.fontSize
  const glassOpacity = Math.max(0.48, 1 - options.glass * 0.0045)
  const backgroundStops = stops.map((color, index) =>
    `<stop offset="${Math.round(index * 100 / (stops.length - 1))}%" stop-color="${color}"/>`,
  ).join('')
  const lineMarkup = lines.map((line, index) => {
    const y = firstBaseline + index * lineHeight
    const number = options.lineNumbers
      ? `<text x="${cardX + options.padding}" y="${y}" text-anchor="end" fill="${palette.muted}" opacity=".62">${index + 1}</text>`
      : ''
    return `${number}<text x="${codeX}" y="${y}" fill="${palette.ink}">${highlightedTspans(line, language.grammar, palette)}</text>`
  }).join('')
  const label = escapeXml(`${language.label.toLowerCase()} · ${options.title}`)
  const cardFill = options.glass === 0 ? 1 : glassOpacity
  const cardStroke = Math.min(0.24, options.glass / 500)

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <defs>
      <linearGradient id="background" x1="0" y1="1" x2="1" y2="0">${backgroundStops}</linearGradient>
      <filter id="shadow" x="-20%" y="-20%" width="140%" height="150%"><feGaussianBlur stdDeviation="10"/></filter>
    </defs>
    <rect width="${width}" height="${height}" fill="url(#background)" opacity="${options.backgroundOpacity / 100}"/>
    <rect x="${cardX}" y="${cardY + 12}" width="${cardWidth}" height="${cardHeight}" rx="14" fill="#11140f" opacity=".14" filter="url(#shadow)"/>
    <rect x="${cardX}" y="${cardY}" width="${cardWidth}" height="${cardHeight}" rx="13" fill="${palette.background}" fill-opacity="${cardFill}" stroke="#ffffff" stroke-opacity="${cardStroke}"/>
    <circle cx="${cardX + 22}" cy="${cardY + 20}" r="4" fill="#f18b82"/>
    <circle cx="${cardX + 36}" cy="${cardY + 20}" r="4" fill="#f4c66a"/>
    <circle cx="${cardX + 50}" cy="${cardY + 20}" r="4" fill="#83c889"/>
    <text x="${width / 2}" y="${headerY}" text-anchor="middle" fill="${palette.muted}" font-family="Roboto Mono, monospace" font-size="10">${label}</text>
    <g fill="${palette.ink}" font-family="Roboto Mono, monospace" font-size="${textSize}" xml:space="preserve">${lineMarkup}</g>
  </svg>`
}

export async function renderCodeImage(options: RenderImageOptions) {
  const svg = makeSvg(options)
  const fontPath = await getFontPath()
  const png = new Resvg(svg, {
    fitTo: { mode: 'zoom', value: 2 },
    font: {
      fontFiles: [fontPath],
      loadSystemFonts: false,
      defaultFontFamily: 'Roboto Mono',
      monospaceFamily: 'Roboto Mono',
    },
  }).render().asPng()

  if (options.format === 'png') return Buffer.from(png)
  return sharp(png).flatten({ background: '#ffffff' }).jpeg({ quality: 92 }).toBuffer()
}

export const renderImageLanguages = [...new Set(Object.values(languageRegistry).map(language => language.label))]
export const renderImageThemes = Object.keys(themes)
export const renderImageBackgrounds = Object.keys(backgrounds)
export const resolveRenderLanguage = (language: string) => languageRegistry[language.toLowerCase()]
