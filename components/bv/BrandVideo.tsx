'use client'

import { useEffect, useRef, useState } from 'react'
import styles from './video.module.css'

/**
 * Build's own video player. The video streams as HLS (1080p, 720p and 480p,
 * cut into 4-second chunks), so each viewer gets the size their connection can
 * carry and can switch mid-play: Safari plays HLS itself, other browsers load
 * hls.js on demand. Branded controls: a big play button over the poster, then
 * play/pause, a scrubbable progress bar, time, mute, fullscreen and a menu
 * (speed, picture in picture). The bar shows for the first seconds of playback,
 * while the pointer is over the video, and whenever it's paused. Plain MP4s
 * play directly.
 */
export function BrandVideo({
  src,
  poster,
  title,
  ratio = '2 / 1',
  compact = false,
}: {
  src: string
  /** Optional: a plain MP4 with no poster shows its own frame at 1 second instead. */
  poster?: string
  title: string
  ratio?: string
  /** A square, icon-only play button (for grids of small videos). */
  compact?: boolean
}) {
  const hls = src.includes('.m3u8')
  const wrap = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [t, setT] = useState(0)
  const [dur, setDur] = useState(0)
  const [buffered, setBuffered] = useState(0)
  const [hover, setHover] = useState(false)
  const [recent, setRecent] = useState(false)
  const [menu, setMenu] = useState(false)
  const [rate, setRate] = useState(1)
  const wakeTimer = useRef(0)

  // Attach the stream only once someone presses play, so the page doesn't download video nobody watches.
  const attach = async () => {
    const v = video.current
    if (!v || v.dataset.ready) return
    v.dataset.ready = '1'
    if (!hls) {
      if (!v.currentSrc) v.src = src
      return
    }
    if (v.canPlayType('application/vnd.apple.mpegurl')) {
      v.src = src
      return
    }
    const { default: Hls } = await import('hls.js')
    if (Hls.isSupported()) {
      const hls = new Hls({ capLevelToPlayerSize: true, startLevel: -1 })
      hls.loadSource(src)
      hls.attachMedia(v)
      ;(v as HTMLVideoElement & { _hls?: unknown })._hls = hls
    } else {
      v.src = src
    }
  }

  const play = async () => {
    const v = video.current
    if (!v) return
    await attach()
    // The thumbnail is the frame at 1s (#t=1 on plain MP4s); playback itself starts from the top.
    if (!started && !hls) v.currentTime = 0
    setStarted(true)
    try {
      await v.play()
    } catch {}
  }
  const toggle = () => {
    const v = video.current
    if (!v) return
    if (!started || v.paused) play()
    else v.pause()
  }

  useEffect(() => {
    const v = video.current
    if (!v) return
    const on = () => {
      setPlaying(!v.paused)
      // Show the bar for the first seconds after playback starts.
      if (!v.paused) {
        setRecent(true)
        window.clearTimeout(wakeTimer.current)
        wakeTimer.current = window.setTimeout(() => setRecent(false), 2500)
      }
    }
    const time = () => {
      setT(v.currentTime)
      if (v.buffered.length) setBuffered(v.buffered.end(v.buffered.length - 1))
    }
    const meta = () => setDur(v.duration || 0)
    v.addEventListener('play', on)
    v.addEventListener('pause', on)
    v.addEventListener('timeupdate', time)
    v.addEventListener('progress', time)
    v.addEventListener('loadedmetadata', meta)
    v.addEventListener('durationchange', meta)
    return () => {
      v.removeEventListener('play', on)
      v.removeEventListener('pause', on)
      v.removeEventListener('timeupdate', time)
      v.removeEventListener('progress', time)
      v.removeEventListener('loadedmetadata', meta)
      v.removeEventListener('durationchange', meta)
      ;((v as HTMLVideoElement & { _hls?: { destroy: () => void } })._hls)?.destroy()
    }
  }, [])

  // The bar stays up for a few seconds after playback starts or the viewer taps or moves, then only while hovering.
  const wake = () => {
    setRecent(true)
    window.clearTimeout(wakeTimer.current)
    wakeTimer.current = window.setTimeout(() => setRecent(false), 2500)
  }
  const barUp = !playing || hover || recent || menu

  const seek = (e: React.PointerEvent<HTMLDivElement>) => {
    const v = video.current
    if (!v || !dur) return
    const r = e.currentTarget.getBoundingClientRect()
    v.currentTime = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * dur
  }
  const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`
  const full = () => {
    const el = wrap.current
    const v = video.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null
    if (document.fullscreenElement) return document.exitFullscreen()
    if (el?.requestFullscreen) return el.requestFullscreen()
    v?.webkitEnterFullscreen?.()
  }

  return (
    <div
      ref={wrap}
      className={styles.player}
      style={{ aspectRatio: ratio }}
      data-started={started ? '' : undefined}
      data-playing={playing ? '' : undefined}
      data-compact={compact ? '' : undefined}
      data-bar={barUp ? '' : undefined}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(true)}
      onPointerLeave={() => {
        setHover(false)
        setMenu(false)
      }}
      onPointerDown={wake}
      onKeyDown={(e) => {
        if (e.key === ' ' || e.key === 'k') {
          e.preventDefault()
          toggle()
        }
      }}
    >
      <video
        ref={video}
        className={styles.video}
        poster={poster}
        src={hls ? undefined : `${src}#t=1`}
        playsInline
        preload={hls ? 'none' : 'metadata'}
        muted={muted}
        onClick={toggle}
        aria-label={title}
      />
      {!started ? (
        <button type="button" className={styles.bigPlay} onClick={play} aria-label={`Play: ${title}`}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
          </svg>
          {compact ? null : <span>Watch {clock(dur || 165)}</span>}
        </button>
      ) : (
        <div className={styles.bar}>
          <button type="button" className={styles.ctl} onClick={toggle} aria-label={playing ? 'Pause' : 'Play'}>
            {playing ? (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
              </svg>
            )}
          </button>
          <div
            className={styles.track}
            role="slider"
            tabIndex={0}
            aria-label="Seek"
            aria-valuemin={0}
            aria-valuemax={Math.round(dur)}
            aria-valuenow={Math.round(t)}
            onPointerDown={seek}
            onKeyDown={(e) => {
              const v = video.current
              if (!v) return
              if (e.key === 'ArrowRight') v.currentTime = Math.min(dur, v.currentTime + 5)
              if (e.key === 'ArrowLeft') v.currentTime = Math.max(0, v.currentTime - 5)
            }}
          >
            <i className={styles.buf} style={{ width: `${dur ? (buffered / dur) * 100 : 0}%` }} />
            <i className={styles.fill} style={{ width: `${dur ? (t / dur) * 100 : 0}%` }} />
          </div>
          <span className={styles.time}>
            {clock(t)} / {clock(dur)}
          </span>
          <button type="button" className={styles.ctl} onClick={() => setMuted((m) => !m)} aria-label={muted ? 'Unmute' : 'Mute'}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" />
              {muted ? (
                <path d="M16 9l5 6M21 9l-5 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              ) : (
                <path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
              )}
            </svg>
          </button>
          <button type="button" className={styles.ctl} onClick={full} aria-label="Full screen">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" stroke="currentColor" strokeWidth="2" fill="none" />
            </svg>
          </button>
          <div className={styles.more}>
            <button type="button" className={styles.ctl} onClick={() => setMenu((m) => !m)} aria-label="More options" aria-expanded={menu}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="5" r="2" fill="currentColor" />
                <circle cx="12" cy="12" r="2" fill="currentColor" />
                <circle cx="12" cy="19" r="2" fill="currentColor" />
              </svg>
            </button>
            {menu ? (
              <div className={styles.menu} role="menu">
                <p>Speed</p>
                <div className={styles.rates}>
                  {[1, 1.25, 1.5, 2].map((r) => (
                    <button
                      key={r}
                      type="button"
                      role="menuitemradio"
                      aria-checked={rate === r}
                      data-on={rate === r ? '' : undefined}
                      onClick={() => {
                        if (video.current) video.current.playbackRate = r
                        setRate(r)
                      }}
                    >
                      {r}×
                    </button>
                  ))}
                </div>
                {typeof document !== 'undefined' && document.pictureInPictureEnabled ? (
                  <button
                    type="button"
                    role="menuitem"
                    className={styles.menuItem}
                    onClick={() => {
                      setMenu(false)
                      if (document.pictureInPictureElement) document.exitPictureInPicture()
                      else video.current?.requestPictureInPicture().catch(() => {})
                    }}
                  >
                    Picture in picture
                  </button>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      )}
    </div>
  )
}
