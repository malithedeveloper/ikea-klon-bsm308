import type { ApiErrorCode } from '../../types'

const STATUS: Record<ApiErrorCode, number> = {
  BAD_REQUEST: 400,
  NOT_FOUND: 404,
  INTERNAL_ERROR: 500
}

export class ApiError extends Error {
  readonly status: number

  constructor(readonly code: ApiErrorCode, message: string) {
    super(message)
    this.status = STATUS[code]
  }
}
