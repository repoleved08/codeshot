<script setup lang="ts">
import hljs from 'highlight.js/lib/core'
import '@fontsource/iosevka/latin-400.css'
import alpineLakeImage from '../assets/backgrounds/alpine-lake.jpg'
import goldenHourImage from '../assets/backgrounds/golden-hour.jpg'
import greenHillsImage from '../assets/backgrounds/green-hills.jpg'
import nightSkyImage from '../assets/backgrounds/night-sky.jpg'
import tropicalImage from '../assets/backgrounds/tropical.jpg'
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

hljs.registerLanguage('bash', bash)
hljs.registerLanguage('cpp', cpp)
hljs.registerLanguage('css', css)
hljs.registerLanguage('go', go)
hljs.registerLanguage('java', java)
hljs.registerLanguage('javascript', javascript)
hljs.registerLanguage('json', json)
hljs.registerLanguage('kotlin', kotlin)
hljs.registerLanguage('markdown', markdown)
hljs.registerLanguage('php', php)
hljs.registerLanguage('python', python)
hljs.registerLanguage('ruby', ruby)
hljs.registerLanguage('rust', rust)
hljs.registerLanguage('sql', sql)
hljs.registerLanguage('swift', swift)
hljs.registerLanguage('typescript', typescript)
hljs.registerLanguage('xml', xml)
hljs.registerLanguage('yaml', yaml)

const zig: LanguageFn = (hljs) => ({
  name: 'Zig',
  keywords: 'align addrspace allowzero and anyframe anytype asm async await break callconv catch comptime const continue defer else enum errdefer error export extern fn for if inline noalias noinline nosuspend opaque or orelse packed pub resume return linksection struct suspend switch test threadlocal try union unreachable usingnamespace var volatile while',
  contains: [
    hljs.C_LINE_COMMENT_MODE,
    hljs.C_BLOCK_COMMENT_MODE,
    hljs.QUOTE_STRING_MODE,
    hljs.C_NUMBER_MODE,
    { className: 'built_in', begin: /\b(?:std|debug|print|Allocator|ArrayList|AutoHashMap|alloc|free)\b/ },
    { className: 'type', begin: /\b(?:u\d+|i\d+|f\d+|usize|isize|bool|void|anyerror|type)\b/ },
  ],
})
hljs.registerLanguage('zig', zig)

const code = ref(`const colors = ["#f9a8d4", "#c4b5fd", "#93c5fd"];
const gradient = \`linear-gradient(135deg, \${colors.join(", ")})\`;
console.log(gradient);`)

const language = ref('JavaScript')
const fileName = ref('untitled')
const theme = ref('Midnight')
const font = ref('Iosevka')
const fontSize = ref(15)
const padding = ref(48)
const backgroundOpacity = ref(100)
const glassEffect = ref(60)
const showLines = ref(true)
const background = ref('Aurora')
const backgroundMode = ref<'gradient' | 'image'>('image')
const imagePreset = ref('Golden hour')
const copied = ref(false)
const isExporting = ref(false)
const hasMounted = ref(false)
const saveState = ref<'saved' | 'saving' | 'error'>('saved')
const exportFormats = ['PNG', 'JPEG', 'JPG'] as const
const exportFormat = ref<(typeof exportFormats)[number]>('PNG')
const toast = useToast()
const storageKey = 'codeshot:workspace:v1'
let saveTimer: ReturnType<typeof setTimeout> | undefined

const languages = [
  'JavaScript', 'TypeScript', 'HTML', 'CSS', 'Vue', 'Python', 'Bash', 'JSON',
  'Go', 'Rust', 'Zig', 'Laravel', 'PHP', 'C++', 'Java', 'SQL', 'Ruby',
  'Swift', 'Kotlin', 'YAML', 'Markdown',
]
const languageIcons: Record<string, string> = {
  JavaScript: 'devicon:javascript',
  TypeScript: 'devicon:typescript',
  HTML: 'devicon:html5',
  CSS: 'devicon:css3',
  Vue: 'devicon:vuejs',
  Python: 'devicon:python',
  Bash: 'devicon:bash',
  JSON: 'devicon:json',
  Go: 'devicon:go',
  Rust: 'devicon:rust',
  Zig: 'devicon:zig',
  Laravel: 'devicon:laravel',
  PHP: 'devicon:php',
  'C++': 'devicon:cplusplus',
  Java: 'devicon:java',
  SQL: 'devicon:sqlite',
  Ruby: 'devicon:ruby',
  Swift: 'devicon:swift',
  Kotlin: 'devicon:kotlin',
  YAML: 'devicon:yaml',
  Markdown: 'devicon:markdown',
}
const languageIds: Record<string, string> = {
  JavaScript: 'javascript',
  TypeScript: 'typescript',
  HTML: 'xml',
  CSS: 'css',
  Python: 'python',
  Bash: 'bash',
  JSON: 'json',
  Vue: 'xml',
  Go: 'go',
  Rust: 'rust',
  Zig: 'zig',
  Laravel: 'php',
  PHP: 'php',
  'C++': 'cpp',
  Java: 'java',
  SQL: 'sql',
  Ruby: 'ruby',
  Swift: 'swift',
  Kotlin: 'kotlin',
  YAML: 'yaml',
  Markdown: 'markdown',
}
const samples: Record<string, string> = {
  JavaScript: code.value,
  TypeScript: `type Color = \`#\${string}\`;
const colors: Color[] = ["#f9a8d4", "#93c5fd"];
const gradient = \`linear-gradient(\${colors.join(", ")})\`;
console.log(gradient);`,
  HTML: `<main class="hero">
  <h1>Make something beautiful.</h1>
  <a href="/explore">Explore ↗</a>
</main>`,
  CSS: `.hero {
  display: grid;
  place-content: center;
  background: linear-gradient(#f9a8d4, #93c5fd);
}`,
  Vue: '<scr' + `ipt setup lang="ts">
const title = ref("Hello, Codeshot!")
</scr` + `ipt>

<template>
  <h1>{{ title }}</h1>
</template>`,
  Python: `colors = ["#f9a8d4", "#93c5fd"]
gradient = f"linear-gradient({', '.join(colors)})"
print(gradient)`,
  Bash: `set -euo pipefail
name="\${1:-world}"
printf 'Hello, %s!\\n' "$name"
echo "Welcome to Codeshot ✨"`,
  JSON: `{
  "name": "codeshot",
  "version": "1.0.0",
  "font": "Iosevka",
  "languages": ["js", "go", "rust"]
}`,
  Go: `package main
import "fmt"
func main() {
	fmt.Println("Hello, Codeshot!")
}`,
  Rust: `fn gradient(colors: &[&str]) -> String {
    format!("linear-gradient({})", colors.join(", "))
}

fn main() {
    println!("{}", gradient(&["#f9a8d4", "#93c5fd"]));
}`,
  Zig: `const std = @import("std");

pub fn main() !void {
    const color = "#f9a8d4";
    std.debug.print("Color: {s}\\n", .{color});
}`,
  Laravel: `use App\\Models\\Post;
use Illuminate\\Support\\Facades\\Route;

Route::get('/posts', fn () => Post::latest()->take(5)->get());`,
  PHP: `<?php

final class Palette
{
    public function gradient(array $colors): string
    {
        return 'linear-gradient(' . implode(', ', $colors) . ')';
    }
}`,
  'C++': `#include <iostream>
int main() {
    std::cout << "Hello, Codeshot!" << '\\n';
}`,
  Java: `import java.util.List;

public class Palette {
    public static void main(String[] args) {
        var colors = List.of("#f9a8d4", "#93c5fd");
        colors.forEach(System.out::println);
    }
}`,
  SQL: `SELECT
  posts.title,
  authors.name AS author
FROM posts
JOIN authors ON authors.id = posts.author_id
ORDER BY posts.created_at DESC;`,
  Ruby: `colors = ["#f9a8d4", "#93c5fd"]
gradient = "linear-gradient(#{colors.join(', ')})"
puts gradient`,
  Swift: `let colors = ["#f9a8d4", "#93c5fd"]
let gradient = "linear-gradient(\\(colors.joined(separator: ", ")))"
print(gradient)`,
  Kotlin: `val colors = listOf("#f9a8d4", "#93c5fd")
val gradient = "linear-gradient(\${colors.joinToString()})"
println(gradient)`,
  YAML: `name: codeshot
font: Iosevka
colors: ["#c4a1ff", "#a8d8a0"]
export: true`,
  Markdown: `# Code, made beautiful

Share a snippet in **style**.

\`\`\`js
console.log("Hello, Codeshot!");
\`\`\`
♥ Made for the love of code.`,
}
function selectLanguage(selected: string) {
  if (selected === language.value) return
  samples[language.value] = code.value
  language.value = selected
  code.value = samples[selected] ?? ''
}

function restoreWorkspace() {
  let receivedAgentSnippet = false
  try {
    const saved = localStorage.getItem(storageKey)
    if (saved) {
      const state = JSON.parse(saved) as Record<string, unknown>
      if (typeof state.code === 'string') code.value = state.code
      if (typeof state.language === 'string' && languages.includes(state.language)) language.value = state.language
      if (typeof state.fileName === 'string') fileName.value = state.fileName
      if (typeof state.theme === 'string' && themes.some(item => item.name === state.theme)) theme.value = state.theme
      if (typeof state.font === 'string' && fonts.includes(state.font)) font.value = state.font
      if (typeof state.fontSize === 'number') fontSize.value = Math.min(24, Math.max(11, state.fontSize))
      if (typeof state.padding === 'number') padding.value = Math.min(80, Math.max(24, state.padding))
      if (typeof state.backgroundOpacity === 'number') backgroundOpacity.value = Math.min(100, Math.max(0, state.backgroundOpacity))
      if (typeof state.glassEffect === 'number') glassEffect.value = Math.min(100, Math.max(0, state.glassEffect))
      if (typeof state.showLines === 'boolean') showLines.value = state.showLines
      if (typeof state.exportFormat === 'string' && exportFormats.includes(state.exportFormat as (typeof exportFormats)[number])) exportFormat.value = state.exportFormat as (typeof exportFormats)[number]
      if (typeof state.background === 'string' && backgrounds.some(item => item.name === state.background)) background.value = state.background
      if (state.backgroundMode === 'gradient' || state.backgroundMode === 'image') backgroundMode.value = state.backgroundMode
      if (typeof state.imagePreset === 'string' && imageBackgrounds.some(item => item.name === state.imagePreset)) imagePreset.value = state.imagePreset
    }
  } catch {
    // Storage can be unavailable in private or restricted browsing contexts.
  }
  try {
    const incoming = sessionStorage.getItem('codeshot:agent-input:v1')
    if (incoming) {
      const state = JSON.parse(incoming) as Record<string, unknown>
      if (typeof state.code === 'string' && typeof state.language === 'string' && languages.includes(state.language)) {
        code.value = state.code
        language.value = state.language
        if (typeof state.fileName === 'string') fileName.value = state.fileName
        receivedAgentSnippet = true
      }
      sessionStorage.removeItem('codeshot:agent-input:v1')
    }
  } catch {
    // Ignore malformed or unavailable handoff data.
  }
  if (receivedAgentSnippet) {
    toast.add({ title: 'Snippet ready', description: 'Review the preview, then copy or export your image.', color: 'success' })
    nextTick(() => document.getElementById('code-editor')?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }
}

onMounted(() => {
  restoreWorkspace()
  hasMounted.value = true
})

watch(
  [code, language, fileName, theme, font, fontSize, padding, backgroundOpacity, glassEffect, showLines, background, backgroundMode, imagePreset, exportFormat],
  () => {
    if (!hasMounted.value) return
    if (saveTimer) clearTimeout(saveTimer)
    saveState.value = 'saving'
    saveTimer = window.setTimeout(() => {
      try {
        localStorage.setItem(storageKey, JSON.stringify({
          code: code.value, language: language.value, fileName: fileName.value, theme: theme.value,
          font: font.value, fontSize: fontSize.value, padding: padding.value,
          backgroundOpacity: backgroundOpacity.value, glassEffect: glassEffect.value,
          showLines: showLines.value, background: background.value,
          backgroundMode: backgroundMode.value, imagePreset: imagePreset.value,
          exportFormat: exportFormat.value,
        }))
        saveState.value = 'saved'
      } catch {
        saveState.value = 'error'
      }
    }, 250)
  },
)

const themes = [
  { name: 'Midnight', bg: '#17191f', ink: '#e8e8ed', accent: '#c4a1ff', muted: '#747987' },
  { name: 'Nord', bg: '#202b38', ink: '#e5edf5', accent: '#88c0d0', muted: '#718096' },
  { name: 'Dracula', bg: '#282a36', ink: '#f8f8f2', accent: '#bd93f9', muted: '#858598' },
  { name: 'Paper', bg: '#faf8f3', ink: '#34332f', accent: '#b05c3b', muted: '#99958c' },
  { name: 'Olive', bg: '#20231e', ink: '#e8e9df', accent: '#c4d27a', muted: '#818577' },
]
const fonts = ['Iosevka', 'JetBrains Mono', 'Fira Code', 'IBM Plex Mono', 'Source Code Pro']
const backgrounds = [
  { name: 'Aurora', css: 'linear-gradient(135deg, #dce8d2, #d9d9eb 52%, #f2d7ce)', colors: ['#dce8d2', '#d9d9eb', '#f2d7ce'] },
  { name: 'Peach', css: 'linear-gradient(135deg, #f8d1b5, #f2b8b1 48%, #e8c4d6)', colors: ['#f8d1b5', '#f2b8b1', '#e8c4d6'] },
  { name: 'Ocean', css: 'linear-gradient(135deg, #b8dfdd, #b9d2ed 52%, #d0c8eb)', colors: ['#b8dfdd', '#b9d2ed', '#d0c8eb'] },
  { name: 'Citrus', css: 'linear-gradient(135deg, #e4e8b8, #c7dfc2 52%, #b9dcd4)', colors: ['#e4e8b8', '#c7dfc2', '#b9dcd4'] },
  { name: 'Berry', css: 'linear-gradient(135deg, #e7bdd3, #d0bce8 52%, #b9cbea)', colors: ['#e7bdd3', '#d0bce8', '#b9cbea'] },
  { name: 'Nightfall', css: 'linear-gradient(135deg, #48516f, #665277 52%, #a16270)', colors: ['#48516f', '#665277', '#a16270'] },
  { name: 'Lemonade', css: 'linear-gradient(135deg, #f2e6b7, #f2c7ae 52%, #eeb9b9)', colors: ['#f2e6b7', '#f2c7ae', '#eeb9b9'] },
]
const imageBackgrounds = [
  { name: 'Golden hour', src: goldenHourImage },
  { name: 'Alpine lake', src: alpineLakeImage },
  { name: 'Night sky', src: nightSkyImage },
  { name: 'Green hills', src: greenHillsImage },
  { name: 'Tropical', src: tropicalImage },
]
const activeTheme = computed(() => themes.find(item => item.name === theme.value) ?? themes[0]!)
const activeLanguageIcon = computed(() => languageIcons[language.value] ?? 'devicon:devicon')
const activeBackground = computed(() => backgrounds.find(item => item.name === background.value) ?? backgrounds[0]!)
const activeImage = computed(() => imageBackgrounds.find(item => item.name === imagePreset.value) ?? imageBackgrounds[0]!)
const stageGradient = computed(() => `linear-gradient(135deg, ${activeBackground.value.colors.map((color, index) => `${color} ${Math.round(index * 100 / (activeBackground.value.colors.length - 1))}%`).join(', ')})`)
const glassOpacity = computed(() => 1 - glassEffect.value * 0.0045)
const glassBlur = computed(() => `${glassEffect.value * 0.18}px`)
const lines = computed(() => code.value.split('\n'))
const imageCache = new Map<string, Promise<HTMLImageElement>>()
const highlightedCode = computed(() => hljs.highlight(code.value, {
  language: languageIds[language.value] ?? 'plaintext',
  ignoreIllegals: true,
}).value)

function syntaxColor(classes: string) {
  const paper = theme.value === 'Paper'
  if (/comment|quote|string|regexp|template-tag/.test(classes)) return paper ? '#36745c' : '#a8d8a0'
  if (/keyword|meta|selector-tag|doctag/.test(classes)) return paper ? '#7446a8' : '#c4a1ff'
  if (/number|literal|symbol|bullet/.test(classes)) return paper ? '#a35c20' : '#f2bd7d'
  if (/title|built_in|type|class|function/.test(classes)) return paper ? '#246d9b' : '#8fc5f2'
  if (/attr|attribute|property|variable|params/.test(classes)) return paper ? '#a64268' : '#efb6d2'
  return activeTheme.value.ink
}

function hexToRgba(hex: string, alpha: number) {
  const value = hex.replace('#', '')
  const red = Number.parseInt(value.slice(0, 2), 16)
  const green = Number.parseInt(value.slice(2, 4), 16)
  const blue = Number.parseInt(value.slice(4, 6), 16)
  return `rgba(${red}, ${green}, ${blue}, ${alpha})`
}

function loadBackgroundImage(src: string) {
  if (!imageCache.has(src)) {
    imageCache.set(src, new Promise((resolve, reject) => {
      const image = new Image()
      image.crossOrigin = 'anonymous'
      image.onload = () => resolve(image)
      image.onerror = reject
      image.src = src
    }))
  }
  return imageCache.get(src)!
}

function drawCover(context: CanvasRenderingContext2D, image: HTMLImageElement, width: number, height: number) {
  const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight)
  const cropWidth = width / scale
  const cropHeight = height / scale
  const cropX = (image.naturalWidth - cropWidth) / 2
  const cropY = (image.naturalHeight - cropHeight) / 2
  context.drawImage(image, cropX, cropY, cropWidth, cropHeight, 0, 0, width, height)
}

function syncScroll(event: Event) {
  const textarea = event.target as HTMLTextAreaElement
  const highlight = document.querySelector('.code-content') as HTMLElement | null
  if (highlight) {
    highlight.scrollTop = textarea.scrollTop
    highlight.scrollLeft = textarea.scrollLeft
  }
}

function handleEditorKeydown(event: KeyboardEvent) {
  const input = event.target as HTMLTextAreaElement
  if (event.key === 'Tab' || event.key === 'Enter') {
    event.preventDefault()
    const start = input.selectionStart
    const end = input.selectionEnd
    let insertion = '  '
    if (event.key === 'Enter') {
      const lineStart = code.value.lastIndexOf('\n', start - 1) + 1
      const indent = code.value.slice(lineStart, start).match(/^\s*/)?.[0] ?? ''
      const previous = code.value[start - 1]
      insertion = `\n${indent}${previous && '([{'.includes(previous) ? '  ' : ''}`
    }
    code.value = code.value.slice(0, start) + insertion + code.value.slice(end)
    nextTick(() => {
      input.selectionStart = input.selectionEnd = start + insertion.length
    })
  }
}

async function copyCode() {
  try {
    await navigator.clipboard.writeText(code.value)
    copied.value = true
    toast.add({ title: 'Code copied', description: 'Your snippet is ready to paste.', color: 'success' })
    window.setTimeout(() => copied.value = false, 1600)
  } catch {
    copied.value = false
    toast.add({ title: 'Could not copy code', description: 'Check clipboard permissions and try again.', color: 'error' })
  }
}

async function exportImage(action: 'download' | 'copy' = 'download') {
  if (isExporting.value) return
  isExporting.value = true
  try {
  await document.fonts.load(`${fontSize.value}px "${font.value}"`)
  const canvas = document.createElement('canvas')
  const scale = 2
  const lineHeight = fontSize.value * 1.8
  const gutter = showLines.value ? 46 : 0
  const width = Math.max(440, ...lines.value.map(line => line.length * fontSize.value * 0.62)) + padding.value * 2 + gutter + 36
  const height = 20 + 27 + 18 + 20 + 26 + lines.value.length * lineHeight + 36
  canvas.width = width * scale
  canvas.height = height * scale
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas is unavailable')
  ctx.scale(scale, scale)
  if (action === 'download' && exportFormat.value !== 'PNG') {
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, width, height)
  }
  if (backgroundMode.value === 'image') {
    try {
      const image = await loadBackgroundImage(activeImage.value.src)
      ctx.globalAlpha = backgroundOpacity.value / 100
      drawCover(ctx, image, width, height)
      ctx.globalAlpha = 1
    } catch {
      ctx.globalAlpha = 1
    }
  } else {
    const gradient = ctx.createLinearGradient(0, height, width, 0)
    activeBackground.value.colors.forEach((color, index) => gradient.addColorStop(index / (activeBackground.value.colors.length - 1), color))
    ctx.fillStyle = gradient
    ctx.globalAlpha = backgroundOpacity.value / 100
    ctx.fillRect(0, 0, width, height)
    ctx.globalAlpha = 1
  }
  const cardX = 18
  const cardY = 18
  const cardWidth = width - 36
  const cardHeight = height - 36
  if (glassEffect.value > 0) {
    const frosted = document.createElement('canvas')
    frosted.width = cardWidth * scale
    frosted.height = cardHeight * scale
    const frostContext = frosted.getContext('2d')
    if (frostContext) {
      frostContext.filter = `blur(${glassEffect.value * 0.18 * scale}px)`
      frostContext.drawImage(canvas, cardX * scale, cardY * scale, cardWidth * scale, cardHeight * scale, 0, 0, frosted.width, frosted.height)
      ctx.save()
      ctx.beginPath()
      ctx.roundRect(cardX, cardY, cardWidth, cardHeight, 9)
      ctx.clip()
      ctx.drawImage(frosted, cardX, cardY, cardWidth, cardHeight)
      ctx.restore()
    }
  }
  ctx.fillStyle = hexToRgba(activeTheme.value.bg, glassOpacity.value)
  ctx.beginPath()
  ctx.roundRect(cardX, cardY, cardWidth, cardHeight, 9)
  ctx.fill()
  if (glassEffect.value > 0) {
    ctx.strokeStyle = `rgba(255, 255, 255, ${glassEffect.value / 500})`
    ctx.lineWidth = 1
    ctx.stroke()
  }
  ctx.font = '12px Arial'
  ctx.fillStyle = '#f18b82'; ctx.beginPath(); ctx.arc(cardX + 22, cardY + 20, 4, 0, Math.PI * 2); ctx.fill()
  ctx.fillStyle = '#f4c66a'; ctx.beginPath(); ctx.arc(cardX + 36, cardY + 20, 4, 0, Math.PI * 2); ctx.fill()
  ctx.fillStyle = '#83c889'; ctx.beginPath(); ctx.arc(cardX + 50, cardY + 20, 4, 0, Math.PI * 2); ctx.fill()
  ctx.fillStyle = activeTheme.value.muted
  ctx.textAlign = 'center'
  ctx.font = '10px Arial'
  const label = `${language.value.toLowerCase()} · ${fileName.value || 'untitled'}`
  ctx.fillText(label, width / 2, cardY + 24)
  ctx.fillStyle = activeTheme.value.muted
  ctx.textAlign = 'left'
  ctx.font = `${fontSize.value}px "${font.value}", monospace`
  lines.value.forEach((line, index) => {
    const y = cardY + 20 + 27 + 18 + fontSize.value * 1.2 + index * lineHeight
    let x = cardX + padding.value + gutter
    if (showLines.value) {
      ctx.fillStyle = activeTheme.value.muted
      ctx.textAlign = 'right'
      ctx.fillText(String(index + 1), cardX + padding.value, y)
      ctx.textAlign = 'left'
    }
    const highlighted = document.createElement('span')
    highlighted.innerHTML = hljs.highlight(line, {
      language: languageIds[language.value] ?? 'plaintext',
      ignoreIllegals: true,
    }).value
    const walker = document.createTreeWalker(highlighted, NodeFilter.SHOW_TEXT)
    let node: Node | null
    while ((node = walker.nextNode())) {
      const text = node.textContent ?? ''
      const token = node.parentElement?.closest('[class*="hljs-"]')
      ctx.fillStyle = syntaxColor(token?.className ?? '')
      ctx.fillText(text, x, y)
      x += ctx.measureText(text).width
    }
  })
  const safeName = (fileName.value.trim() || 'untitled').replace(/[^\w.-]+/g, '-').replace(/^-+|-+$/g, '')
  if (action === 'copy') {
    if (!navigator.clipboard?.write || typeof ClipboardItem === 'undefined') {
      throw new Error('Image clipboard access is not supported by this browser')
    }
    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((result) => {
        if (result) resolve(result)
        else reject(new Error('Could not create PNG image'))
      }, 'image/png')
    })
    await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })])
    toast.add({ title: 'Image copied', description: 'Your screenshot is ready to paste.', color: 'success' })
  } else {
    const extension = exportFormat.value.toLowerCase()
    const mimeType = extension === 'png' ? 'image/png' : 'image/jpeg'
    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((result) => {
        if (result) resolve(result)
        else reject(new Error(`Could not create ${extension.toUpperCase()} image`))
      }, mimeType, 0.92)
    })
    const link = document.createElement('a')
    link.download = `${safeName || 'untitled'}.${extension}`
    link.href = URL.createObjectURL(blob)
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(link.href), 1000)
    toast.add({ title: 'Image downloaded', description: `${link.download} is ready to share.`, color: 'success' })
  }
  } catch {
    toast.add({
      title: action === 'copy' ? 'Could not copy image' : 'Export failed',
      description: action === 'copy'
        ? 'Clipboard image access may not be supported here. Try downloading the PNG instead.'
        : 'Please try again. If the issue continues, try a smaller snippet.',
      color: 'error',
    })
  } finally {
    isExporting.value = false
  }
}

function downloadImage() {
  return exportImage('download')
}

function copyImage() {
  return exportImage('copy')
}
</script>

<template>
  <div class="page-shell">
    <header class="topbar">
      <a class="brand" href="#" aria-label="Codeshot home">
        <span class="brand-mark"><span></span><span></span><span></span></span>
        <span>code<span class="brand-light">shot</span></span>
      </a>
      <div class="topbar-right">
        <span class="saved" role="status" aria-live="polite"><i></i>{{ saveState === 'saving' ? 'Saving…' : saveState === 'error' ? 'Could not save locally' : 'Saved in this browser' }}</span>
        <span class="language-indicator" :title="`${language} selected`" :aria-label="`${language} selected`">
          <UIcon :name="activeLanguageIcon" aria-hidden="true" />
          <span>{{ language }}</span>
        </span>
        <UColorModeButton aria-label="Toggle light and dark theme" title="Toggle light and dark theme" size="sm" />
        <UButton class="share-button" color="neutral" variant="solid" size="sm" :loading="isExporting" @click="downloadImage">
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 13V3m0 0L6.5 6.5M10 3l3.5 3.5M4 11v5h12v-5" /></svg> Export {{ exportFormat }}
        </UButton>
      </div>
    </header>

    <main class="workspace">
      <section class="intro">
        <div class="eyebrow"><span></span> A little tool for your code</div>
        <h1>Make code <em>look good.</em></h1>
        <p>Paste or write code, make it yours, then download a share-ready image.</p>
      </section>

      <nav class="workflow-nav" aria-label="Create your image">
        <a href="#code-editor"><span>01</span><span>Write code</span></a>
        <span class="workflow-arrow" aria-hidden="true">→</span>
        <a href="#style-controls"><span>02</span><span>Make it yours</span></a>
        <span class="workflow-arrow" aria-hidden="true">→</span>
        <a href="#export-actions"><span>03</span><span>Export & share</span></a>
      </nav>

      <section id="code-editor" class="editor-card">
        <div class="toolbar">
          <div class="toolbar-left">
            <USelectMenu
              :model-value="language"
              :items="languages"
              :search-input="{ placeholder: 'Search languages…' }"
              aria-label="Choose code language"
              class="language-menu"
              @update:model-value="selectLanguage"
            />
            <UButton class="sample-button" color="neutral" variant="ghost" size="xs" @click="code = samples[language] ?? ''">
              Load example
            </UButton>
            <span class="toolbar-divider"></span>
            <div class="theme-dots" aria-label="Choose a theme">
              <button v-for="item in themes" :key="item.name" :title="item.name" :aria-label="`${item.name} theme`" :class="{ active: theme === item.name }" :style="{ '--dot': item.bg, '--ring': item.accent }" @click="theme = item.name"></button>
            </div>
          </div>
          <div class="toolbar-right">
            <USelectMenu v-model="font" :items="fonts" aria-label="Choose code font" class="font-menu" />
            <span class="toolbar-divider"></span>
            <button class="icon-button" aria-label="Decrease font size" title="Decrease font size" @click="fontSize = Math.max(11, fontSize - 1)">−</button>
            <span class="size-value">{{ fontSize }}<small>px</small></span>
            <button class="icon-button" aria-label="Increase font size" title="Increase font size" @click="fontSize = Math.min(24, fontSize + 1)">+</button>
          </div>
        </div>

        <div id="preview" class="stage" :class="{ 'is-transparent': backgroundOpacity < 100 }">
          <div class="stage-art" :style="{ opacity: backgroundOpacity / 100 }" aria-hidden="true">
            <img v-if="backgroundMode === 'image'" class="stage-photo" :src="activeImage.src" alt="">
            <div v-else class="stage-gradient" :style="{ backgroundImage: stageGradient }"></div>
          </div>
          <div class="shot-wrap">
            <div class="code-shot" :data-theme="theme" :style="{ '--shot-bg': hexToRgba(activeTheme.bg, glassOpacity), '--shot-ink': activeTheme.ink, '--shot-muted': activeTheme.muted, '--shot-font': font, '--shot-size': `${fontSize}px`, '--shot-padding': `${padding}px`, '--shot-blur': glassBlur, '--line-count': lines.length }">
              <div class="shot-header">
                <div class="window-dots"><i></i><i></i><i></i></div>
                <span class="file-label">{{ language.toLowerCase() }} <span class="file-dot">·</span> <input v-model="fileName" class="file-name-input" aria-label="Snippet title" placeholder="untitled" :style="{ width: `${Math.max(7, (fileName || 'untitled').length + 1)}ch` }"></span>
                <UButton class="copy-button" color="neutral" variant="ghost" size="xs" :aria-label="copied ? 'Code copied' : 'Copy code'" @click="copyCode">
                  <svg v-if="!copied" viewBox="0 0 18 18" aria-hidden="true"><rect x="6" y="5" width="9" height="10" rx="1.5"/><path d="M12 5V3.8A.8.8 0 0 0 11.2 3H4.8a.8.8 0 0 0-.8.8v7.4a.8.8 0 0 0 .8.8H6"/></svg><svg v-else viewBox="0 0 18 18" aria-hidden="true"><path d="m4 9 3.2 3.2L14 5.5"/></svg>{{ copied ? 'Copied!' : 'Copy' }}
                </UButton>
              </div>
              <div class="code-body">
                <div v-if="showLines" class="line-numbers" aria-hidden="true"><span v-for="(_, index) in lines" :key="index">{{ index + 1 }}</span></div>
                <div class="code-editor">
                  <div class="code-content" aria-hidden="true">
                    <pre><code v-html="highlightedCode || '&nbsp;'"></code></pre>
                  </div>
                  <textarea v-model="code" class="code-input" aria-label="Edit code" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" @scroll="syncScroll" @keydown="handleEditorKeydown"></textarea>
                </div>
              </div>
            </div>
            <div class="shot-shadow"></div>
          </div>
        </div>

        <div id="style-controls" class="bottom-controls">
          <div class="control-group">
            <div class="background-tabs" role="tablist" aria-label="Background type">
              <button type="button" role="tab" :aria-selected="backgroundMode === 'gradient'" :class="{ active: backgroundMode === 'gradient' }" @click="backgroundMode = 'gradient'">Gradients</button>
              <button type="button" role="tab" :aria-selected="backgroundMode === 'image'" :class="{ active: backgroundMode === 'image' }" @click="backgroundMode = 'image'">Photos</button>
            </div>
            <div v-if="backgroundMode === 'gradient'" class="background-swatches">
              <button v-for="item in backgrounds" :key="item.name" class="swatch" :class="{ selected: background === item.name }" :style="{ background: item.css }" :title="item.name" :aria-label="`${item.name} gradient`" @click="background = item.name"></button>
            </div>
            <div v-else class="background-swatches photo-swatches">
              <button v-for="item in imageBackgrounds" :key="item.name" class="photo-swatch" :class="{ selected: imagePreset === item.name }" type="button" :title="item.name" :aria-label="`${item.name} background photo`" @click="imagePreset = item.name">
                <img :src="item.src" alt="" loading="lazy">
                <span>{{ item.name }}</span>
              </button>
            </div>
          </div>
          <span class="bottom-divider"></span>
          <div class="control-group padding-control">
            <span class="control-label">Padding</span>
            <USlider v-model="padding" class="setting-slider padding-slider" color="neutral" :min="24" :max="80" :step="4" aria-label="Preview padding" />
            <output class="setting-value">{{ padding }}px</output>
          </div>
          <div class="control-group range-control">
            <label for="background-opacity">BG opacity</label>
            <USlider v-model="backgroundOpacity" class="setting-slider" color="neutral" :min="0" :max="100" :step="5" aria-label="Background opacity" />
            <output>{{ backgroundOpacity }}%</output>
          </div>
          <div class="control-group range-control glass-control">
            <label for="glass-effect">Glass</label>
            <USlider v-model="glassEffect" class="setting-slider" color="neutral" :min="0" :max="100" :step="5" aria-label="Glass effect intensity" />
            <output>{{ glassEffect }}%</output>
          </div>
          <span class="bottom-divider optional-divider"></span>
          <label class="toggle-control"><input v-model="showLines" type="checkbox"><span class="toggle"></span><span>Line numbers</span></label>
          <div class="bottom-spacer"></div>
          <div id="export-actions" class="export-actions">
            <USelectMenu v-model="exportFormat" :items="exportFormats" aria-label="Export image format" class="format-menu" />
            <UButton class="copy-image-button" color="neutral" variant="outline" size="sm" :loading="isExporting" @click="copyImage">
              <svg viewBox="0 0 20 20" aria-hidden="true"><rect x="6" y="6" width="10" height="11" rx="1.5"/><path d="M13 6V4.5A1.5 1.5 0 0 0 11.5 3h-7A1.5 1.5 0 0 0 3 4.5v9A1.5 1.5 0 0 0 4.5 14H6"/></svg> Copy PNG
            </UButton>
            <UButton class="download-button" color="neutral" variant="solid" size="sm" :loading="isExporting" @click="downloadImage">
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3v9m0 0 3.5-3.5M10 12 6.5 8.5M4 13v3h12v-3"/></svg> {{ isExporting ? 'Preparing…' : `Download ${exportFormat}` }} <span>↗</span>
            </UButton>
          </div>
        </div>
      </section>

      <footer class="footer">
        <span>Made for the love of code <span class="heart">♥</span></span>
        <span>Free, forever. No account needed.</span>
        <NuxtLink class="agent-link" to="/agent">Agent-friendly mode</NuxtLink>
        <span class="footer-credit">Developed &amp; maintained by <a href="https://techxtrasol.com" target="_blank" rel="noreferrer">TechXtraSol</a> · @techxtrasol.com</span>
      </footer>
    </main>
  </div>
</template>

<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Fira+Code:wght@400;500&family=IBM+Plex+Mono:wght@400;500&family=JetBrains+Mono:wght@400;500&family=Source+Code+Pro:wght@400;500&display=swap');

:root { font-family: 'DM Sans', sans-serif; color: #22251f; background: #f7f7f3; font-synthesis: none; }
* { box-sizing: border-box; }
body { margin: 0; min-width: 360px; }
button, select { font: inherit; }
button { cursor: pointer; }
.page-shell { min-height: 100vh; background-color: #f7f7f3; background-image: radial-gradient(#d9dbd2 0.65px, transparent 0.65px); background-size: 16px 16px; }
.topbar { height: 74px; display: flex; justify-content: space-between; align-items: center; padding: 0 5.2%; border-bottom: 1px solid #e8e9e2; background: rgba(250,250,247,.9); }
.brand { display: flex; align-items: center; gap: 10px; color: #292d27; text-decoration: none; font-size: 18px; font-weight: 700; letter-spacing: -1px; }
.brand-light { font-weight: 400; color: #777d71; }
.brand-mark { width: 24px; height: 24px; display: flex; align-items: center; justify-content: center; gap: 2px; border-radius: 7px; background: #262b24; }
.brand-mark span { width: 2px; border-radius: 2px; background: #c4d27a; }
.brand-mark span:nth-child(1) { height: 7px; }.brand-mark span:nth-child(2) { height: 13px; }.brand-mark span:nth-child(3) { height: 9px; }
.topbar-right { display: flex; align-items: center; gap: 24px; }
.saved { color: #858a7f; font-size: 11px; }.saved i { display: inline-block; width: 6px; height: 6px; margin: 0 7px 1px 0; border-radius: 50%; background: #8aaa73; }
.share-button, .download-button { display: flex; align-items: center; gap: 9px; border: 0; border-radius: 7px; background: #292e26; color: #f8f8f4; font-size: 12px; font-weight: 600; transition: background .2s, transform .2s; }
.share-button { padding: 10px 15px; }.share-button:hover, .download-button:hover { background: #424a3b; transform: translateY(-1px); }
.share-button svg, .download-button svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }
.workspace { width: min(1050px, calc(100% - 48px)); margin: 0 auto; }
.intro { padding: 44px 0 28px; text-align: center; }
.eyebrow { color: #818778; text-transform: uppercase; font: 10px 'DM Mono', monospace; letter-spacing: 1.25px; }.eyebrow span { display: inline-block; width: 6px; height: 6px; margin: 0 7px 1px 0; border-radius: 50%; background: #aabe82; }
h1 { margin: 12px 0 6px; color: #292d27; font-size: clamp(32px, 4vw, 43px); line-height: 1.1; letter-spacing: -2.3px; font-weight: 600; }h1 em { color: #8a9a67; font-family: Georgia, serif; font-weight: 400; }
.intro p { margin: 9px 0 0; color: #8b8f84; font-size: 13px; }
.editor-card { overflow: hidden; border: 1px solid #e4e5dd; border-radius: 11px; background: #fff; box-shadow: 0 12px 40px rgba(45,51,39,.055); }
.toolbar { height: 54px; padding: 0 20px; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #edeee8; }
.toolbar-left, .toolbar-right, .theme-dots { display: flex; align-items: center; }.toolbar-left, .toolbar-right { gap: 14px; }
.select-wrap { position: relative; display: inline-flex; align-items: center; min-height: 32px; padding: 0 10px; border: 1px solid #e7e9e1; border-radius: 6px; background: #fafbf8; transition: border-color .18s, background .18s, box-shadow .18s; }.select-wrap:focus-within { border-color: #aab692; background: #fff; box-shadow: 0 0 0 3px rgba(153,170,126,.13); }
.custom-dropdown { z-index: 5; padding: 0; }.custom-dropdown:has(.dropdown-panel) { z-index: 20; border-color: #aab692; background: #fff; box-shadow: 0 0 0 3px rgba(153,170,126,.13); }.dropdown-trigger { display: flex; min-width: 0; height: 32px; align-items: center; gap: 15px; justify-content: space-between; padding: 0 10px; border: 0; border-radius: 5px; color: #41463c; background: transparent; font-size: 11px; font-weight: 600; white-space: nowrap; cursor: pointer; }.dropdown-trigger:hover { color: #697b4e; }.dropdown-trigger:focus-visible { outline: 0; }.dropdown-trigger svg { width: 12px; flex: 0 0 12px; fill: none; stroke: #8f938a; stroke-width: 1.5; transition: transform .18s; }.dropdown-trigger[aria-expanded="true"] svg { transform: rotate(180deg); }.language-select .dropdown-trigger { min-width: 112px; }.font-trigger { gap: 12px; font: 10px 'DM Mono', monospace; font-weight: 400; }
.dropdown-panel { position: absolute; z-index: 40; top: calc(100% + 9px); left: 0; width: 260px; overflow: hidden; padding: 8px; border: 1px solid #e5e7df; border-radius: 10px; background: #fff; box-shadow: 0 16px 40px rgba(32,38,29,.16), 0 3px 8px rgba(32,38,29,.06); animation: dropdown-in .14s ease-out; }.font-select .dropdown-panel { right: 0; left: auto; width: 270px; }
@keyframes dropdown-in { from { opacity: 0; transform: translateY(-4px) scale(.99); } to { opacity: 1; transform: translateY(0) scale(1); } }
.dropdown-search { display: flex; height: 35px; align-items: center; gap: 8px; padding: 0 9px; border: 1px solid #e8eae4; border-radius: 6px; background: #f8f9f6; }.dropdown-search:focus-within { border-color: #aab692; background: #fff; box-shadow: 0 0 0 2px rgba(153,170,126,.12); }.dropdown-search svg { width: 15px; height: 15px; flex: 0 0 15px; fill: none; stroke: #92988b; stroke-width: 1.5; stroke-linecap: round; }.dropdown-search input { width: 100%; min-width: 0; padding: 0; border: 0; outline: 0; color: #393e35; background: transparent; font: 11px 'DM Sans', sans-serif; }.dropdown-search input::placeholder { color: #a0a498; }.dropdown-search kbd, .dropdown-foot kbd { padding: 2px 4px; border: 1px solid #e4e6df; border-radius: 3px; color: #8b9085; background: #fff; font: 9px 'DM Mono', monospace; }
.dropdown-options { max-height: 270px; overflow-y: auto; padding: 5px 0; scrollbar-color: #d7dbd0 transparent; scrollbar-width: thin; }.dropdown-option { display: flex; width: 100%; min-height: 32px; align-items: center; gap: 10px; padding: 0 9px; border: 0; border-radius: 5px; color: #555b50; background: transparent; text-align: left; font-size: 11px; cursor: pointer; transition: color .12s, background .12s; }.dropdown-option:hover, .dropdown-option:focus-visible { outline: 0; color: #343b2b; background: #f3f5ef; }.dropdown-option.selected { color: #53643c; background: #f0f3e9; font-weight: 600; }.option-label { flex: 1; }.option-check { color: #819364; font-size: 12px; }.empty-options { padding: 20px 8px; color: #91968a; text-align: center; font-size: 11px; }.dropdown-foot { display: flex; min-height: 27px; align-items: center; justify-content: space-between; padding: 5px 8px 0; border-top: 1px solid #f0f1ed; color: #a0a498; font-size: 9px; }.dropdown-foot span:last-child { display: flex; align-items: center; gap: 3px; }.panel-heading { display: flex; align-items: center; justify-content: space-between; padding: 7px 9px 9px; color: #52584c; font-size: 11px; font-weight: 600; }.panel-heading span:last-child { color: #adb1a5; font: 8px 'DM Mono', monospace; letter-spacing: .8px; }.font-option { min-height: 39px; }.font-name { flex: 1; }.font-sample { color: #9a9e94; font-size: 10px; font-weight: 400; }
.toolbar-divider, .bottom-divider { height: 20px; width: 1px; background: #e9eae4; }.theme-dots { gap: 8px; }.theme-dots button { width: 15px; height: 15px; padding: 0; border: 2px solid #fff; border-radius: 50%; outline: 1px solid transparent; background: var(--dot); }.theme-dots button.active { outline-color: var(--ring); }
.font-select .dropdown-trigger { max-width: 145px; font-family: 'DM Mono', monospace; font-size: 10px; font-weight: 400; }.icon-button { width: 22px; height: 22px; border: 0; border-radius: 4px; background: transparent; color: #676d60; font-size: 16px; }.icon-button:hover { background: #f1f2ed; }.size-value { color: #656b5f; font: 10px 'DM Mono', monospace; }.size-value small { margin-left: 2px; color: #a0a398; font-size: 9px; }
.stage { position: relative; min-height: 347px; padding: 28px 38px 22px; display: flex; flex-direction: column; align-items: center; justify-content: center; overflow: hidden; background-color: #f1f2ed; background-image: conic-gradient(#e7e8e2 25%, #f8f9f6 0 50%, #e7e8e2 0 75%, #f8f9f6 0); background-size: 24px 24px; }.stage-art { position: absolute; z-index: 0; inset: 0; overflow: hidden; transition: opacity .2s; }.stage-photo, .stage-gradient { position: absolute; inset: 0; display: block; width: 100%; height: 100%; }.stage-photo { object-fit: cover; object-position: center; }.stage-gradient { background-position: center; background-size: cover; }.shot-wrap { position: relative; z-index: 1; width: min(100%, 800px); }.code-shot { position: relative; z-index: 1; padding: 20px var(--shot-padding) 26px; border: 1px solid rgba(255,255,255,.2); border-radius: 8px; background: var(--shot-bg); color: var(--shot-ink); box-shadow: 0 14px 35px rgba(15,17,14,.17); backdrop-filter: blur(var(--shot-blur)) saturate(1.2); -webkit-backdrop-filter: blur(var(--shot-blur)) saturate(1.2); transition: background .2s, padding .2s, backdrop-filter .2s; }
.shot-header { height: 27px; margin-bottom: 18px; display: grid; grid-template-columns: 1fr auto 1fr; align-items: start; }.window-dots { display: flex; gap: 6px; padding-top: 6px; }.window-dots i { width: 8px; height: 8px; border-radius: 50%; background: #f18b82; }.window-dots i:nth-child(2) { background: #f4c66a; }.window-dots i:nth-child(3) { background: #83c889; }
.file-label { color: var(--shot-muted); font: 10px 'DM Mono', monospace; white-space: nowrap; }.file-dot { padding: 0 3px; color: #888b94; }.file-name-input { max-width: 180px; padding: 1px 0; border: 0; border-bottom: 1px solid transparent; outline: 0; color: inherit; background: transparent; font: inherit; }.file-name-input:hover, .file-name-input:focus { border-bottom-color: var(--shot-muted); }.file-name-input::placeholder { color: var(--shot-muted); opacity: .8; }
.copy-button { justify-self: end; display: flex; align-items: center; gap: 5px; padding: 4px 7px; margin-top: -4px; border: 1px solid rgba(255,255,255,.13); border-radius: 4px; color: var(--shot-muted); background: rgba(255,255,255,.04); font-size: 9px; }.copy-button:hover { color: var(--shot-ink); }.copy-button svg { width: 12px; height: 12px; fill: none; stroke: currentColor; stroke-width: 1.3; stroke-linecap: round; stroke-linejoin: round; }
.code-body { display: flex; align-items: flex-start; }.line-numbers { display: flex; flex: 0 0 36px; flex-direction: column; margin-right: 13px; color: var(--shot-muted); opacity: .58; text-align: right; font: var(--shot-size)/1.8 var(--shot-font), monospace; }.line-numbers span { min-height: 1.8em; }.code-editor { position: relative; min-width: 0; flex: 1; height: calc(var(--shot-size) * 1.8 * var(--line-count)); overflow: hidden; }.code-content, .code-input { position: absolute; inset: 0; overflow: auto; margin: 0; padding: 0; border: 0; white-space: pre; font: var(--shot-size)/1.8 var(--shot-font), monospace; tab-size: 2; }.code-content { color: var(--shot-ink); pointer-events: none; scrollbar-width: none; }.code-content::-webkit-scrollbar { display: none; }.code-content pre { min-height: 1.8em; margin: 0; white-space: pre; }.code-content code { font: inherit; }.code-input { z-index: 1; width: 100%; height: 100%; resize: none; outline: 0; color: transparent; caret-color: var(--shot-ink); background: transparent; -webkit-text-fill-color: transparent; }.code-input::selection { background: rgba(151,170,203,.32); }.shot-shadow { position: absolute; z-index: 0; inset: 12px -10px -9px; border-radius: 9px; background: rgba(39,45,35,.07); filter: blur(7px); }
.code-content .hljs-comment, .code-content .hljs-quote { color: #858a98; }.code-content .hljs-keyword, .code-content .hljs-meta { color: #c4a1ff; }.code-content .hljs-string, .code-content .hljs-regexp, .code-content .hljs-template-tag { color: #a8d8a0; }.code-content .hljs-number, .code-content .hljs-literal { color: #f2bd7d; }.code-content .hljs-title, .code-content .hljs-built_in, .code-content .hljs-type { color: #8fc5f2; }.code-content .hljs-attr, .code-content .hljs-attribute, .code-content .hljs-property, .code-content .hljs-variable { color: #efb6d2; }
.code-shot[data-theme="Paper"] .code-content .hljs-comment, .code-shot[data-theme="Paper"] .code-content .hljs-quote { color: #8d887c; }.code-shot[data-theme="Paper"] .code-content .hljs-keyword, .code-shot[data-theme="Paper"] .code-content .hljs-meta { color: #7446a8; }.code-shot[data-theme="Paper"] .code-content .hljs-string, .code-shot[data-theme="Paper"] .code-content .hljs-regexp { color: #36745c; }.code-shot[data-theme="Paper"] .code-content .hljs-number, .code-shot[data-theme="Paper"] .code-content .hljs-literal { color: #a35c20; }.code-shot[data-theme="Paper"] .code-content .hljs-title, .code-shot[data-theme="Paper"] .code-content .hljs-built_in, .code-shot[data-theme="Paper"] .code-content .hljs-type { color: #246d9b; }.code-shot[data-theme="Paper"] .code-content .hljs-attr, .code-shot[data-theme="Paper"] .code-content .hljs-attribute, .code-shot[data-theme="Paper"] .code-content .hljs-property { color: #a64268; }
.bottom-controls { min-height: 61px; padding: 12px 20px; display: flex; flex-wrap: wrap; align-items: center; gap: 14px 19px; border-top: 1px solid #edeee8; }.control-group { display: flex; align-items: center; gap: 12px; }.control-label { color: #92968b; font-size: 10px; }.background-swatches { display: flex; gap: 6px; }.swatch { width: 18px; height: 18px; padding: 0; border: 1px solid #e4e5de; border-radius: 5px; }.swatch.selected { outline: 1.5px solid #8e9a72; outline-offset: 2px; }.background-tabs { display: flex; gap: 2px; padding: 2px; border: 1px solid #e9eae3; border-radius: 6px; background: #f6f7f3; }.background-tabs button { padding: 4px 7px; border: 0; border-radius: 4px; color: #8d9286; background: transparent; font-size: 9px; }.background-tabs button.active { color: #48503f; background: #fff; box-shadow: 0 1px 3px rgba(40,45,35,.12); }.photo-swatches { gap: 8px; }.photo-swatch { position: relative; width: 62px; height: 42px; overflow: hidden; padding: 0; border: 1px solid rgba(0,0,0,.1); border-radius: 6px; background: #e5e7df; transition: transform .15s, box-shadow .15s; }.photo-swatch img { display: block; width: 100%; height: 100%; object-fit: cover; }.photo-swatch span { position: absolute; right: 0; bottom: 0; left: 0; overflow: hidden; padding: 8px 3px 3px; color: white; background: linear-gradient(transparent,rgba(0,0,0,.68)); text-align: center; text-overflow: ellipsis; white-space: nowrap; font-size: 7px; }.photo-swatch:hover { transform: translateY(-1px); }.photo-swatch.selected { outline: 2px solid #83946c; outline-offset: 2px; }
.padding-control { gap: 11px; }.padding-control input { width: 76px; height: 3px; accent-color: #83946c; cursor: pointer; }.range-control { gap: 6px; color: #858a7e; font-size: 9px; white-space: nowrap; }.range-control input { width: 54px; height: 3px; accent-color: #83946c; cursor: pointer; }.range-control output { min-width: 27px; color: #a0a498; text-align: right; font: 9px 'DM Mono', monospace; }.toggle-control { display: flex; align-items: center; gap: 7px; color: #858a7e; font-size: 10px; cursor: pointer; }.toggle-control input { position: absolute; opacity: 0; }.toggle { width: 26px; height: 15px; position: relative; border-radius: 9px; background: #d8dad3; transition: background .2s; }.toggle::after { content: ''; position: absolute; left: 2px; top: 2px; width: 11px; height: 11px; border-radius: 50%; background: #fff; box-shadow: 0 1px 2px #0002; transition: transform .2s; }.toggle-control input:checked + .toggle { background: #87976e; }.toggle-control input:checked + .toggle::after { transform: translateX(11px); }.toggle-control input:focus-visible + .toggle { outline: 2px solid #84936f; outline-offset: 2px; }
.bottom-spacer { flex: 1; }.download-button { padding: 9px 12px; white-space: nowrap; font-size: 10px; }.download-button svg { width: 14px; height: 14px; }.download-button > span { margin-left: 3px; color: #c9d4b5; font-size: 13px; }
.footer { display: flex; justify-content: space-between; padding: 18px 3px; color: #9b9f95; font-size: 10px; }.heart { color: #b2be96; font-size: 11px; }
.sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0; }
body { min-width: 320px; }
.language-menu { width: 132px; }
.font-menu { width: 150px; font-family: 'DM Mono', monospace; font-size: 10px; }
.sample-button { white-space: nowrap; color: #777d71; }
.setting-slider { width: 58px; }
.padding-slider { width: 76px; }
.setting-value { min-width: 28px; color: #a0a498; text-align: right; font: 9px 'DM Mono', monospace; }
.language-indicator { display: inline-flex; align-items: center; gap: 6px; color: #73796c; font: 11px 'DM Mono', monospace; white-space: nowrap; }
.language-indicator svg { width: 16px; height: 16px; }
.saved[role="status"] { white-space: nowrap; }
button:focus-visible, a:focus-visible, input:focus-visible, textarea:focus-visible { outline: 2px solid #83946c; outline-offset: 3px; }
.theme-dots button:focus-visible, .swatch:focus-visible, .photo-swatch:focus-visible { outline: 2px solid #64794a; outline-offset: 3px; }
.copy-button { min-height: 26px; }
.copy-image-button { padding: 9px 11px; white-space: nowrap; font-size: 10px; }
.copy-image-button svg { width: 14px; height: 14px; fill: none; stroke: currentColor; stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }
.download-button:disabled, .share-button:disabled { cursor: wait; opacity: .72; }
html.dark .page-shell { color: #e6e8df; background-color: #141711; background-image: radial-gradient(#30352b 0.65px, transparent 0.65px); }
html.dark .topbar { border-color: #2c3128; background: rgba(24, 27, 21, .92); }
html.dark .brand { color: #eef0e8; }
html.dark .brand-light { color: #a4aa9a; }
html.dark .brand-mark { background: #d6dfc5; }
html.dark .brand-mark span { background: #404b32; }
html.dark .saved { color: #a1a797; }
html.dark .saved i { background: #a8c18e; }
html.dark .language-indicator { color: #c1c8b4; }
html.dark h1 { color: #eff1e9; }
html.dark h1 em { color: #b9ca96; }
html.dark .eyebrow, html.dark .intro p { color: #a3a997; }
html.dark .editor-card { border-color: #34392f; background: #1d211a; box-shadow: 0 16px 44px rgba(0, 0, 0, .24); }
html.dark .toolbar, html.dark .bottom-controls { border-color: #34392f; }
html.dark .stage { background-color: #20241d; background-image: conic-gradient(#292e25 25%, #20241d 0 50%, #292e25 0 75%, #20241d 0); }
html.dark .toolbar-divider, html.dark .bottom-divider { background: #3b4036; }
html.dark .theme-dots button { border-color: #1d211a; }
html.dark .theme-dots button.active { outline-width: 2px; }
html.dark .icon-button { color: #c2c7b8; }
html.dark .icon-button:hover { background: #30362b; }
html.dark .size-value { color: #c5cabb; }
html.dark .size-value small, html.dark .control-label, html.dark .range-control, html.dark .toggle-control { color: #b0b6a5; }
html.dark .range-control output, html.dark .setting-value { color: #9da591; }
html.dark .background-tabs { border-color: #3a4034; background: #252a22; }
html.dark .background-tabs button { color: #a5ac9b; }
html.dark .background-tabs button.active { color: #f0f2e9; background: #3a4033; box-shadow: 0 1px 3px #0005; }
html.dark .swatch, html.dark .photo-swatch { border-color: #555b4e; }
html.dark .sample-button { color: #c1c8b4; }
html.dark .sample-button:hover { background: #30362b; }
html.dark .share-button, html.dark .download-button { color: #1a1e16; background: #d4dfc1; }
html.dark .share-button:hover, html.dark .download-button:hover { background: #e2ebd4; }
html.dark .download-button > span { color: #536044; }
html.dark .copy-image-button { color: #d4dfc1; border-color: #687257; }
html.dark .copy-image-button:hover { background: #30362b; }
html.dark .footer { color: #a1a695; }
html.dark .heart { color: #c1cf9f; }
@media (max-width: 720px) {
  .language-menu { width: 112px; }
  .font-menu { width: 128px; }
  .padding-slider { width: 58px; }
  .setting-slider { width: 52px; }
}
@media (max-width: 460px) {
  .saved { display: none; }
  .language-indicator span { display: none; }
  .language-menu { width: 100px; }
  .font-menu { width: 112px; }
  .sample-button { padding-inline: 4px; font-size: 9px; }
  .toolbar-left, .toolbar-right { gap: 6px; }
  .bottom-controls { gap: 12px 10px; }
  .background-swatches { gap: 5px; }
  .swatch { width: 16px; height: 16px; }
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { scroll-behavior: auto !important; animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
}
@media (max-width: 720px) { .topbar { height: 62px; padding: 0 20px; }.saved { display: none; }.workspace { width: calc(100% - 28px); }.intro { padding: 34px 0 22px; }.stage { min-height: 300px; padding: 24px 16px 20px; }.code-shot { padding-left: 22px; padding-right: 22px; }.bottom-controls { flex-wrap: wrap; padding: 13px 15px; gap: 13px; }.optional-divider { display: none; }.bottom-spacer { display: none; }.download-button { margin-left: auto; }.padding-control input { width: 58px; }.toolbar { padding: 0 14px; }.font-select { max-width: 145px; }.font-trigger { max-width: 125px; overflow: hidden; }.footer { padding: 14px 1px; font-size: 9px; } }
@media (max-width: 460px) { .topbar-right { gap: 0; }.share-button { padding: 9px 11px; }.toolbar-left, .toolbar-right { gap: 8px; }.theme-dots { gap: 5px; }.theme-dots button { width: 13px; height: 13px; }.language-select .dropdown-trigger { min-width: 84px; max-width: 96px; overflow: hidden; }.font-select { max-width: 110px; }.font-select .dropdown-trigger { max-width: 90px; overflow: hidden; }.font-select .dropdown-panel { right: -5px; width: 250px; }.language-select .dropdown-panel { width: 245px; }.bottom-controls { gap: 11px; }.control-label { font-size: 9px; }.toggle-control { font-size: 9px; } }
html { scroll-behavior: smooth; scroll-padding-top: 92px; }
.page-shell { min-height: 100vh; background-color: #f6f7f3; background-image: radial-gradient(#d4d9cb 0.7px, transparent 0.7px); background-size: 18px 18px; }
.topbar { position: sticky; z-index: 50; top: 0; height: 72px; padding-inline: max(24px, calc((100vw - 1240px) / 2)); backdrop-filter: blur(18px); }
.topbar-right { gap: 16px; }
.workspace { width: min(1160px, calc(100% - 48px)); padding-bottom: 24px; }
.intro { padding: 52px 0 24px; }
.eyebrow { display: inline-flex; align-items: center; padding: 7px 12px; border: 1px solid #e1e6d8; border-radius: 999px; background: rgba(255,255,255,.65); letter-spacing: .09em; }
.eyebrow span { box-shadow: 0 0 0 4px #aabe822e; }
h1 { margin-top: 19px; font-size: clamp(38px, 5vw, 56px); letter-spacing: -.055em; }
.intro p { max-width: 560px; margin: 12px auto 0; font-size: 15px; line-height: 1.65; }
.workflow-nav { display: flex; width: fit-content; max-width: 100%; align-items: center; justify-content: center; gap: 10px; margin: 0 auto 22px; padding: 7px; border: 1px solid #e5e8df; border-radius: 999px; background: rgba(255,255,255,.72); box-shadow: 0 6px 20px #313c2510; }
.workflow-nav a { display: flex; align-items: center; gap: 9px; padding: 9px 14px; border-radius: 999px; color: #51584b; text-decoration: none; font-size: 12px; font-weight: 600; transition: background .18s, color .18s, transform .18s; }
.workflow-nav a:hover { color: #334122; background: #eff3e8; transform: translateY(-1px); }
.workflow-nav a span:first-child { display: grid; width: 24px; height: 24px; place-items: center; border-radius: 50%; color: #586747; background: #e8eedc; font: 10px 'DM Mono', monospace; }
.workflow-arrow { color: #a4aa9a; font-size: 14px; }
.editor-card { border-color: #e0e5d9; border-radius: 18px; box-shadow: 0 24px 70px rgba(45,51,39,.09), 0 3px 10px rgba(45,51,39,.035); }
.toolbar { min-height: 68px; height: auto; padding: 12px 22px; }
.toolbar-left, .toolbar-right { gap: 16px; }
.stage { min-height: 420px; padding: 40px 52px; background-size: 28px 28px; }
.shot-wrap { width: min(100%, 900px); }
.code-shot { border-radius: 13px; box-shadow: 0 26px 65px rgba(15,17,14,.22); }
.shot-shadow { inset: 18px -12px -14px; filter: blur(12px); }
.bottom-controls { min-height: 78px; padding: 18px 22px; gap: 16px 20px; }
.control-group { gap: 10px; }
.control-label, .range-control, .toggle-control { font-size: 11px; }
.background-tabs { padding: 3px; border-radius: 9px; }
.background-tabs button { padding: 7px 10px; border-radius: 7px; font-size: 10px; }
.swatch { width: 21px; height: 21px; border-radius: 7px; }
.photo-swatch { width: 68px; height: 46px; border-radius: 8px; }
.format-menu { width: 100px; }
.export-actions { display: flex; align-items: center; gap: 9px; }
.copy-image-button, .download-button { min-height: 40px; padding: 10px 14px; border-radius: 10px; font-size: 11px; font-weight: 650; }
.copy-image-button { border-color: #dfe4d7; background: #fff; }
.download-button { box-shadow: 0 5px 12px #222d1d1f; }
.footer { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px 22px; padding: 24px 8px 34px; color: #858b7d; font-size: 11px; }
.footer-credit { flex-basis: 100%; text-align: center; }
.footer-credit a { color: #697b4e; font-weight: 650; text-decoration: none; }
.footer-credit a:hover { text-decoration: underline; }
.agent-link { color: #697b4e; font-weight: 600; text-decoration: none; }
.agent-link:hover { text-decoration: underline; }
html.dark .page-shell { background-color: #141711; background-image: radial-gradient(#30352b 0.7px, transparent 0.7px); }
html.dark .eyebrow { border-color: #394132; color: #c3cbb8; background: #21271d; }
html.dark .workflow-nav { border-color: #394132; background: rgba(29,33,26,.9); box-shadow: 0 8px 26px #0003; }
html.dark .workflow-nav a { color: #d1d7c8; }
html.dark .workflow-nav a:hover { color: #f0f3e9; background: #30382a; }
html.dark .workflow-nav a span:first-child { color: #d0dbb9; background: #394631; }
html.dark .workflow-arrow { color: #737c69; }
html.dark .editor-card { border-color: #34392f; box-shadow: 0 24px 70px #0005, 0 3px 10px #0003; }
html.dark .copy-image-button { border-color: #49513f; background: #252a22; }
html.dark .copy-image-button:hover { background: #30362b; }
html.dark .footer { color: #a1a695; }
html.dark .footer-credit a { color: #c1cf9f; }
html.dark .agent-link { color: #c1cf9f; }
@media (max-width: 850px) {
  .bottom-controls { align-items: flex-start; }
  .bottom-spacer { display: none; }
  .export-actions { width: 100%; justify-content: flex-end; }
  .footer { gap: 8px 14px; }
}
@media (max-width: 600px) {
  html { scroll-padding-top: 78px; }
  .topbar { height: 64px; padding-inline: 16px; }
  .topbar-right { gap: 8px; }
  .workspace { width: min(100% - 28px, 560px); }
  .intro { padding: 36px 0 20px; }
  h1 { font-size: clamp(36px, 10vw, 48px); }
  .intro p { max-width: 370px; font-size: 13px; }
  .workflow-nav { width: 100%; gap: 2px; padding: 5px; }
  .workflow-nav a { flex: 1; justify-content: center; gap: 6px; padding: 8px 5px; font-size: 10px; }
  .workflow-nav a span:first-child { width: 21px; height: 21px; font-size: 9px; }
  .workflow-arrow { font-size: 11px; }
  .toolbar { min-height: 62px; padding: 10px 12px; }
  .toolbar-left, .toolbar-right { gap: 7px; }
  .toolbar-divider { display: none; }
  .theme-dots { gap: 5px; }
  .stage { min-height: 320px; padding: 28px 12px; }
  .code-shot { padding-left: 18px; padding-right: 18px; }
  .bottom-controls { padding: 16px 14px; gap: 15px 18px; }
  .control-group { flex-wrap: wrap; }
  .background-swatches { flex-wrap: wrap; }
  .export-actions { flex-wrap: wrap; }
  .footer { flex-direction: column; align-items: center; text-align: center; }
}
@media (max-width: 390px) {
  .brand { gap: 7px; font-size: 16px; }
  .share-button { padding: 8px 10px; font-size: 10px; }
  .language-indicator svg { width: 15px; height: 15px; }
  .font-menu { width: 94px; }
  .language-menu { width: 90px; }
  .workflow-nav a { flex-direction: column; gap: 4px; }
  .workflow-arrow { align-self: center; }
  .format-menu { width: 86px; }
  .copy-image-button, .download-button { flex: 1; justify-content: center; }
}
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .workflow-nav a { transition: none; }
}
</style>
