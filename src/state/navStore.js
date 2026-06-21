// Lightweight shared store so HTML (Navbar) can ask the 3D scene
// (CameraRig inside <Canvas>) to fly to a section.
//
// No external deps — just a module-level event emitter. Subscribers receive
// the new target every time `navigateTo` is called (the timestamp guarantees
// re-firing even when the same sectionId is requested twice).

let target = null
const listeners = new Set()

export const navStore = {
  navigateTo(sectionId) {
    target = { sectionId, timestamp: performance.now() }
    listeners.forEach((fn) => fn(target))
  },
  subscribe(fn) {
    listeners.add(fn)
    return () => listeners.delete(fn)
  },
  getTarget() {
    return target
  },
}
