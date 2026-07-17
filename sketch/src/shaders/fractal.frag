#version 100

precision mediump float;

varying vec2 uv;

uniform sampler2D frame;
uniform vec2 grid;
uniform float zoom;

void main() {
    vec2 p = (uv - 0.5) * zoom + 0.5;

    float cell = texture2D(frame, floor(p * grid) / grid).r;
    vec4 inner = texture2D(frame, fract(p * grid));
    vec4 inverted_inner = vec4(1.0 - inner.rgb, 1.0);

    gl_FragColor = cell > 0.5 ? inner : inverted_inner;
}
