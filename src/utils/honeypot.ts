// Name of the hidden spam-trap field rendered by <FormHoneypot />.
export const HONEYPOT_FIELD = 'hp_url'

/** True when a bot filled in the hidden field (real visitors never see it). */
export function isHoneypotFilled(data: FormData) {
  const value = data.get(HONEYPOT_FIELD)
  return typeof value === 'string' && value.trim() !== ''
}
