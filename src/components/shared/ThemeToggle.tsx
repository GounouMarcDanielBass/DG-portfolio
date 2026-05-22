import { useCallback, useRef, useState } from 'react'
import { useThemeContext } from '../../contexts/ThemeContext'

type CurtainPhase = 'idle' | 'falling' | 'rising'

const EASING = 'cubic-bezier(0.76, 0, 0.24, 1)'
const DURATION = 550
const BTN_SIZE = 36

function MoonIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  )
}

function SunIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="4" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  )
}

export function ThemeToggle() {
  const { theme, toggleTheme } = useThemeContext()
  const [phase, setPhase] = useState<CurtainPhase>('idle')
  const [hovered, setHovered] = useState(false)
  const [pressed, setPressed] = useState(false)
  const curtainColorRef = useRef('')

  const curtainColor = theme === 'light' ? '#0e0e0e' : '#f3ede1'

  const toggle = useCallback(() => {
    if (phase !== 'idle') return
    curtainColorRef.current = curtainColor
    setPhase('falling')

    setTimeout(() => {
      toggleTheme()
      setPhase('rising')
      setTimeout(() => setPhase('idle'), DURATION + 60)
    }, DURATION)
  }, [phase, theme, toggleTheme, curtainColor])

  const btnScale = pressed ? 0.96 : hovered ? 1.1 : 1

  return (
    <>
      <div aria-hidden="true" style={{
        position: 'fixed',
        inset: 0,
        background: curtainColorRef.current || curtainColor,
        transformOrigin: 'top',
        transform: phase === 'falling' ? 'scaleY(1)' : 'scaleY(0)',
        transition: phase !== 'idle' ? `transform ${DURATION}ms ${EASING}` : 'none',
        zIndex: 9997,
        pointerEvents: 'none',
        clipPath: phase !== 'idle' ? 'inset(0)' : 'inset(0 0 100% 0)',
      }} />
      <button
        onClick={toggle}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => { setHovered(false); setPressed(false) }}
        onMouseDown={() => setPressed(true)}
        onMouseUp={() => setPressed(false)}
        aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
        style={{
          width: BTN_SIZE,
          height: BTN_SIZE,
          borderRadius: '50%',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: theme === 'light' ? '#0e0e0e' : '#f3ede1',
          color: theme === 'light' ? '#dfd8c6' : '#1a1a1a',
          boxShadow: theme === 'light'
            ? '0 0 0 1.5px rgba(0,0,0,0.25)'
            : '0 0 0 1.5px rgba(255,255,255,0.15)',
          transform: `scale(${btnScale})`,
          transition: 'background 0.3s ease, color 0.3s ease, transform 0.15s ease, box-shadow 0.3s ease',
          outline: 'none',
          flexShrink: 0,
        }}
      >
        {theme === 'light' ? <MoonIcon /> : <SunIcon />}
      </button>
    </>
  )
}