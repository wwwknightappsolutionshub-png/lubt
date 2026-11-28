import { randomUUID } from 'crypto'
import { fileTypeFromBuffer, fileTypeFromFile } from 'file-type'
import fs from 'fs/promises'
import { ValidationError } from 'payload'
import type { File } from 'payload'

export const ALLOWED_UPLOAD_MIME = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/avif',
  'image/svg+xml',
  'application/pdf',
] as const

const MIME_TO_EXT: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/gif': 'gif',
  'image/avif': 'avif',
  'image/svg+xml': 'svg',
  'application/pdf': 'pdf',
}

function isAllowedMime(mime: string): boolean {
  return (ALLOWED_UPLOAD_MIME as readonly string[]).includes(mime)
}

function stripDangerousSvg(content: string): boolean {
  const lower = content.toLowerCase()
  return (
    lower.includes('<script') ||
    lower.includes('javascript:') ||
    lower.includes('onload=') ||
    lower.includes('onerror=')
  )
}

async function readUploadBytes(file: File): Promise<Buffer> {
  if (file.data?.length) {
    return file.data
  }
  if (file.tempFilePath) {
    return fs.readFile(file.tempFilePath)
  }
  throw new ValidationError({
    errors: [{ message: 'Could not read uploaded file.', path: 'file' }],
  })
}

/**
 * Validates magic bytes / content, then assigns a random stored filename with a safe extension.
 */
export async function validateUploadAndRotateFilename(file: File): Promise<void> {
  const isTempFile = Boolean(file.tempFilePath) && (!file.data || file.data.length === 0)

  let detected =
    isTempFile && file.tempFilePath
      ? await fileTypeFromFile(file.tempFilePath)
      : await fileTypeFromBuffer(file.data)

  if (!detected && file.mimetype === 'image/svg+xml') {
    const text = (await readUploadBytes(file)).toString('utf8')
    if (text.includes('<svg') && !stripDangerousSvg(text)) {
      detected = { mime: 'image/svg+xml', ext: 'svg' }
    }
  }

  if (!detected || !isAllowedMime(detected.mime)) {
    throw new ValidationError({
      errors: [
        {
          message: 'File type is not allowed or could not be verified from file contents.',
          path: 'file',
        },
      ],
    })
  }

  if (detected.mime === 'image/svg+xml') {
    const text = (await readUploadBytes(file)).toString('utf8')
    if (!text.includes('<svg') || stripDangerousSvg(text)) {
      throw new ValidationError({
        errors: [{ message: 'Invalid or unsafe SVG file.', path: 'file' }],
      })
    }
  }

  const ext = MIME_TO_EXT[detected.mime] || detected.ext
  file.mimetype = detected.mime
  file.name = `${randomUUID()}.${ext}`
}