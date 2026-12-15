/**
 * Tests de lógica pura para validateImageFile.
 * No requieren browser ni servidor — Playwright los corre en Node.
 */
import { test, expect } from '@playwright/test'
import { validateImageFile, MAX_FILE_SIZE_MB, MAX_FILE_SIZE_BYTES } from '../src/lib/image-utils'

function makeFile(overrides: Partial<{ type: string; name: string; size: number }>): File {
  return { type: 'image/jpeg', name: 'foto.jpg', size: 1024, ...overrides } as unknown as File
}

test.describe('validateImageFile — límite de peso', () => {
  test('archivo por debajo del límite no genera error', () => {
    const file = makeFile({ size: MAX_FILE_SIZE_BYTES - 1 })
    expect(validateImageFile(file)).toBeNull()
  })

  test('archivo exactamente en el límite no genera error', () => {
    const file = makeFile({ size: MAX_FILE_SIZE_BYTES })
    expect(validateImageFile(file)).toBeNull()
  })

  test('archivo que supera el límite muestra el máximo en MB', () => {
    const file = makeFile({ size: MAX_FILE_SIZE_BYTES + 1 })
    const error = validateImageFile(file)
    expect(error).not.toBeNull()
    expect(error).toContain(`${MAX_FILE_SIZE_MB} MB`)
  })

  test('archivo HEIC rechazado con mensaje claro', () => {
    const file = makeFile({ type: 'image/heic', name: 'foto.heic' })
    const error = validateImageFile(file)
    expect(error).not.toBeNull()
    expect(error).toMatch(/HEIC|HEIF/i)
  })

  test('formato no compatible rechazado con mensaje claro', () => {
    const file = makeFile({ type: 'image/bmp', name: 'foto.bmp' })
    const error = validateImageFile(file)
    expect(error).not.toBeNull()
    expect(error).toMatch(/formato no compatible/i)
  })
})
