import { createError, defineEventHandler, getHeader, getRequestIP, readRawBody, setHeader } from 'h3'
import {
  renderCodeImage,
  renderImageBackgrounds,
  renderImageLanguages,
  renderImageThemes,
  resolveRenderLanguage,
  type RenderImageOptions,
} from '../utils/render-code-image'

const MAX_BODY_BYTES = 64 * 1024
const MAX_CODE_CHARACTERS = 8_000
const MAX_LINES = 80
const MAX_LINE_LENGTH = 100
const RATE_LIMIT_WINDOW_MS = 60_000
const RATE_LIMIT_REQUESTS = 20
const requestWindows = new Map<string, { count: number, resetAt: number }>()

function badRequest(message: string, statusCode = 400): never {
  throw createError({ statusCode, statusMessage: message })
}

function integerOption(
  body: Record<string, unknown>,
  key: string,
  fallback: number,
  min: number,
  max: number,
) {
  const value = body[key] === undefined ? fallback : body[key]
  if (typeof value !== 'number' || !Number.isInteger(value) || value < min || value > max) {
    badRequest(`"${key}" must be an integer from ${min} to ${max}.`)
  }
  return value
}

export default defineEventHandler(async (event) => {
  setHeader(event, 'Access-Control-Allow-Origin', '*')
  const now = Date.now()
  const ip = getRequestIP(event, { xForwardedFor: true }) ?? 'unknown'
  const window = requestWindows.get(ip)
  if (!window || window.resetAt <= now) {
    requestWindows.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS })
  } else if (window.count >= RATE_LIMIT_REQUESTS) {
    setHeader(event, 'Retry-After', String(Math.ceil((window.resetAt - now) / 1000)))
    badRequest('Rate limit exceeded. Try again shortly.', 429)
  } else {
    window.count += 1
  }
  if (requestWindows.size > 5_000) {
    for (const [key, value] of requestWindows) {
      if (value.resetAt <= now) requestWindows.delete(key)
    }
  }

  const contentLength = Number(getHeader(event, 'content-length') ?? 0)
  if (contentLength > MAX_BODY_BYTES) {
    badRequest(`Request body exceeds the ${MAX_BODY_BYTES}-byte limit.`, 413)
  }

  const contentType = getHeader(event, 'content-type') ?? ''
  if (!contentType.toLowerCase().includes('application/json')) {
    badRequest('Send a JSON request body with Content-Type: application/json.', 415)
  }

  const rawBody = await readRawBody(event, 'utf8')
  if (!rawBody) {
    badRequest('Request body is required.')
  }
  if (Buffer.byteLength(rawBody, 'utf8') > MAX_BODY_BYTES) {
    badRequest(`Request body exceeds the ${MAX_BODY_BYTES}-byte limit.`, 413)
  }

  let body: Record<string, unknown>
  try {
    const parsed: unknown = JSON.parse(rawBody)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      badRequest('Request body must be a JSON object.')
    }
    body = parsed as Record<string, unknown>
  } catch (error) {
    if (error && typeof error === 'object' && 'statusCode' in error) throw error
    badRequest('Request body contains invalid JSON.')
  }

  if (typeof body.code !== 'string' || !body.code.trim()) {
    badRequest('"code" is required and must be a non-empty string.')
  }
  if (body.code.length > MAX_CODE_CHARACTERS) {
    badRequest(`Code exceeds the ${MAX_CODE_CHARACTERS}-character limit.`, 413)
  }

  const lines = body.code.split('\n')
  if (lines.length > MAX_LINES) {
    badRequest(`Code exceeds the ${MAX_LINES}-line limit.`, 413)
  }
  if (lines.some(line => line.length > MAX_LINE_LENGTH)) {
    badRequest(`Each code line must be ${MAX_LINE_LENGTH} characters or fewer.`, 413)
  }

  const languageInput = typeof body.language === 'string' ? body.language.trim() : 'JavaScript'
  const language = resolveRenderLanguage(languageInput)
  if (!language) {
    badRequest(`Unsupported language. Supported languages: ${renderImageLanguages.join(', ')}.`)
  }

  const rawFormat = typeof body.format === 'string' ? body.format.toLowerCase() : 'png'
  if (!['png', 'jpeg', 'jpg'].includes(rawFormat)) {
    badRequest('"format" must be "png", "jpeg", or "jpg".')
  }
  const format = rawFormat as RenderImageOptions['format']

  const rawTheme = typeof body.theme === 'string' ? body.theme : 'Midnight'
  if (!renderImageThemes.includes(rawTheme)) {
    badRequest(`Unsupported theme. Choose one of: ${renderImageThemes.join(', ')}.`)
  }

  const rawBackground = typeof body.background === 'string' ? body.background : 'Aurora'
  if (!renderImageBackgrounds.includes(rawBackground)) {
    badRequest(`Unsupported background. Choose one of: ${renderImageBackgrounds.join(', ')}.`)
  }

  if (body.title !== undefined && typeof body.title !== 'string') {
    badRequest('"title" must be a string.')
  }
  if (typeof body.title === 'string' && body.title.length > 80) {
    badRequest('"title" must be 80 characters or fewer.')
  }
  if (body.lineNumbers !== undefined && typeof body.lineNumbers !== 'boolean') {
    badRequest('"lineNumbers" must be a boolean.')
  }

  const options: RenderImageOptions = {
    code: body.code,
    language: languageInput,
    title: typeof body.title === 'string' ? body.title.trim() || 'untitled' : 'untitled',
    format,
    theme: rawTheme as RenderImageOptions['theme'],
    background: rawBackground as RenderImageOptions['background'],
    fontSize: integerOption(body, 'fontSize', 15, 11, 20),
    padding: integerOption(body, 'padding', 48, 24, 80),
    backgroundOpacity: integerOption(body, 'backgroundOpacity', 100, 0, 100),
    glass: integerOption(body, 'glass', 60, 0, 100),
    lineNumbers: body.lineNumbers !== false,
  }

  let image: Buffer
  try {
    image = await renderCodeImage(options)
  } catch {
    throw createError({ statusCode: 500, statusMessage: 'Image rendering failed.' })
  }

  const extension = format === 'jpeg' ? 'jpeg' : format
  const safeTitle = options.title.toLowerCase().replace(/[^\w.-]+/g, '-').replace(/^-+|-+$/g, '') || 'untitled'
  setHeader(event, 'Cache-Control', 'no-store')
  setHeader(event, 'Content-Disposition', `attachment; filename="${safeTitle}.${extension}"`)
  setHeader(event, 'Content-Type', format === 'png' ? 'image/png' : 'image/jpeg')
  setHeader(event, 'X-Content-Type-Options', 'nosniff')
  return image
})
