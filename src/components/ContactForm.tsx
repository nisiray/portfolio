import { useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { site } from '../data/site'
import { actions, type Message } from '../data/actions'
import { FormspreeSubmissionError } from '../data/formspree'
import { Notice } from './Notice'

const fields = ['name', 'email', 'message'] as const
const limits = { name: 100, email: 254, message: 4000 }
const labels = { name: site.contact.person, email: site.contact.email, message: site.contact.message }
type Errors = Partial<Record<keyof Message, string>>

function validate(field: keyof Message, input: HTMLInputElement | HTMLTextAreaElement) {
  const value = input.value.trim()
  if (!value) return 'Please enter your ' + field + '.'
  if (value.length > limits[field]) return 'Use at most ' + limits[field] + ' characters.'
  if (field === 'email' && (input.validity.typeMismatch || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)))
    return 'Enter a valid email address.'
  return ''
}

export function ContactForm() {
  const notice = useRef<HTMLDialogElement>(null)
  const sending = useRef(false)
  const [errors, setErrors] = useState<Errors>({})
  const [busy, setBusy] = useState(false)
  const [feedback, setFeedback] = useState<{ text: string; error: boolean } | null>(null)

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending.current) return
    const form = event.currentTarget
    const values: Message = { name: '', email: '', message: '' }
    const invalid: Errors = {}
    for (const field of fields) {
      const input = form.elements.namedItem(field) as HTMLInputElement | HTMLTextAreaElement
      values[field] = input.value.trim()
      const error = validate(field, input)
      if (error) invalid[field] = error
    }
    setErrors(invalid)
    setFeedback(null)
    const first = fields.find(field => invalid[field])
    if (first) {
      form.querySelector<HTMLElement>('[name=' + first + ']')?.focus()
      return
    }
    if (!actions.submit) {
      notice.current?.showModal()
      return
    }
    sending.current = true
    setBusy(true)
    try {
      const result = await actions.submit(values)
      if (result === 'accepted') {
        form.reset()
        setFeedback({ text: 'Your message was accepted for delivery.', error: false })
      } else if (result === 'simulation') {
        setFeedback({ text: 'Test submission accepted. No message was sent.', error: false })
      } else throw Error('Unconfirmed submission')
    } catch (error) {
      if (error instanceof FormspreeSubmissionError && Object.keys(error.fields).length) {
        setErrors(error.fields)
        const firstError = fields.find(field => error.fields[field])
        if (firstError) (form.elements.namedItem(firstError) as HTMLInputElement | HTMLTextAreaElement).focus()
        setFeedback({ text: error.message, error: true })
      } else {
        setFeedback({
          text: error instanceof FormspreeSubmissionError
            ? error.message
            : 'Submission could not be confirmed. Your message is still here. Please try again.',
          error: true
        })
      }
    } finally {
      sending.current = false
      setBusy(false)
    }
  }

  return (
    <>
      <form method="post" aria-label={site.navigation.contact} aria-busy={busy} noValidate onSubmit={send}>
        {fields.map(field => {
          const attrs = {
            name: field, required: true, readOnly: busy, maxLength: limits[field],
            placeholder: labels[field], 'aria-label': labels[field],
            'aria-invalid': !!errors[field],
            'aria-describedby': errors[field] ? field + '-error' : undefined,
            onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
              if (feedback) setFeedback(null)
              if (errors[field]) setErrors({ ...errors, [field]: validate(field, event.currentTarget) })
            }
          }
          return <div className="field" key={field}>
            {field === 'message' ? <textarea {...attrs} /> :
              <input {...attrs} type={field === 'email' ? 'email' : 'text'} autoComplete={field} />}
            {errors[field] && <p id={field + '-error'} role="alert">{errors[field]}</p>}
          </div>
        })}
        <button className="send" type="submit" disabled={busy}>{busy ? 'Sending…' : site.contact.send}</button>
        <p role="status" className={feedback?.error ? 'submission-error' : undefined}>{feedback?.text}</p>
        {actions.submit && (
          <details className="form-privacy">
            <summary>Privacy</summary>
            <p>{site.contact.formDisclosure}</p>
          </details>
        )}
      </form>
      <Notice kind="formPrototype" ref={notice} />
    </>
  )
}
