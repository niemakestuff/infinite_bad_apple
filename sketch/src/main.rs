use macroquad::miniquad::conf::{Platform, WebGLVersion};
use macroquad::prelude::*;

static VIDEO: &[u8] = include_bytes!("../../video_compress/bad_apple_compressed.bin"); // 1:1 aspect ratio
static SIZE: usize = 65;
static TRUE_VID_DIM: (usize, usize) = (480, 360); // The actual dimensions of the video
static WIN_SCALE: usize = 2;
static WIN_WIDTH: usize = TRUE_VID_DIM.0 * WIN_SCALE;
static WIN_HEIGHT: usize = TRUE_VID_DIM.1 * WIN_SCALE;

fn window_conf() -> Conf {
    Conf {
        window_title: "sketch".to_owned(),
        window_width: WIN_WIDTH as i32,
        window_height: WIN_HEIGHT as i32,
        platform: Platform {
            webgl_version: WebGLVersion::WebGL2,
            ..Default::default()
        },
        ..Default::default()
    }
}

fn get_bit(bytes: &[u8], bit_index: usize) -> bool {
    let byte_index = bit_index / 8;
    let bit_offset = bit_index % 8;
    (bytes[byte_index] >> bit_offset) & 1 == 1
}

fn draw_text_with_bg(
    text: &str,
    x: f32,
    y: f32,
    font_size: f32,
    text_color: Color,
    bg_color: Color,
) {
    let dims = measure_text(text, None, font_size as u16, 1.0);
    let pad = 8.0;

    draw_rectangle(
        x - pad,
        y - dims.offset_y - pad,
        dims.width + pad * 2.0,
        dims.height + pad * 2.0,
        bg_color,
    );

    draw_text(text, x, y, font_size, text_color);
}

#[macroquad::main(window_conf)]
async fn main() {
    let material = load_material(
        ShaderSource::Glsl {
            vertex: include_str!("shaders/fractal.vert"),
            fragment: include_str!("shaders/fractal.frag"),
        },
        MaterialParams {
            textures: vec!["frame".to_string()],
            uniforms: vec![
                UniformDesc::new("frame_size", UniformType::Int1),
                UniformDesc::new("zoom", UniformType::Float1),
            ],
            ..Default::default()
        },
    )
    .unwrap();

    let mut zoom: f32 = 1.0;
    let mut image = Image::gen_image_color(SIZE as u16, SIZE as u16, BLACK);
    let texture = Texture2D::from_image(&image);

    texture.set_filter(FilterMode::Nearest);
    material.set_texture("frame", texture.clone());
    material.set_uniform("frame_size", SIZE as u32);
    material.set_uniform("zoom", zoom);

    let chunk_size = (SIZE * SIZE).div_ceil(8);
    let frames: Vec<&[u8]> = VIDEO.chunks(chunk_size).collect();
    let mut current_frame: usize = 0;

    let target_fps = 30.0;
    let target_dt = 1.0 / target_fps;
    let mut last = get_time();

    loop {
        clear_background(BLACK);

        let (_, wheel_y) = mouse_wheel();
        if wheel_y != 0.0 {
            let magnitude = zoom * 0.05;

            zoom += wheel_y.signum() * magnitude;

            const MAX_DEPTH: u32 = 2;
            const INT_MAX_ZOOM: u32 = (SIZE as u32).pow(MAX_DEPTH);
            const MAX_ZOOM: f32 = INT_MAX_ZOOM as f32;

            if zoom >= MAX_ZOOM {
                zoom /= MAX_ZOOM;
            } else if zoom < 1.0 {
                zoom *= MAX_ZOOM;
            }

            material.set_uniform("zoom", zoom);
        }

        gl_use_material(&material);
        draw_rectangle(0.0, 0.0, screen_width(), screen_height(), WHITE);
        gl_use_default_material();

        draw_text_with_bg(&format!("Zoom: {zoom}"), 10.0, 25.0, 30.0, WHITE, BLACK);

        let now = get_time();
        if now - last < target_dt {
            next_frame().await;
            continue;
        }
        last += target_dt;

        let frame = frames[current_frame];

        for row in 0..SIZE {
            for col in 0..SIZE {
                let index = (col + SIZE * row) as usize;
                let bit = get_bit(frame, index);

                image.set_pixel(col as u32, row as u32, if bit { WHITE } else { BLACK });
            }
        }

        texture.update(&image);

        next_frame().await;
        current_frame += 1;

        if current_frame >= frames.len() {
            break;
        }
    }
}
