import type { Language } from '../i18n/translations'
import type { FormField } from './formMessages'
import { submitToWeb3Forms } from './web3forms'

// Two ways to deliver the forms, chosen when the site is built:
//
// - Default (e.g. the temporary Vercel site): every form goes through
//   Web3Forms, which mails the submission to the café.
// - VITE_BACKEND=hetzner (own server with PHP, see server/README.md): forms are
//   posted to /api/reservation.php. The café gets a mail with "confirm" and
//   "decline" buttons and the guest is answered automatically.
export const SELF_HOSTED = import.meta.env.VITE_BACKEND === 'hetzner'

const RESERVATION_API_URL = '/api/reservation.php'

export type FormKind = 'table' | 'event' | 'contact'

type SubmitOptions = {
  kind: FormKind
  data: FormData
  language: Language
  // Only used by the Web3Forms path:
  subject: string
  fields: FormField[]
  replyTo?: string
}

async function submitToReservationApi(
  kind: FormKind,
  data: FormData,
  language: Language,
) {
  try {
    const payload: Record<string, string> = {}
    for (const [key, value] of data.entries()) {
      if (typeof value === 'string') payload[key] = value
    }
    payload.kind = kind
    payload.language = language

    const response = await fetch(RESERVATION_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    })

    if (!response.ok) return false

    const result = await response.json()
    return result.ok === true
  } catch {
    return false
  }
}

export function submitForm({
  kind,
  data,
  language,
  subject,
  fields,
  replyTo,
}: SubmitOptions) {
  if (SELF_HOSTED) return submitToReservationApi(kind, data, language)

  return submitToWeb3Forms({ subject, fields, replyTo })
}
