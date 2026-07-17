use macroquad::prelude::*;

static DOWNSCALE: i32 = 6;

const _: () = {
    assert!(480 % DOWNSCALE == 0, "DOWNSCALE must divide 480 evenly");
    assert!(360 % DOWNSCALE == 0, "DOWNSCALE must divide 360 evenly");
    assert!(
        (480 / DOWNSCALE) * (360 / DOWNSCALE) % 8 == 0,
        "scaled frame_size must be divisible by 8 (else frames aren't byte-aligned)"
    );
};

static VIDEO: &[u8] = include_bytes!("../../video_compress/bad_apple_compressed.bin");
static WIDTH: i32 = 480 / DOWNSCALE;
static HEIGHT: i32 = 360 / DOWNSCALE;
static FRAME_SIZE: usize = (WIDTH * HEIGHT) as usize;
static WIN_SCALE: i32 = DOWNSCALE * 2;
static WIN_WIDTH: i32 = WIDTH * WIN_SCALE;
static WIN_HEIGHT: i32 = HEIGHT * WIN_SCALE;

fn window_conf() -> Conf {
    Conf {
        window_title: "sketch".to_owned(),
        window_width: WIN_WIDTH,
        window_height: WIN_HEIGHT,
        ..Default::default()
    }
}

fn get_bit(bytes: &[u8], bit_index: usize) -> bool {
    let byte_index = bit_index / 8;
    let bit_offset = bit_index % 8;
    (bytes[byte_index] >> bit_offset) & 1 == 1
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
                UniformDesc::new("grid_dim", UniformType::Float2),
                UniformDesc::new("cell_size", UniformType::Float2),
                UniformDesc::new("zoom", UniformType::Float1),
            ],
            ..Default::default()
        },
    )
    .unwrap();

    let mut zoom: f32 = 1.0;
    let mut image = Image::gen_image_color(WIDTH as u16, HEIGHT as u16, BLACK);
    let texture = Texture2D::from_image(&image);

    texture.set_filter(FilterMode::Nearest);
    material.set_texture("frame", texture.clone());
    material.set_uniform("grid_dim", vec2(WIDTH as f32, HEIGHT as f32));
    material.set_uniform(
        "cell_size",
        vec2((WIN_WIDTH / WIDTH) as f32, (WIN_HEIGHT / HEIGHT) as f32),
    );
    material.set_uniform("zoom", zoom);

    let frames: Vec<&[u8]> = VIDEO.chunks(FRAME_SIZE / 8).collect();
    let mut current_frame: usize = 0;

    let target_fps = 30.0;
    let target_dt = 1.0 / target_fps;
    let mut last = get_time();

    loop {
        clear_background(BLACK);

        let (_, wheel_y) = mouse_wheel();
        if wheel_y != 0.0 {
            zoom *= 1.0 + wheel_y.signum() * -0.1;
            zoom = zoom.clamp(0.0001, 1.0);
            material.set_uniform("zoom", zoom);
        }

        gl_use_material(&material);
        draw_rectangle(0.0, 0.0, screen_width(), screen_height(), WHITE);
        gl_use_default_material();

        let now = get_time();
        if now - last < target_dt {
            next_frame().await;
            continue;
        }
        last += target_dt;

        let frame = frames[current_frame];

        for row in 0..HEIGHT {
            for col in 0..WIDTH {
                let index = (col + WIDTH * row) as usize;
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
