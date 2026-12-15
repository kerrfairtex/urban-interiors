// Browser only: installing the shop as a phone app (see public/manifest.webmanifest).
//
// Android Chrome (and desktop Chrome/Edge) offer to install with a `beforeinstallprompt`
// event; it's kept here so the menu can show its own "Install app" button instead of the
// browser's mini bar. iPhone Safari has no such event: people add it with Share → Add to
// Home Screen, so the menu shows those steps instead.
import { useEffect, useState } from 'react'

let deferred = null
const listeners = new Set()
const notify = () => listeners.forEach(f => f())

// Called once from _app, before any component needs it.
export const initInstallPrompt = () => {
    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault()
        deferred = e
        notify()
    })
    window.addEventListener('appinstalled', () => {
        deferred = null
        notify()
    })
}

// True when the page is running as the installed app (no browser bar).
export const isStandalone = () =>
    typeof window !== 'undefined' &&
    (window.matchMedia?.('(display-mode: standalone)').matches || window.navigator.standalone === true)

const isIos = () => /iphone|ipad|ipod/i.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) // iPadOS reports as a Mac

// { canInstall, iosSteps, install }: canInstall when the browser can install right away;
// iosSteps when it's an iPhone/iPad not yet running as the app. Both false on the server and
// the first render, so the page matches the server's HTML.
export const useInstallApp = () => {
    const [, setTick] = useState(0)
    const [env, setEnv] = useState({ ready: false, standalone: false, ios: false })
    useEffect(() => {
        const update = () => setTick(n => n + 1)
        listeners.add(update)
        setEnv({ ready: true, standalone: isStandalone(), ios: isIos() })
        return () => { listeners.delete(update) }
    }, [])
    return {
        canInstall: env.ready && !env.standalone && !!deferred,
        iosSteps: env.ready && !env.standalone && env.ios,
        install: async () => {
            if (!deferred) return
            const prompt = deferred
            deferred = null
            prompt.prompt()
            await prompt.userChoice.catch(() => null)
            notify()
        }
    }
}
