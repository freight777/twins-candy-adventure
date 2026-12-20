// Getting a 3D game's shaders ready while the loading screen is up, without freezing the page.
// three.js compiles a shader program the first time something is drawn with it, and some graphics drivers do that work on
// the page's own thread: a scene with a lot of fancy materials (the Claw Machine's toys) froze for 20 seconds or more.
// Here each object is compiled on its own, with a breath in between, so the loading bar keeps moving, the house on the
// loading screen keeps working, and no single pause is longer than one shader. (Measured on a Windows laptop: the Claw
// Machine went from a 20-second freeze on its first frame to short pauses while loading.)
const BREATH = () => new Promise((r) => setTimeout(r, 0));

/**
 * @param renderer  the THREE.WebGLRenderer
 * @param scene     the scene as it will be drawn (its lights decide the shaders)
 * @param camera    the camera it will be drawn with
 * @param onProgress  0..1 as it goes
 * @param maxMs     give up after this long (the first frames compile the rest)
 * @param target    where the scene is really drawn: a game with after-effects draws into an offscreen buffer first, and
 *                  three.js builds a different shader for that (no tone mapping, linear colour), so compile for the same one
 */
export async function compileGently(renderer, scene, camera, { onProgress, maxMs = 60_000, target = null } = {}) {
  const seen = new Set(), list = [];
  scene.traverse((o) => {
    if (!(o.isMesh || o.isPoints || o.isLine || o.isSprite) || !o.material) return;
    // objects drawn the same way share a program: one of each is enough
    const k = [].concat(o.material).map((m) => m.uuid).join() + (o.isInstancedMesh ? 'i' : '') + (o.isSkinnedMesh ? 's' : '') + (o.receiveShadow ? 'r' : '') + (o.geometry?.attributes?.color ? 'c' : '');
    if (!seen.has(k)) { seen.add(k); list.push(o); }
  });
  const t0 = performance.now(), progs = new Set(); let since = t0;
  const breathe = async (k) => { if (performance.now() - since > 40) { onProgress?.(k); await BREATH(); since = performance.now(); } };   // a breath every ~40 ms of work
  // 1. hand every shader to the driver: where it can (most can), it builds them side by side on its own threads
  for (let i = 0; i < list.length && performance.now() - t0 < maxMs; i++) {
    const was = renderer.getRenderTarget(); renderer.setRenderTarget(target);
    try {
      renderer.compile(list[i], camera, scene);
      for (const m of [].concat(list[i].material)) { const p = renderer.properties.get(m).currentProgram; if (p) progs.add(p); }
    } catch { /* the first frame compiles it instead */ }
    renderer.setRenderTarget(was);
    await breathe(.5 * (i + 1) / list.length);
  }
  // 2. wait for them without blocking the page
  const waiting = () => [...progs].filter((p) => !p.isReady()).length;
  for (let left = waiting(); left && performance.now() - t0 < maxMs; left = waiting()) { onProgress?.(.5 + .4 * (1 - left / progs.size)); await new Promise((r) => setTimeout(r, 30)); }
  // 3. use each once now (some drivers only really finish a program when it is first used), while the loading screen is up
  let i = 0;
  for (const p of progs) { try { p.getUniforms(); } catch { /* the first frame instead */ } await breathe(.9 + .1 * (++i / progs.size)); }
  onProgress?.(1);
}
