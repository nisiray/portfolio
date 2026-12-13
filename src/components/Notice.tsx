import type { Ref } from 'react'
import { site } from '../data/site'

type Props = {
  kind: keyof typeof site.notices
  ref: Ref<HTMLDialogElement>
}

export function Notice({ kind, ref }: Props) {
  const notice = site.notices[kind]
  return (
    <dialog closedby={kind === 'repository' ? 'any' : undefined} className="notice" ref={ref} aria-labelledby={kind} aria-describedby={kind + '-copy'}>
      <h2 id={kind}>{notice.title}</h2>
      <p id={kind + '-copy'}>{notice.body}</p>
      <form method="dialog"><button>{notice.dismiss}</button></form>
    </dialog>
  )
}
