/**
 * Lets the still avatar look around and blink. The picture is bent in a small
 * fragment shader: the head is treated as a dome, so its middle travels further
 * than its edges, and the eyes travel a little further again.
 *
 * It runs in a worker because starting WebGL can hold up a slow phone.
 */
const VERTEX = `#version 300 es
out vec2 uv;
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  uv = vec2(p.x, 1.0 - p.y);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 color;
uniform sampler2D picture;
uniform vec2 look;
uniform float lid;

const vec2 HEAD = vec2(0.496, 0.262);
const vec2 HEAD_SIZE = vec2(0.2, 0.165);
const vec2 LEFT_EYE = vec2(0.4383, 0.2865);
const vec2 RIGHT_EYE = vec2(0.5533, 0.2865);
const vec2 EYE = vec2(0.0145, 0.0138);
const float BROW_GAP = 0.0178; // clear skin between the eye and the brow

void main() {
  vec2 r = (uv - HEAD) / HEAD_SIZE;
  float dome = sqrt(max(0.0, 1.0 - dot(r, r)));
  float head = 1.0 - smoothstep(0.37, 0.475, uv.y);
  vec2 at = uv - look * vec2(1.0, 0.62) * (head * 0.009 + dome * 0.02);

  vec2 eye = at.x < HEAD.x ? LEFT_EYE : RIGHT_EYE;
  float near = 1.0 - smoothstep(1.0, 1.55, length((at - eye) / EYE));
  at -= look * vec2(0.0035, 0.0018) * near;
  color = texture(picture, at);

  if (lid < 1.0) {
    // Cover the eye with the skin above it, then draw the eye again, squeezed.
    vec2 d = at - eye;
    vec4 skin = texture(picture, vec2(at.x, eye.y - BROW_GAP));
    color = mix(color, skin, 1.0 - smoothstep(1.08, 1.28, length(d / EYE)));
    float open = max(lid, 0.13);
    vec2 squeezed = vec2(d.x, d.y / open);
    float edge = length(squeezed / EYE);
    color = mix(color, texture(picture, eye + squeezed * 0.93), 1.0 - smoothstep(0.86, 1.0, edge));
  }
}`;

const BLINK = 190; // ms

function program(gl) {
  const result = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(result, shader);
  }
  gl.linkProgram(result);
  if (!gl.getProgramParameter(result, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(result) || "Shader failed");
  return result;
}

let gl;
let lookAt;
let lidAt;
let frame = 0;
let visible = true;
let blinkAt = -Infinity;
const aim = { x: 0, y: 0 };
const look = { x: 0, y: 0 };

function start(canvas, picture) {
  gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl) throw new Error("WebGL2 is not available");
  const shader = program(gl);
  gl.useProgram(shader);
  lookAt = gl.getUniformLocation(shader, "look");
  lidAt = gl.getUniformLocation(shader, "lid");
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, picture);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  picture.close();
}

function draw(now) {
  const t = (now - blinkAt) / BLINK;
  gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);
  gl.uniform2f(lookAt, look.x, look.y);
  gl.uniform1f(lidAt, t >= 0 && t < 1 ? Math.abs(t * 2 - 1) : 1);
  gl.clear(gl.COLOR_BUFFER_BIT);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
}
function tick() {
  const now = performance.now();
  look.x += (aim.x - look.x) * 0.12;
  look.y += (aim.y - look.y) * 0.12;
  draw(now);
  const moving = Math.abs(aim.x - look.x) + Math.abs(aim.y - look.y) > 0.002;
  frame = visible && (moving || now - blinkAt < BLINK + 40) ? requestAnimationFrame(tick) : 0;
}
// Frames are drawn only while he moves.
const wake = () => {
  if (visible) frame ||= requestAnimationFrame(tick);
};

const on = {
  async start({ canvas, picture, address, width, height }) {
    try {
      if (!picture) {
        const response = await fetch(address);
        picture = await createImageBitmap(await response.blob(), { premultiplyAlpha: "premultiply" });
      }
      start(canvas, picture);
      on.size({ width, height });
      self.postMessage("ready");
    } catch (error) {
      self.postMessage(String(error));
    }
  },
  size({ width, height }) {
    gl.canvas.width = width;
    gl.canvas.height = height;
    draw(performance.now());
  },
  look({ x, y }) {
    aim.x = x;
    aim.y = y;
    wake();
  },
  blink() {
    blinkAt = performance.now();
    wake();
  },
  visible({ value }) {
    visible = value;
    wake();
  },
};
self.onmessage = ({ data }) => on[data.type](data);
