import { logger } from '@trigger.dev/sdk'

interface SkipTestModeTransactionalEmailParams {
  livemode: boolean
  notificationName: string
  context?: Record<string, unknown>
}

/**
 * Trigger-based transactional emails are disabled in test mode.
 * Call this before any send work and return the message when present.
 */
export const getTestModeTransactionalEmailSkipMessage = ({
  livemode,
  notificationName,
  context,
}: SkipTestModeTransactionalEmailParams): string | null => {
  if (livemode) {
    return null
  }

  const message = `${notificationName} skipped: transactional emails are disabled for test mode`
  logger.log(message, context)
  return message
}
