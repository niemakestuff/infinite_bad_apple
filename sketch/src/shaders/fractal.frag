#version 100

precision mediump float;

varying vec2 uv;

uniform sampler2D frame;
uniform vec2 grid;

void main() {
    float cell = texture2D(frame, floor(uv * grid) / grid).r;
    vec4 inner = texture2D(frame, fract(uv * grid));
    vec4 inverted_inner = vec4(1.0 - inner.rgb, 1.0);

    gl_FragColor = cell > 0.5 ? inner : inverted_inner;
}
