import { createPortraitFallback, loadPortrait } from './portrait-fallback';

export type PortraitState = { x: number; y: number; radius: number; reveal: number };

export function pointerRadius(viewportWidth: number) {
  return viewportWidth <= 760 ? 148 : Math.min(220, Math.max(128, viewportWidth * .15));
}

const vertexSource = `
attribute vec2 position;
varying vec2 uv;
void main() {
  uv = vec2(position.x * .5 + .5, .5 - position.y * .5);
  gl_Position = vec4(position, 0., 1.);
}`;

const fragmentSource = `
precision highp float;
varying vec2 uv;
uniform sampler2D human;
uniform sampler2D armor;
uniform vec2 size;
uniform vec2 pointer;
uniform float radius;
uniform float reveal;
void main() {
  vec4 base = texture2D(human, uv);
  vec4 suit = texture2D(armor, uv);

  // Keep the original face/hair. Extract only blue light from the second face.
  float cheek = smoothstep(.49, .54, uv.x) * (1. - smoothstep(.64, .68, uv.x));
  cheek *= smoothstep(.08, .10, uv.y) * (1. - smoothstep(.295, .33, uv.y));
  float emission = smoothstep(.05, .22, suit.b - suit.r) * smoothstep(.3, .85, suit.b);
  vec3 face = min(vec3(1.), base.rgb + vec3(.20, .65, 1.) * emission * cheek * .85);

  // Broad feather through the neck, with no rectangular head seam.
  float body = smoothstep(.26, .33, uv.y);
  vec4 natural = vec4(base.rgb * base.a, base.a);
  vec4 cyberFace = vec4(face * base.a, base.a);
  vec4 cyberBody = vec4(suit.rgb * suit.a, suit.a);
  vec4 cyber = mix(cyberFace, cyberBody, body);
  float lens = (1. - smoothstep(radius * .45, radius, distance(uv * size, pointer))) * reveal;
  gl_FragColor = mix(natural, cyber, lens);
}`;

/** Two static image textures; no frame sequence or continuous rendering loop. */
export function createPortraitRenderer(
  canvas: HTMLCanvasElement,
  sources: { human: string; armor: string },
  onReady: (ready: boolean) => void,
) {
  const controller = new AbortController();
  const images = Promise.all([loadPortrait(sources.human, controller.signal), loadPortrait(sources.armor, controller.signal)]);
  let candidate: WebGLRenderingContext | null = null;
  try { candidate = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false }); } catch { /* Use the interactive 2D renderer. */ }
  if (!candidate) {
    const fallback = createPortraitFallback(canvas, images, onReady);
    return { update: fallback.update, dispose() { controller.abort(); fallback.dispose(); } };
  }
  const gl = candidate;
  let disposed = false;
  let program: WebGLProgram | null = null;
  let buffer: WebGLBuffer | null = null;
  let textures: WebGLTexture[] = [];
  const shaders: WebGLShader[] = [];
  let state: PortraitState = { x: 0, y: 0, radius: 148, reveal: 0 };
  let uniforms: Record<string, WebGLUniformLocation | null> = {};
  let fallback: ReturnType<typeof createPortraitFallback> | null = null;
  const useFallback = () => {
    if (disposed || fallback) return;
    fallback = createPortraitFallback(canvas, images, onReady);
    fallback.update(state);
  };

  const release = () => {
    textures.forEach(texture => gl.deleteTexture(texture)); textures = [];
    shaders.splice(0).forEach(shader => gl.deleteShader(shader));
    gl.deleteBuffer(buffer); gl.deleteProgram(program); program = null; buffer = null;
  };
  const draw = () => {
    if (disposed || !program || gl.isContextLost()) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.round(rect.width * ratio), height = Math.round(rect.height * ratio);
    if (canvas.width !== width || canvas.height !== height) { canvas.width = width; canvas.height = height; }
    gl.viewport(0, 0, width, height);
    gl.useProgram(program);
    gl.uniform2f(uniforms.size, rect.width, rect.height);
    gl.uniform2f(uniforms.pointer, state.x, state.y);
    gl.uniform1f(uniforms.radius, state.radius);
    gl.uniform1f(uniforms.reveal, state.reveal);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };
  const initialize = async () => {
    try {
      const portraits = await images;
      if (disposed || gl.isContextLost()) return;
      const compile = (type: number, source: string) => {
        const shader = gl.createShader(type);
        if (!shader) throw new Error('Portrait shader unavailable');
        shaders.push(shader); gl.shaderSource(shader, source); gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error('Portrait shader failed');
        return shader;
      };
      program = gl.createProgram();
      if (!program) throw new Error('Portrait program unavailable');
      gl.attachShader(program, compile(gl.VERTEX_SHADER, vertexSource));
      gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fragmentSource));
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error('Portrait linking failed');
      gl.useProgram(program);
      buffer = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const position = gl.getAttribLocation(program, 'position');
      gl.enableVertexAttribArray(position); gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      portraits.forEach((portrait, i) => {
        const texture = gl.createTexture();
        if (!texture) throw new Error('Portrait texture unavailable');
        textures.push(texture); gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, portrait);
        gl.uniform1i(gl.getUniformLocation(program!, i ? 'armor' : 'human'), i);
      });
      uniforms = Object.fromEntries(['size', 'pointer', 'radius', 'reveal'].map(key => [key, gl.getUniformLocation(program!, key)]));
      draw(); onReady(true);
    } catch {
      release(); useFallback();
    }
  };
  const lost = (event: Event) => { event.preventDefault(); onReady(false); useFallback(); };
  const restored = () => { fallback?.dispose(); fallback = null; release(); void initialize(); };
  canvas.addEventListener('webglcontextlost', lost);
  canvas.addEventListener('webglcontextrestored', restored);
  void initialize();
  return {
    update(next: PortraitState) { state = next; if (fallback) fallback.update(next); else draw(); },
    dispose() {
      disposed = true; controller.abort(); fallback?.dispose(); release();
      canvas.removeEventListener('webglcontextlost', lost);
      canvas.removeEventListener('webglcontextrestored', restored);
    },
  };
}

