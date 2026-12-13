export type Channels = Partial<Record<'linkedin' | 'gmail' | 'whatsapp' | 'github', string>>
type Publication = { media: string[]; channels: Channels; cv: string | null }

declare const __PORTFOLIO_PUBLIC__: Publication | undefined
declare global { const __PORTFOLIO_RELEASE__: boolean }

export const publication = typeof __PORTFOLIO_PUBLIC__ === 'undefined' ? undefined : __PORTFOLIO_PUBLIC__
