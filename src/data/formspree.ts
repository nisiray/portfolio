import type { Message } from './actions'

export type FormFields = Partial<Record<keyof Message, string>>

export class FormspreeSubmissionError extends Error {
  readonly fields: FormFields
  constructor(message: string, fields: FormFields = {}) {
    super(message)
    this.fields = fields
    this.name = 'FormspreeSubmissionError'
  }
}

const endpoint = 'https://formspree.io/f/mnpvdzdl'
const subject = 'New message from your portfolio'

type ProviderError = { field?: string; message?: string }

function fieldErrors(payload: unknown): FormFields {
  if (!payload || typeof payload !== 'object' || !('errors' in payload) || !Array.isArray(payload.errors)) return {}
  const output: FormFields = {}
  for (const entry of payload.errors as ProviderError[]) {
    if (entry && typeof entry.field === 'string' && typeof entry.message === 'string' &&
      ['name', 'email', 'message'].includes(entry.field)) {
      output[entry.field as keyof Message] = entry.message
    }
  }
  return output
}

export async function submitToFormspree(message: Message, request: typeof fetch = fetch) {
  let response: Response
  try {
    response = await request(endpoint, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...message, subject }),
    })
  } catch {
    throw new FormspreeSubmissionError('The contact service could not be reached. Your message is still here. Please try again.')
  }

  const payload: unknown = await response.json().catch(() => null)
  if (!response.ok) {
    const fields = fieldErrors(payload)
    if (response.status === 429)
      throw new FormspreeSubmissionError('The contact form has reached a service limit. Please try again later.', fields)
    if (response.status === 400 || response.status === 422)
      throw new FormspreeSubmissionError('Please review your entries and try again.', fields)
    throw new FormspreeSubmissionError('The contact service could not accept your message. Your message is still here. Please try again.')
  }

  if (!payload || typeof payload !== 'object' || !('ok' in payload) || payload.ok !== true)
    throw new FormspreeSubmissionError('The contact service did not confirm the submission. Your message is still here. Please try again.')
  return 'accepted' as const
}
