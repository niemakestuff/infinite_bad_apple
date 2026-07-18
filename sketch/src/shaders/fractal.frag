#version 300 es

precision highp int;
precision highp float;

in vec2 uv;
out vec4 frag_color;

uniform sampler2D frame; // Black and white, 1:1 aspect ratio
uniform int frame_size;
uniform float zoom;

ivec2 get_coords() {
    vec2 zoomed_uv = (uv - 0.5) / zoom + 0.5;
    vec2 unnorm_uv = zoomed_uv * float(frame_size);
    return ivec2(unnorm_uv);
}

vec4 get_texel(ivec2 coords) {
    return texelFetch(frame, coords, 0);
}

void main() {
    frag_color = get_texel(get_coords());
}
