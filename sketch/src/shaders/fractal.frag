#version 300 es

precision highp int;
precision highp float;

in vec2 uv;
out vec4 frag_color;

uniform sampler2D frame; // Black and white, 1:1 aspect ratio
uniform int frame_size;
uniform float zoom;

int ipow(int base, int power) {
    int r = 1;

    for (int i = 0; i < power; i++) {
        r *= base;
    }

    return r;
}

ivec2 get_coords(int rec_level) {
    vec2 zoomed_uv = (uv - 0.5) / zoom + 0.5;
    int recursed_frame_size = ipow(frame_size, rec_level + 1);
    vec2 unnorm_uv = zoomed_uv * float(recursed_frame_size);
    vec2 coords = mod(unnorm_uv, float(frame_size));
    return ivec2(coords);
}

vec4 get_texel(ivec2 coords) {
    return texelFetch(frame, coords, 0);
}

float log_any(float base, float x) {
    return log2(x) / log2(base);
}

void main() {
    float depth = log_any(float(frame_size), zoom);
    int rec_level = int(depth) + 1;

    frag_color = get_texel(get_coords(rec_level));
}
