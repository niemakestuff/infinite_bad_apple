#version 300 es

precision highp float;

in highp vec2 uv;
out vec4 frag_color;

uniform sampler2D frame;
uniform vec2 grid_dim;
uniform vec2 cell_size;
uniform float zoom;

void main() {
    vec2 offset = 0.5 / grid_dim;
    vec2 p = (uv - 0.5) * zoom + 0.5 + offset;

    float cell = texture2D(frame, floor(p * grid_dim) / grid_dim).r;
    vec4 inner = texture2D(frame, fract(p * grid_dim));
    vec4 inverted_inner = vec4(1.0 - inner.rgb, 1.0);

    gl_FragColor = cell > 0.5 ? inner : inverted_inner;
}
