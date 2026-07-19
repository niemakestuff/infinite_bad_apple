use macroquad::prelude::*;
use macroquad::ui::{hash, root_ui, widgets};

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

pub fn draw_ui(video_frames_len: usize, state: &mut crate::SketchState) {
    const WIN_WIDTH: f32 = crate::WIN_WIDTH as f32;
    const WIN_HEIGHT: f32 = crate::WIN_HEIGHT as f32;
    const SIZE: Vec2 = vec2(WIN_WIDTH * 0.3, WIN_HEIGHT * 0.16);
    const POS: Vec2 = vec2((WIN_WIDTH - SIZE.x) * 0.5, (WIN_HEIGHT - SIZE.y) * 0.5);

    let mut should_close_ui_win = false;

    if state.is_ui_win_active {
        should_close_ui_win = !widgets::Window::new(hash!(), POS, SIZE)
            .label("Bad Apple but it's infinite")
            .titlebar(true)
            .movable(true)
            .close_button(true)
            .ui(&mut root_ui(), |ui| {
                let mut current_frame = state.current_frame as f32;
                ui.slider(
                    hash!(),
                    "",
                    0.0..(video_frames_len as f32) - 1.0,
                    &mut current_frame,
                );
                state.current_frame = current_frame as usize;

                match state.is_playing {
                    true => {
                        if ui.button(vec2(10.0, 35.0), "Pause") {
                            state.is_playing = false;
                        }
                    }
                    false => {
                        if ui.button(vec2(10.0, 35.0), "Play") {
                            state.is_ui_win_active = false;
                            state.is_playing = true;
                        }
                    }
                }

                ui.checkbox(hash!(), "Loop", &mut state.is_looping);
                ui.checkbox(hash!(), "Show Zoom", &mut state.is_show_zoom);
                ui.checkbox(hash!(), "Auto Zoom", &mut state.is_auto_zoom);
            });
    }

    if state.is_show_zoom {
        draw_text_with_bg(
            &format!("Zoom: {}", state.zoom),
            10.0,
            25.0,
            30.0,
            WHITE,
            BLACK,
        );
    }

    if should_close_ui_win {
        state.is_ui_win_active = false;
    }
}

pub async fn display_loading() {
    draw_text_with_bg(
        "Loading...",
        30.0,
        crate::WIN_HEIGHT as f32 - 30.0,
        40.0,
        WHITE,
        BLACK,
    );
    next_frame().await;
}
