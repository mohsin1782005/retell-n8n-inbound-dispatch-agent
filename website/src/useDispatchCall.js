import { useCallback, useEffect, useRef, useState } from 'react'
import { RetellClient } from 'retell-client-js-sdk'

// Public values only. The Retell public key is meant for browsers and is limited
// to the domains allowed in the Retell dashboard. No secret API key lives here.
// Env vars override these defaults (see env.example).
const PUBLIC_KEY = import.meta.env.VITE_RETELL_PUBLIC_KEY || 'public_key_76f52ebe2693cd59d5f10'
const AGENT_ID = import.meta.env.VITE_RETELL_AGENT_ID || 'agent_ae8b941cec621026f8973e7c23'
const MAX_CALL_MS = 3 * 60 * 1000 // hard stop so a left-open tab cannot burn credits

export const voiceConfigured = Boolean(PUBLIC_KEY && AGENT_ID)

/**
 * Starts and stops a live browser call with the Retell voice agent.
 * status: idle | connecting | live | ended | error
 * When keys are missing, falls back to the animation preview and says so.
 */
export function useDispatchCall() {
  const [status, setStatus] = useState('idle')
  const [note, setNote] = useState('')
  const callRef = useRef(null)
  const clientRef = useRef(null)
  const capRef = useRef(null)
  const previewRef = useRef(null)
  const failedRef = useRef(false)

  const reset = useCallback((message = '') => {
    clearTimeout(capRef.current)
    callRef.current = null
    setStatus('idle')
    setNote(message)
  }, [])

  const stop = useCallback(async () => {
    const call = callRef.current
    if (call) {
      try { await call.end() } catch { /* already ended */ }
    }
    reset()
  }, [reset])

  const start = useCallback(() => {
    if (!clientRef.current) clientRef.current = new RetellClient({ key: PUBLIC_KEY })
    failedRef.current = false
    setStatus('connecting')
    setNote('Connecting to dispatch. Allow microphone access when asked.')

    const call = clientRef.current.createWebCall({
      agent_id: AGENT_ID,
      metadata: { source: 'marlowe-vane-website' },
      hooks: {
        onStatus: (s) => {
          if (s === 'live') {
            setStatus('live')
            setNote('Live. Speak now. Tap again to end the call.')
          }
        },
        // A failed connection also fires end; keep the error message in that case.
        onEnd: () => { if (!failedRef.current) reset('Call ended.') },
        onError: (err) => {
          failedRef.current = true
          const denied = /permission|denied|notallowed/i.test(String(err && (err.message || err.name)))
          reset(denied
            ? 'Microphone access is needed to talk to the dispatcher.'
            : 'Could not connect the call. Please try again.')
          setStatus('error')
        },
      },
    })
    callRef.current = call
    clearTimeout(capRef.current)
    capRef.current = setTimeout(() => { call.end().catch(() => {}) }, MAX_CALL_MS)
  }, [reset])

  const toggle = useCallback(() => {
    if (!voiceConfigured) {
      // No keys in this build: keep the old animation-only preview, labelled as such.
      clearTimeout(previewRef.current)
      setStatus('live')
      setNote('Animation preview. The live voice agent is not connected in this build.')
      previewRef.current = setTimeout(() => reset(), 5000)
      return
    }
    if (status === 'connecting' || status === 'live') stop()
    else start()
  }, [status, start, stop, reset])

  useEffect(() => () => {
    clearTimeout(capRef.current)
    clearTimeout(previewRef.current)
    const call = callRef.current
    if (call) call.end().catch(() => {})
  }, [])

  return { talking: status === 'connecting' || status === 'live', status, note, toggle }
}
