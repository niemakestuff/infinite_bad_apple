use std::fs;
use std::io::Read;
use std::process::{Command, Stdio};

fn main() {
    const SIZE: usize = 65;
    const COLOR_THRESHOLD: u8 = 127;

    let source = "bad_apple.mp4";
    let mut decoder = Command::new("ffmpeg")
        .args([
            "-loglevel",
            "error",
            "-i",
            source,
            "-vf",
            &format!("scale={SIZE}:{SIZE}"),
            "-f",
            "rawvideo",
            "-pix_fmt",
            "gray8",
            "-",
        ])
        .stdout(Stdio::piped())
        .spawn()
        .expect("failed to start ffmpeg");
    let mut stdout = decoder.stdout.take().unwrap();
    let mut frame_buffer = vec![0u8; SIZE * SIZE];
    let mut compressed_video = Vec::<u8>::new();

    loop {
        match stdout.read_exact(&mut frame_buffer) {
            Ok(()) => {
                let packed: Vec<u8> = frame_buffer
                    .chunks(8)
                    .map(|chunk| {
                        let mut byte = 0u8;

                        for (index, value) in chunk.iter().enumerate() {
                            if *value > COLOR_THRESHOLD {
                                byte |= 1 << index;
                            }
                        }

                        byte
                    })
                    .collect();

                compressed_video.extend(packed);
            }
            Err(_) => {
                decoder.wait().unwrap();
                break;
            }
        }
    }

    fs::write("bad_apple_compressed.bin", &compressed_video).expect("failed to write file");
}
