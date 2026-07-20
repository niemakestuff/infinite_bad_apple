# Infinite Bad Apple
> **Source video:** https://youtu.be/FtutLA63Cp8

**Please star!!** 🙏

![bad_apple.gif](bad_apple.gif)

## How it works
The Bad Apple video gets compressed down to 65x65 pixels and bit-packed (1 bit per pixel, black or white).
At runtime, a GLSL shader renders it as a fractal.
Every black pixel contains a mini inverted copy of Bad Apple, recursively.
Zoom in and you just keep seeing more copies of it.
Linear interpolation is used to keep the transition smooth as you zoom in.
The whole thing runs in the browser via Rust compiled to WASM.

## Dependencies
- **[FFmpeg](https://www.ffmpeg.org/):** The goat of video processing
- **[Macroquad](https://macroquad.rs/):** Simple rendering library
- **[Kira](https://crates.io/crates/kira):** Audio player

## How to develop

**⚠️ Don't update any dependencies.**
The build process is extremely fragile. Just don't update anything, okay?

### Directories
- `video_compress`: The application for converting the Bad Apple video into workable binary format.
- `sketch`: The main application compiled to WASM.
- `scripts`: Contains all the WASM + JS glue.

### How to build for WASM
**Setup:**
```bash
rustup target add wasm32-unknown-unknown

# Install this specific version of wasm-bindgen-cli
# It must exactly match the wasm-bindgen crate in `sketch/Cargo.lock`
cargo install wasm-bindgen-cli --version 0.2.126
```

**Build:**
```bash
# Run build targeting WASM in the `sketch` directory
cd sketch && cargo build --target wasm32-unknown-unknown --release && cd ..

# Generate the JS glue
wasm-bindgen sketch/target/wasm32-unknown-unknown/release/sketch.wasm --out-dir scripts --target no-modules --no-typescript

# Do some monkey patching magic to make it work
# Exposes two internal wasm-bindgen functions the loader needs
sed -i 's/{ initSync }, exports/{ initSync, __wbg_get_imports, __wbg_finalize_init }, exports/' scripts/sketch.js
```

**Run:**
Just serve the project root with any HTTP server.

<br><br><br><br><br><br><br><br><br><br><br><br><br>
<br><br><br><br><br><br><br><br><br><br><br><br><br>

## Story
I really wanted a way to practice Rust.
I thought it would be fun to code Bad Apple in Rust cuz why not.

This was supposed to be a Rust learning project,
but it ended up becoming a shaders + math + graphics programming learning project.
(my brain is not built for math).
I spent so much time just writing the shader and understanding the math.
And that one integer precision bug that traumatized me.
I legit believe I would not have made this without the help of LLM.
I used LLM a lot to help me understand a lot of concepts and find and fix bugs.

Regardless, it was a fun project and a valuable learning experience for me.
I am interested in game development and creative coding is a nice introduction to it I guess.
