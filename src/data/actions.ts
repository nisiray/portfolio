// The release build uses a public Formspree endpoint; private media and credentials stay server-side.
// Tests supply an isolated implementation at the module boundary.
import { submitToFormspree } from './formspree.ts'

export type Message = { name: string; email: string; message: string }
export type Submission = (message: Message) => Promise<'accepted' | 'simulation'>
export const cvPath = "/local/Nisira-Koswatta-CV.pdf"
const live = typeof __PORTFOLIO_RELEASE__ !== 'undefined' && __PORTFOLIO_RELEASE__
export const actions: { submit: Submission | null } = {
  submit: live ? submitToFormspree : null,
}
