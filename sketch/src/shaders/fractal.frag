#version 300 es

precision highp int;
precision highp float;

in vec2 uv;
out vec4 frag_color;

uniform sampler2D frame; // Black and white, 1:1 aspect ratio

void main() {
    frag_color = texture(frame, uv);
}
