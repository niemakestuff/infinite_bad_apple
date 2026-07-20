// Bridge miniquad's loader (env imports) with wasm-bindgen's glue (cpal/Web Audio).
// Inject wasm-bindgen's imports before instantiation, then hand it the live
// instance afterwards so its bindings can touch the wasm memory/exports.
miniquad_add_plugin({
    register_plugin: (importObject) => {
        importObject["./sketch_bg.js"] =
            wasm_bindgen.__wbg_get_imports()["./sketch_bg.js"];
    },
    on_init: () => {
        // finalize runs wasm-bindgen's __wbindgen_start, which both initializes the
        // externref table (needed by cpal) and calls main(). Flag it so gl.js does
        // not call main() a second time.
        wasm_bindgen.__wbg_finalize_init({ exports: wasm_exports });
        window.__miniquad_main_called = true;
    },
});

load("scripts/sketch_bg.wasm");
