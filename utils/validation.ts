/**
 * Error Handling Utility
 * Centralized error handling and validation
 */

export class AppError extends Error {
  constructor(
    public statusCode: number,
    message: string,
    public context?: Record<string, unknown>
  ) {
    super(message)
    this.name = 'AppError'
  }
}

export function handleError(error: unknown): { message: string; statusCode: number } {
  if (error instanceof AppError) {
    return {
      message: error.message,
      statusCode: error.statusCode
    }
  }

  if (error instanceof Error) {
    return {
      message: error.message,
      statusCode: 500
    }
  }

  return {
    message: 'An unexpected error occurred',
    statusCode: 500
  }
}

/**
 * Validates required fields in an object
 */
export function validateRequired(
  data: Record<string, unknown>,
  fields: string[]
): boolean {
  return fields.every(field => {
    const value = data[field]
    return value !== null && value !== undefined && value !== ''
  })
}

/**
 * Email validation utility
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}
