
import { useState } from 'react'
import { send } from './services'
import { Rings, Dots } from './brand'

// GitHub Pages compatible asset paths
const asset = path =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`

export const Blob = ({ c }) => (
  <span aria-hidden className={'blob ' + c} />
)

export const Video = ({ name, label, logo }) => {
  const [bad, setBad] = useState(false)

  const calm = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  const logoUrl = asset('https://smnsdra.github.io/PreviCare/frontend/public/assets/logos/logo.svg')
  const videoUrl = asset(`assets/videos/${name}.mp4`)

  if (bad && logo) {
    return (
      <img
        src={logoUrl}
        alt="PreviCare"
        className="mx-auto w-full max-w-sm"
      />
    )
  }

  return (
    <div className="glass relative !rounded-[42%_12%_38%_12%] !p-3">
      {bad ? (
        <div className="grid aspect-video place-items-center">
          <span className="relative block size-full">
            <Rings c="inset-0 m-auto h-3/4" />
          </span>
        </div>
      ) : (
        <video
          className="aspect-video w-full rounded-[inherit] object-cover"
          src={videoUrl}
          aria-label={label}
          muted
          loop
          playsInline
          autoPlay={!calm}
          controls
          preload="metadata"
          onError={() => setBad(true)}
        />
      )}
    </div>
  )
}

export const Shape = ({ src, alt }) =>
  src ? (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className="aspect-square w-full rounded-[40%_60%_55%_45%] object-cover"
    />
  ) : (
    <div aria-hidden className="relative isolate aspect-square">
      <Blob c="inset-8 bg-mist" />
      <Rings c="inset-0 m-auto w-3/4" />
      <Dots c="bottom-0 left-0 w-1/2" />
    </div>
  )

export function Form({ fields: spec, path, button, initial = {} }) {
  const [v, setV] = useState(initial)
  const [err, setErr] = useState({})
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)

  const fields = typeof spec === 'function' ? spec(v) : spec

  async function submit(e) {
    e.preventDefault()

    const form = e.currentTarget
    const x = {}

    fields.forEach(([k, label, type = 'text', , optional]) => {
      const el = form.elements[k]
      const val = type === 'checkbox'
        ? el.checked
        : el.value.trim()

      if (!optional && !val) {
        x[k] = `Add ${label.toLowerCase()}.`
      } else if (
        type === 'email' &&
        val &&
        !/^\S+@\S+\.\S+$/.test(val)
      ) {
        x[k] = 'Enter a valid email, like name@example.com.'
      } else if (
        type === 'tel' &&
        val &&
        !/^[+\d\s()-]{7,20}$/.test(val)
      ) {
        x[k] = 'Enter a valid phone number.'
      }

      const f = type === 'file' && el.files[0]

      if (
        f &&
        (!/\.(pdf|docx?)$/i.test(f.name) || f.size > 5e6)
      ) {
        x[k] = 'Use a PDF or Word file up to 5 MB.'
      }
    })

    if (fields.some(f => f[0] === 'consent') && x.consent) {
      x.consent = 'Tick the box to give consent.'
    }

    setErr(x)
    setMsg('')

    if (Object.keys(x).length) {
      form.elements[Object.keys(x)[0]].focus()
      return
    }

    setBusy(true)

    try {
      const r = await send(path, new FormData(form))

      setMsg(
        r.demo
          ? 'Your details passed all checks. Nothing was sent yet: the server is not connected.'
          : 'Sent. Thank you.'
      )

      if (!r.demo) {
        form.reset()
        setV(initial)
      }
    } catch {
      setMsg('Could not send. Check your connection and try again.')
    }

    setBusy(false)
  }

  return (
    <form
      noValidate
      onSubmit={submit}
      className="glass grid gap-4 sm:grid-cols-2"
    >
      {fields.map(([k, label, type = 'text', options, optional]) => {
        const p = {
          id: k,
          name: k,
          'aria-invalid': !!err[k],
          'aria-describedby': err[k] ? k + '-e' : undefined,
          className: 'field'
        }

        const bind = {
          ...p,
          value: v[k] || '',
          onChange: e => setV({ ...v, [k]: e.target.value })
        }

        return (
          <div
            key={k}
            className={
              ['textarea', 'checkbox', 'file'].includes(type)
                ? 'sm:col-span-2'
                : ''
            }
          >
            {type === 'checkbox' ? (
              <label className="flex gap-3">
                <input {...p} className="size-5" type="checkbox" />
                {label}
              </label>
            ) : (
              <>
                <label htmlFor={k} className="font-semibold">
                  {label}
                  {optional && ' (optional)'}
                </label>

                {type === 'textarea' ? (
                  <textarea {...bind} rows="4" />
                ) : type === 'select' ? (
                  <select {...bind}>
                    <option value="">Choose one</option>
                    {options.map(o => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                ) : type === 'file' ? (
                  <input
                    {...p}
                    type="file"
                    accept=".pdf,.doc,.docx"
                  />
                ) : (
                  <input {...bind} type={type} />
                )}
              </>
            )}

            {err[k] && (
              <p id={k + '-e'} className="text-red-800">
                {err[k]}
              </p>
            )}
          </div>
        )
      })}

      <div className="sm:col-span-2">
        <button className="btn" disabled={busy}>
          {busy ? 'Sending…' : button}
        </button>

        <p role="status" className="mt-3 font-semibold">
          {msg}
        </p>
      </div>
    </form>
  )
}
