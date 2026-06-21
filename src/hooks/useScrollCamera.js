import { useEffect, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { sections } from '../data/portfolio.js'
import { navStore } from '../state/navStore.js'

// Section camera waypoints. Index matches `sections` from data/portfolio.js.
export const cameraWaypoints = [
  { pos: [0,   0,  8], look: [0,   0, 0] },   // hero
  { pos: [0,  -8,  9], look: [0,  -8, 0] },   // projects
  { pos: [0, -16,  8], look: [0, -16, 0] },   // skills
  { pos: [0, -24, 10], look: [0, -24, 0] },   // timeline
  { pos: [0, -32,  7], look: [0, -32, 0] },   // contact
]

// Resolve the scroll-Y position that corresponds to a section index.
function scrollPosForSection(idx) {
  const max = document.documentElement.scrollHeight - window.innerHeight
  if (max <= 0) return 0
  return (idx / (cameraWaypoints.length - 1)) * max
}

/**
 * Reads window scroll → 0..1 progress across the page. Used for normal
 * wheel/touch scrolling driving the camera.
 */
export function useScrollProgress() {
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? window.scrollY / max : 0
      setProgress(Math.max(0, Math.min(1, p)))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])
  return progress
}

const easeInOutCubic = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2

/**
 * Drives the camera. Two modes:
 *   1. Idle  — lerps the camera along waypoints based on scroll progress.
 *   2. Nav   — when navStore fires, tweens camera directly from current pose
 *              to the target waypoint over `duration`ms. On completion, syncs
 *              window.scrollY so subsequent wheel-scroll picks up naturally.
 */
export function useCameraScroll(progressRef) {
  const tmpPos = useRef(new THREE.Vector3()).current
  const tmpLook = useRef(new THREE.Vector3()).current
  const navRef = useRef(null)

  // Subscribe once to nav events from the Navbar (or anywhere else).
  useEffect(() => {
    return navStore.subscribe((target) => {
      const idx = sections.indexOf(target.sectionId)
      if (idx < 0) return
      navRef.current = {
        idx,
        startTime: null,           // captured on the first frame after request
        startPos: new THREE.Vector3(),
        startLook: new THREE.Vector3(),
        duration: 1200,
        token: target.timestamp,
      }
    })
  }, [])

  useFrame(({ camera, clock }) => {
    const nav = navRef.current

    if (nav) {
      // First frame of this nav request: snapshot starting pose.
      if (nav.startTime === null) {
        nav.startTime = performance.now()
        nav.startPos.copy(camera.position)

        // Reconstruct current lookAt from camera direction.
        const dir = new THREE.Vector3()
        camera.getWorldDirection(dir)
        nav.startLook.copy(camera.position).add(dir.multiplyScalar(8))
      }

      const target = cameraWaypoints[nav.idx]
      const elapsed = performance.now() - nav.startTime
      const t = Math.min(1, elapsed / nav.duration)
      const e = easeInOutCubic(t)

      tmpPos.set(
        THREE.MathUtils.lerp(nav.startPos.x, target.pos[0], e),
        THREE.MathUtils.lerp(nav.startPos.y, target.pos[1], e),
        THREE.MathUtils.lerp(nav.startPos.z, target.pos[2], e),
      )
      tmpLook.set(
        THREE.MathUtils.lerp(nav.startLook.x, target.look[0], e),
        THREE.MathUtils.lerp(nav.startLook.y, target.look[1], e),
        THREE.MathUtils.lerp(nav.startLook.z, target.look[2], e),
      )

      camera.position.copy(tmpPos)
      camera.lookAt(tmpLook)

      if (t >= 1) {
        // Hand control back to the scroll-driven path AND park window.scrollY
        // at the matching position so natural scrolling resumes from here.
        const scrollY = scrollPosForSection(nav.idx)
        window.scrollTo({ top: scrollY, left: 0, behavior: 'auto' })
        navRef.current = null
      }
      return
    }

    // Idle: scroll-driven camera lerp between adjacent waypoints.
    const p = progressRef.current ?? 0
    const segments = cameraWaypoints.length - 1
    const f = p * segments
    const i = Math.min(segments - 1, Math.floor(f))
    const t = f - i
    const a = cameraWaypoints[i]
    const b = cameraWaypoints[i + 1]

    tmpPos.set(
      THREE.MathUtils.lerp(a.pos[0], b.pos[0], t),
      THREE.MathUtils.lerp(a.pos[1], b.pos[1], t),
      THREE.MathUtils.lerp(a.pos[2], b.pos[2], t),
    )
    tmpLook.set(
      THREE.MathUtils.lerp(a.look[0], b.look[0], t),
      THREE.MathUtils.lerp(a.look[1], b.look[1], t),
      THREE.MathUtils.lerp(a.look[2], b.look[2], t),
    )

    camera.position.lerp(tmpPos, 0.08)
    camera.lookAt(tmpLook)
  })
}
