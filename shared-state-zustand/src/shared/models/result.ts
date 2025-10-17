export type ResultStatus = 'Idle' | 'Loading' | 'Success' | 'Failure'

export type ResultError = {
  message: string
  details: string
  error: Error
}

export class Result<T> {
  Value: T | null
  Status: ResultStatus
  Error: ResultError | null

  constructor(
    value: T | null = null,
    status: ResultStatus = 'Idle',
    error: ResultError | null = null
  ) {
    this.Value = value
    this.Status = status
    this.Error = error
  }

  static idle<T>(): Result<T> {
    return new Result<T>(null, 'Idle', null)
  }

  static loading<T>(): Result<T> {
    return new Result<T>(null, 'Loading', null)
  }

  static success<T>(value: T): Result<T> {
    return new Result<T>(value, 'Success', null)
  }

  static failure<T>(error: ResultError): Result<T>
  static failure<T>(message: string, error: Error): Result<T>
  static failure<T>(message: string, details: string, error: Error): Result<T>
  static failure<T>(
    messageOrError: string | ResultError,
    detailsOrError?: string | Error,
    error?: Error
  ): Result<T> {
    // If first argument is ResultError object
    if (typeof messageOrError === 'object' && 'message' in messageOrError) {
      return new Result<T>(null, 'Failure', messageOrError)
    }

    // If three arguments: message, details, error
    if (typeof detailsOrError === 'string' && error) {
      return new Result<T>(null, 'Failure', {
        message: messageOrError as string,
        details: detailsOrError,
        error: error,
      })
    }

    // If two arguments: message, error
    if (detailsOrError instanceof Error) {
      return new Result<T>(null, 'Failure', {
        message: messageOrError as string,
        details: '',
        error: detailsOrError,
      })
    }

    // Fallback (shouldn't happen with proper typing)
    throw new Error('Invalid arguments for Result.failure')
  }

  isIdle(): boolean {
    return this.Status === 'Idle'
  }

  isLoading(): boolean {
    return this.Status === 'Loading'
  }

  isSuccess(): boolean {
    return this.Status === 'Success'
  }

  isFailure(): boolean {
    return this.Status === 'Failure'
  }
}

