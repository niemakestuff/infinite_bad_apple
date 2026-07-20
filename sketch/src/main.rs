use macroquad::miniquad::conf::{Platform, WebGLVersion};
use macroquad::prelude::*;
use macroquad::ui::root_ui;

mod audio;
mod ui;

const VIDEO: &[u8] = include_bytes!("../../video_compress/bad_apple_compressed.bin"); // 1:1 aspect ratio
const SIZE: usize = 65;
const TRUE_VID_DIM: (usize, usize) = (480, 360); // The actual dimensions of the video
const WIN_SCALE: usize = 2;
const WIN_WIDTH: usize = TRUE_VID_DIM.0 * WIN_SCALE;
const WIN_HEIGHT: usize = TRUE_VID_DIM.1 * WIN_SCALE;

pub struct SketchState {
    pub is_ui_win_active: bool,
    pub is_show_zoom: bool,
    pub is_auto_zoom: bool,
    pub is_playing: bool,
    pub is_looping: bool,
    pub current_frame: usize,
    pub zoom: f32,
}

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

fn add_zoom(amount: f32, zoom: &mut f32) {
    let magnitude = *zoom * 0.05;
    *zoom += amount * magnitude;

    const MAX_DEPTH: u32 = 2;
    const INT_MAX_ZOOM: u32 = (SIZE as u32).pow(MAX_DEPTH);
    const MAX_ZOOM: f32 = INT_MAX_ZOOM as f32;

    if *zoom >= MAX_ZOOM {
        *zoom /= MAX_ZOOM;
    } else if *zoom < 1.0 {
        *zoom *= MAX_ZOOM;
    }
}

#[macroquad::main(window_conf)]
async fn main() {
    ui::display_loading().await;

    let mut state = SketchState {
        is_ui_win_active: true,
        is_show_zoom: false,
        is_auto_zoom: false,
        is_playing: false,
        is_looping: true,
        current_frame: 0,
        zoom: 1.0,
    };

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

    let mut image = Image::gen_image_color(SIZE as u16, SIZE as u16, BLACK);
    let texture = Texture2D::from_image(&image);

    texture.set_filter(FilterMode::Nearest);
    material.set_texture("frame", texture.clone());
    material.set_uniform("frame_size", SIZE as u32);
    material.set_uniform("zoom", state.zoom);

    let chunk_size = (SIZE * SIZE).div_ceil(8);
    let frames: Vec<&[u8]> = VIDEO.chunks(chunk_size).collect();
    let frames_len = frames.len();

    let target_fps = 30.0;
    let target_dt = 1.0 / target_fps;
    let mut last = get_time();

    let mut audio_player = audio::AudioPlayer::new_slow(frames_len);

    loop {
        clear_background(BLACK);

        let (_, wheel_y) = mouse_wheel();
        if wheel_y != 0.0 {
            add_zoom(wheel_y.signum(), &mut state.zoom);
        }

        material.set_uniform("zoom", state.zoom);

        gl_use_material(&material);
        draw_rectangle(0.0, 0.0, screen_width(), screen_height(), WHITE);
        gl_use_default_material();

        ui::draw_ui(frames_len, &mut state);
        take_inputs(&mut state);

        // ========== FPS GATE ==========
        {
            let now = get_time();

            if now - last < target_dt {
                next_frame().await;
                continue;
            }

            last += target_dt;

            // Loop was stalled, drop the backlog
            if now - last > target_dt {
                last = now;
            }
        };

        let frame = frames[state.current_frame];

        for row in 0..SIZE {
            for col in 0..SIZE {
                let index = (col + SIZE * row) as usize;
                let bit = get_bit(frame, index);

                image.set_pixel(col as u32, row as u32, if bit { WHITE } else { BLACK });
            }
        }

        texture.update(&image);
        audio_player.sync_to_video(&state);

        if state.is_playing && state.is_auto_zoom {
            add_zoom(0.5, &mut state.zoom);
        }

        if state.is_playing {
            state.current_frame += 1;
        }

        if state.current_frame >= frames_len {
            state.current_frame = 0;

            if !state.is_looping {
                state.is_ui_win_active = true;
                state.is_playing = false;
            }
        }

        next_frame().await;
    }
}

fn take_inputs(state: &mut SketchState) {
    let is_mouse_on_ui = root_ui().is_mouse_over(vec2(mouse_position().0, mouse_position().1));
    let is_mouse_pressed =
        is_mouse_button_pressed(MouseButton::Left) || is_mouse_button_pressed(MouseButton::Right);

    if is_mouse_pressed && !is_mouse_on_ui {
        if !state.is_ui_win_active {
            state.is_ui_win_active = true;
        }
    }
}
