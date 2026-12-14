import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { normalizePath, type Plugin } from 'vite'

// Present only these ten files to Vite. The archive stays outside the web root.
const components = ['SplitFlapText', 'TextType', 'Galaxy', 'DitherVeil', 'StarBorder']
const modules = new Map(components.flatMap(name => ['jsx', 'css'].map(ext => {
  const file = name + '.' + ext
  return [file, normalizePath(resolve('src/__prepared', file))] as const
})))

function adapt(file: string, source: string) {
  let code = source.replaceAll('\r\n', '\n')
  function change(before: string | RegExp, after: string) {
    const next = code.replace(before, after)
    if (next === code) throw Error('Review changed prepared component: ' + file + ' ' + before)
    code = next
  }
  if (file === 'SplitFlapText.jsx') {
    // Offset each line on the component's own clock and signal its final frame.
    change('  flipDuration = 0.12,', '  initialDelay = 0, onComplete, charsetFor,\n  flipDuration = 0.12,')
    change('start: cascadeStep(', 'start: initialDelay + cascadeStep(')
    change('sequence: buildSequence(target[index], flips, glyphs),',
      'sequence: buildSequence(target[index], flips, charsetFor?.(target[index]) ?? glyphs),')
    // Consecutive identical faces look frozen. Reserve the target for the last flip.
    change('steps.push(sampleChar(charset));',
      "const choices = charset.replace(target, '').replace(steps.at(-1) ?? '', ''); steps.push(sampleChar(choices || charset));")
    change('          fromRef.current = null;\n        }', '          fromRef.current = null;\n          onComplete?.();\n        }')
    // Size each tile from its final proportional glyph, even while blank.
    change('key={`${index}-${tiles.length}`}', 'data-glyph={label[index]} data-pending={tile.current === " " || undefined} key={`${index}-${tiles.length}`}')
  }
  if (file === 'TextType.jsx') {
    // No GSAP cursor. Keep the original typer, but reserve the rest of each word.
    change("import { gsap } from 'gsap';", '')
    change(/ {2}useEffect\(\(\) => \{\n {4}const blink = blinkRef[\s\S]*?(?= {2}useEffect\(\(\) => \{\n {4}if \(!isVisible\))/, '')
    change('} else if (loop || index', '} else if (!loop && index === textArray.length - 1) { onSentenceCompleteRef.current?.(); } else if (loop || index')
    change('{!reverseMode && caret}', '{!reverseMode && <span style={{ visibility: "hidden" }}>{chars.slice(shown).join("")}</span>}')
  }
  if (file === 'StarBorder.jsx') {
    change('Math.ceil(length / 2)', 'Math.ceil(length / 4)')
    change('if (!alive) return;\n      const s = settingsRef.current;',
      'if (!alive) return;\n      if (now - last < 32) { raf = requestAnimationFrame(frame); return; }\n      const s = settingsRef.current;')
  }
  if (file === 'Galaxy.jsx') {
    // Use the prepared parallel compile path for the base shader too.
    change('if (!variant(initial.palette.length > 0, false, false, true))',
      'if (!entry(initial.palette.length > 0, false, false).program)')
    change('const base = variant(palette, false, false, true);',
      'const base = variant(palette, false, false, false);')
    change('if (!base) return;', 'if (!base) { if (entry(palette, false, false).done) visible = false; return; }')
    change('if (busy) raf =', 'if (busy && visible && !gl.isContextLost()) raf =')
    // Sample travel once per drawn frame. Native pointer coordinates drive the radial push.
    change('const render = () => {', `let travel = 0, energy = 0, paused = false;
    const render = () => {
      if (paused || !visible || document.hidden) return;`)
    change('const motion = s.disableAnimation', `const targetSpeed = Math.min(1, travel / (dt * 1250));
      travel = 0;
      energy += (targetSpeed - energy) * (1 - Math.exp(-dt / (targetSpeed > energy ? .11 : .42)));
      const motion = s.disableAnimation`)
    change('const flight = (s.starSpeed / 10)', 'const flight = (1 + 3 * energy) * (s.starSpeed / 10)')
    change('dt * s.rotationSpeed', 'dt * (1 + 2 * energy) * s.rotationSpeed')
    change('u.uRepulsionStrength, s.repulsionStrength', 'u.uRepulsionStrength, s.repulsionStrength + .75 * energy')
    change('dt / 0.325', 'dt / 0.14')
    change('const onPointerMove = event => {', `const onPointerMove = event => {
      if (paused || !visible || document.hidden || event.pointerType === 'touch') return;
      if (pointer.inside) travel += Math.hypot(event.movementX, event.movementY);`)
    change('if (!visible || document.hidden)', 'if (paused || !visible || document.hidden)')
    change('if (!raf && visible', 'if (!paused && !raf && visible')
    change('const onVisibility = () => {', `const onVisibility = () => {
      paused = !!document.querySelector('.details[open]');
      pointer.inside = false;
      travel = energy = 0;`)
    change('intersection.observe(container);', `intersection.observe(container);
    const dialogs = new MutationObserver(onVisibility);
    const projects = document.getElementById('projects');
    if (projects) dialogs.observe(projects, { childList: true });
    onVisibility();`)
    change('intersection.disconnect();', 'dialogs.disconnect(); intersection.disconnect();')
    change('const dt = last ?', 'if (last && now - last < 40) { wake(); return; }\n      const dt = last ?')
    change('const ratio = Math.min(s.dpr || window.devicePixelRatio || 1, 2);',
      'const ratio = Math.min(s.dpr, 900 / width, 650 / height);')
  }
  if (file === 'DitherVeil.jsx') {
    // Quantize the portrait's own RGB values without the demo's darkening curve.
    change('return uPalette == 1 ? grade(c)', 'return uPalette == 1 ? c')
    change('src = DEFAULT_SRC,', 'src = DEFAULT_SRC, startPoint,')
    change('introStart = performance.now();', 'introStart = performance.now() - INTRO_MS;')
    // Seed the native brush even when the pointer stops during the lazy import.
    change("    container.addEventListener('pointermove'", `    const target = container.closest('.portrait-veil').parentElement;
    onMove({clientX: startPoint.current.x, clientY: startPoint.current.y});
    container.addEventListener('pointermove'`)
    change(/container\.(add|remove)EventListener/g, 'target.$1EventListener')
    change('if (resizePending) {', 'if (!resizePending && now - last < 32) { raf = requestAnimationFrame(frame); return; }\n      if (resizePending) {')
    // Reuse the decoded portrait, never request a second texture or remote default.
    change(/const DEFAULT_SRC = .*;/, 'const DEFAULT_SRC = null;')
    change('const renderer = new Renderer({ dpr: Math.min(window.devicePixelRatio || 1, 2), alpha: false, antialias: false });',
      `const surface = document.createElement('canvas');
      if (!surface.getContext('webgl2', { alpha: false, antialias: false })) return;
      const renderer = new Renderer({ canvas: surface, dpr: 1, alpha: false, antialias: false });`)
    change(/ {4}const img = new Image\(\);[\s\S]*?img.onload = \(\) => \{/, '    const img = src;\n    {')
    change('    img.src = src;', '')
    change('      img.onload = null;', '')
    change('renderer.render({ scene: viewMesh });', "renderer.render({ scene: viewMesh });\n      if (!canvas.dataset.ready) canvas.dataset.ready = 'true';")
  }
  if (file === 'StarBorder.jsx' || file === 'DitherVeil.jsx') {
    const visible = file === 'StarBorder.jsx' ? 'state.visible' : 'visible'
    change('let raf = 0;', `let raf = 0;
    let projectOpen = !!document.querySelector('.details[open]');
    const suspended = () => document.hidden || projectOpen;`)
    change('const frame = now => {\n      raf = 0;', `const frame = now => {
      raf = 0;
      if (!${visible} || suspended()) return;`)
    change('const wake = () => {\n      if (raf ||', 'const wake = () => {\n      if (suspended() || raf ||')
    change('wakeRef.current = wake;', `wakeRef.current = wake;
    const syncVisibility = () => {
      projectOpen = !!document.querySelector('.details[open]');
      if (suspended()) { cancelAnimationFrame(raf); raf = 0; }
      else wake();
    };
    document.addEventListener('visibilitychange', syncVisibility);
    const projectObserver = new MutationObserver(syncVisibility);
    const projects = document.getElementById('projects');
    if (projects) projectObserver.observe(projects, { childList: true });`)
    change('      resizeObserver.disconnect();', '      document.removeEventListener("visibilitychange", syncVisibility);\n      projectObserver.disconnect();\n      resizeObserver.disconnect();')
  }
  return code
}

export function preparedEffects(releasedSources?: ReadonlyMap<string, Buffer>): Plugin {
  return {
    name: 'portfolio-prepared-effects',
    enforce: 'pre',
    resolveId(id, importer) {
      // React Refresh also imports the module by its absolute Vite ID.
      if (id.includes('/__prepared/') && modules.get(id.split('/').pop()!) === id) return id
      if (id.startsWith('prepared/')) return modules.get(id.slice(9))
      if (importer?.includes('/__prepared/') && id.startsWith('./')) return modules.get(id.slice(2))
      if (id.startsWith('/__prepared/')) return modules.get(id.slice(12))
    },
    load(id) {
      const file = id.split('/').pop()!
      if (modules.get(file) !== id) return
      if (releasedSources) {
        const source = releasedSources.get(file)
        if (!source) throw Error('Missing cleared animation source: ' + file)
        return adapt(file, source.toString('utf8'))
      }
      const path = resolve('ui-components/src', file)
      this.addWatchFile(path)
      return adapt(file, readFileSync(path, 'utf8'))
    }
  }
}
