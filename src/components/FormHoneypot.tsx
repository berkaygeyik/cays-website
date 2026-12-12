import { HONEYPOT_FIELD } from '../utils/honeypot'

// Hidden field that real visitors never see or fill in. Simple bots that
// fill every input give themselves away, and the form is then dropped
// silently (see isHoneypotFilled in utils/honeypot).
function FormHoneypot() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -left-[9999px] top-auto h-px w-px overflow-hidden opacity-0"
    >
      <label>
        Leave this field empty
        <input
          type="text"
          name={HONEYPOT_FIELD}
          tabIndex={-1}
          autoComplete="off"
        />
      </label>
    </div>
  )
}

export default FormHoneypot
