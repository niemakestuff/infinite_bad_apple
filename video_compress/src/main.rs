use std::fs;
use std::io::Read;
use std::process::{Command, Stdio};

static DOWNSCALE: i32 = 6;

const _: () = {
    assert!(480 % DOWNSCALE == 0, "DOWNSCALE must divide 480 evenly");
    assert!(360 % DOWNSCALE == 0, "DOWNSCALE must divide 360 evenly");
    assert!(
        (480 / DOWNSCALE) * (360 / DOWNSCALE) % 8 == 0,
        "scaled frame_size must be divisible by 8 (else frames aren't byte-aligned)"
    );
};

static WIDTH: usize = 480;
static HEIGHT: usize = 360;
static COLOR_THRESHOLD: u8 = 127;

fn main() {
    let source = "bad_apple.mp4";
    let frame_size = (WIDTH / DOWNSCALE as usize) * (HEIGHT / DOWNSCALE as usize);
    let mut decoder = Command::new("ffmpeg")
        .args([
            "-loglevel",
            "error",
            "-i",
            source,
            "-vf",
            &format!("scale=iw/{DOWNSCALE}:ih/{DOWNSCALE}"),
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
    let mut frame_buffer = vec![0u8; frame_size];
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
