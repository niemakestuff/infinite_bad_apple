let wasm_bindgen = (function(exports) {
    let script_src;
    if (typeof document !== 'undefined' && document.currentScript !== null) {
        script_src = new URL(document.currentScript.src, location.href).toString();
    }

    /**
     * Format that each sample has. Usually, this corresponds to the sampling
     * depth of the audio source. For example, 16 bit quantized samples can be
     * encoded in `i16` or `u16`. Note that the quantized sampling depth is not
     * directly visible for formats where [`is_float`] is true.
     *
     * Also note that the backend must support the encoding of the quantized
     * samples in the given format, as there is no generic transformation from one
     * format into the other done inside the frontend-library code. You can query
     * the supported formats by using [`supported_input_configs`].
     *
     * A good rule of thumb is to use [`SampleFormat::I16`] as this covers typical
     * music (WAV, MP3) as well as typical audio input devices on most platforms,
     *
     * [`is_float`]: SampleFormat::is_float
     * [`supported_input_configs`]: crate::traits::DeviceTrait::supported_input_configs
     * @enum {0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14}
     */
    const SampleFormat = Object.freeze({
        /**
         * `i8` with a valid range of `i8::MIN..=i8::MAX` with `0` being the origin.
         */
        I8: 0, "0": "I8",
        /**
         * `i16` with a valid range of `i16::MIN..=i16::MAX` with `0` being the origin.
         */
        I16: 1, "1": "I16",
        /**
         * `I24` with a valid range of `-(1 << 23)..=((1 << 23) - 1)` with `0` being the origin.
         *
         * This format uses 4 bytes of storage but only 24 bits are significant.
         */
        I24: 2, "2": "I24",
        /**
         * `i32` with a valid range of `i32::MIN..=i32::MAX` with `0` being the origin.
         */
        I32: 3, "3": "I32",
        /**
         * `i64` with a valid range of `i64::MIN..=i64::MAX` with `0` being the origin.
         */
        I64: 4, "4": "I64",
        /**
         * `u8` with a valid range of `u8::MIN..=u8::MAX` with `1 << 7 == 128` being the origin.
         */
        U8: 5, "5": "U8",
        /**
         * `u16` with a valid range of `u16::MIN..=u16::MAX` with `1 << 15 == 32768` being the origin.
         */
        U16: 6, "6": "U16",
        /**
         * `U24` with a valid range of `0..=((1 << 24) - 1)` with `1 << 23 == 8388608` being the origin.
         *
         * This format uses 4 bytes of storage but only 24 bits are significant.
         */
        U24: 7, "7": "U24",
        /**
         * `u32` with a valid range of `u32::MIN..=u32::MAX` with `1 << 31` being the origin.
         */
        U32: 8, "8": "U32",
        /**
         * `U48` with a valid range of '0..(1 << 48)' with `1 << 47` being the origin
         * `u64` with a valid range of `u64::MIN..=u64::MAX` with `1 << 63` being the origin.
         */
        U64: 9, "9": "U64",
        /**
         * `f32` with a valid range of `-1.0..=1.0` with `0.0` being the origin.
         */
        F32: 10, "10": "F32",
        /**
         * `f64` with a valid range of `-1.0..=1.0` with `0.0` being the origin.
         */
        F64: 11, "11": "F64",
        /**
         * DSD 1-bit stream in u8 container (8 bits = 8 DSD samples) with 0x69 being the silence byte pattern.
         */
        DsdU8: 12, "12": "DsdU8",
        /**
         * DSD 1-bit stream in u16 container (16 bits = 16 DSD samples) with 0x69 being the silence byte pattern.
         */
        DsdU16: 13, "13": "DsdU16",
        /**
         * DSD 1-bit stream in u32 container (32 bits = 32 DSD samples) with 0x69 being the silence byte pattern.
         */
        DsdU32: 14, "14": "DsdU32",
    });
    exports.SampleFormat = SampleFormat;

    /**
     * The set of parameters used to describe how to open a stream.
     *
     * The sample format is omitted in favour of using a sample type.
     *
     * See also [`BufferSize`] for details on buffer size behavior and latency considerations.
     */
    class StreamConfig {
        __destroy_into_raw() {
            const ptr = this.__wbg_ptr;
            this.__wbg_ptr = 0;
            StreamConfigFinalization.unregister(this);
            return ptr;
        }
        free() {
            const ptr = this.__destroy_into_raw();
            wasm.__wbg_streamconfig_free(ptr, 0);
        }
        /**
         * @returns {number | undefined}
         */
        get buffer_size() {
            const ret = wasm.__wbg_get_streamconfig_buffer_size(this.__wbg_ptr);
            return ret === Number.MAX_SAFE_INTEGER ? undefined : ret;
        }
        /**
         * @returns {number}
         */
        get channels() {
            const ret = wasm.__wbg_get_streamconfig_channels(this.__wbg_ptr);
            return ret;
        }
        /**
         * @returns {number}
         */
        get sample_rate() {
            const ret = wasm.__wbg_get_streamconfig_sample_rate(this.__wbg_ptr);
            return ret >>> 0;
        }
        /**
         * @param {number | null} [arg0]
         */
        set buffer_size(arg0) {
            wasm.__wbg_set_streamconfig_buffer_size(this.__wbg_ptr, isLikeNone(arg0) ? Number.MAX_SAFE_INTEGER : (arg0) >>> 0);
        }
        /**
         * @param {number} arg0
         */
        set channels(arg0) {
            wasm.__wbg_set_streamconfig_channels(this.__wbg_ptr, arg0);
        }
        /**
         * @param {number} arg0
         */
        set sample_rate(arg0) {
            wasm.__wbg_set_streamconfig_sample_rate(this.__wbg_ptr, arg0);
        }
    }
    if (Symbol.dispose) StreamConfig.prototype[Symbol.dispose] = StreamConfig.prototype.free;
    exports.StreamConfig = StreamConfig;
    const import1 = require("env");
    const import2 = require("env");
    const import3 = require("env");
    const import4 = require("env");
    const import5 = require("env");
    const import6 = require("env");
    const import7 = require("env");
    const import8 = require("env");
    const import9 = require("env");
    const import10 = require("env");
    const import11 = require("env");
    const import12 = require("env");
    const import13 = require("env");
    const import14 = require("env");
    const import15 = require("env");
    const import16 = require("env");
    const import17 = require("env");
    const import18 = require("env");
    const import19 = require("env");
    const import20 = require("env");
    const import21 = require("env");
    const import22 = require("env");
    const import23 = require("env");
    const import24 = require("env");
    const import25 = require("env");
    const import26 = require("env");
    const import27 = require("env");
    const import28 = require("env");
    const import29 = require("env");
    const import30 = require("env");
    const import31 = require("env");
    const import32 = require("env");
    const import33 = require("env");
    const import34 = require("env");
    const import35 = require("env");
    const import36 = require("env");
    const import37 = require("env");
    const import38 = require("env");
    const import39 = require("env");
    const import40 = require("env");
    const import41 = require("env");
    const import42 = require("env");
    const import43 = require("env");
    const import44 = require("env");
    const import45 = require("env");
    const import46 = require("env");
    const import47 = require("env");
    const import48 = require("env");
    const import49 = require("env");
    const import50 = require("env");
    const import51 = require("env");
    const import52 = require("env");
    const import53 = require("env");
    const import54 = require("env");
    const import55 = require("env");
    const import56 = require("env");
    const import57 = require("env");
    const import58 = require("env");
    const import59 = require("env");
    const import60 = require("env");
    const import61 = require("env");
    const import62 = require("env");
    const import63 = require("env");
    const import64 = require("env");
    const import65 = require("env");
    const import66 = require("env");
    const import67 = require("env");
    const import68 = require("env");
    const import69 = require("env");
    const import70 = require("env");
    const import71 = require("env");
    const import72 = require("env");
    const import73 = require("env");
    const import74 = require("env");
    const import75 = require("env");
    const import76 = require("env");
    const import77 = require("env");
    const import78 = require("env");
    const import79 = require("env");
    const import80 = require("env");
    const import81 = require("env");
    const import82 = require("env");
    const import83 = require("env");
    const import84 = require("env");
    const import85 = require("env");
    const import86 = require("env");
    const import87 = require("env");
    const import88 = require("env");
    const import89 = require("env");
    const import90 = require("env");
    const import91 = require("env");
    const import92 = require("env");
    const import93 = require("env");
    const import94 = require("env");
    const import95 = require("env");
    const import96 = require("env");
    const import97 = require("env");
    const import98 = require("env");
    const import99 = require("env");
    const import100 = require("env");
    const import101 = require("env");
    const import102 = require("env");
    const import103 = require("env");
    const import104 = require("env");
    const import105 = require("env");
    const import106 = require("env");
    const import107 = require("env");

    function __wbg_get_imports() {
        const import0 = {
            __proto__: null,
            __wbg___wbindgen_debug_string_c25d447a39f5578f: function(arg0, arg1) {
                const ret = debugString(arg1);
                const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
                const len1 = WASM_VECTOR_LEN;
                getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
                getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
            },
            __wbg___wbindgen_is_falsy_a6dfe792ff282f10: function(arg0) {
                const ret = !arg0;
                return ret;
            },
            __wbg___wbindgen_is_undefined_c05833b95a3cf397: function(arg0) {
                const ret = arg0 === undefined;
                return ret;
            },
            __wbg___wbindgen_number_get_394265ed1e1b84ee: function(arg0, arg1) {
                const obj = arg1;
                const ret = typeof(obj) === 'number' ? obj : undefined;
                getDataViewMemory0().setFloat64(arg0 + 8 * 1, isLikeNone(ret) ? 0 : ret, true);
                getDataViewMemory0().setInt32(arg0 + 4 * 0, !isLikeNone(ret), true);
            },
            __wbg___wbindgen_throw_344f42d3211c4765: function(arg0, arg1) {
                throw new Error(getStringFromWasm0(arg0, arg1));
            },
            __wbg__wbg_cb_unref_fffb441def202758: function(arg0) {
                arg0._wbg_cb_unref();
            },
            __wbg_addEventListener_d85450ee1320c989: function() { return handleError(function (arg0, arg1, arg2, arg3) {
                arg0.addEventListener(getStringFromWasm0(arg1, arg2), arg3);
            }, arguments); },
            __wbg_close_886ba3a68ebe947b: function() { return handleError(function (arg0) {
                const ret = arg0.close();
                return ret;
            }, arguments); },
            __wbg_connect_d4827f2479dd71e1: function() { return handleError(function (arg0, arg1) {
                const ret = arg0.connect(arg1);
                return ret;
            }, arguments); },
            __wbg_copyToChannel_aa9f5237dd25a018: function() { return handleError(function (arg0, arg1, arg2, arg3) {
                arg0.copyToChannel(getArrayF32FromWasm0(arg1, arg2), arg3);
            }, arguments); },
            __wbg_createBufferSource_b29772e399f58437: function() { return handleError(function (arg0) {
                const ret = arg0.createBufferSource();
                return ret;
            }, arguments); },
            __wbg_createBuffer_531b11bced993e64: function() { return handleError(function (arg0, arg1, arg2, arg3) {
                const ret = arg0.createBuffer(arg1 >>> 0, arg2 >>> 0, arg3);
                return ret;
            }, arguments); },
            __wbg_currentTime_3b15b3e8a4843dce: function(arg0) {
                const ret = arg0.currentTime;
                return ret;
            },
            __wbg_destination_961d9432c10b46a1: function(arg0) {
                const ret = arg0.destination;
                return ret;
            },
            __wbg_get_78f252d074a84d0b: function() { return handleError(function (arg0, arg1) {
                const ret = Reflect.get(arg0, arg1);
                return ret;
            }, arguments); },
            __wbg_instanceof_Window_05ba1ee4f6781663: function(arg0) {
                let result;
                try {
                    result = arg0 instanceof Window;
                } catch (_) {
                    result = false;
                }
                const ret = result;
                return ret;
            },
            __wbg_maxChannelCount_aa4d23d8cf2cb49d: function(arg0) {
                const ret = arg0.maxChannelCount;
                return ret;
            },
            __wbg_new_da52cf8fe3429cb2: function() {
                const ret = new Object();
                return ret;
            },
            __wbg_new_with_context_options_396aa350eb70fd88: function() { return handleError(function (arg0) {
                const ret = new lAudioContext(arg0);
                return ret;
            }, arguments); },
            __wbg_resume_e06014a2f25921a6: function() { return handleError(function (arg0) {
                const ret = arg0.resume();
                return ret;
            }, arguments); },
            __wbg_setTimeout_cfa2cf195c3738db: function() { return handleError(function (arg0, arg1, arg2) {
                const ret = arg0.setTimeout(arg1, arg2);
                return ret;
            }, arguments); },
            __wbg_set_buffer_abc0373627cc3560: function(arg0, arg1) {
                arg0.buffer = arg1;
            },
            __wbg_set_channelCount_69fb75b560e38dfe: function(arg0, arg1) {
                arg0.channelCount = arg1 >>> 0;
            },
            __wbg_set_sample_rate_020944197d0f0a52: function(arg0, arg1) {
                arg0.sampleRate = arg1;
            },
            __wbg_start_e8f81a3e03a87c7b: function() { return handleError(function (arg0, arg1) {
                arg0.start(arg1);
            }, arguments); },
            __wbg_static_accessor_GLOBAL_4ef717fb391d88b7: function() {
                const ret = typeof global === 'undefined' ? null : global;
                return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
            },
            __wbg_static_accessor_GLOBAL_THIS_8d1badc68b5a74f4: function() {
                const ret = typeof globalThis === 'undefined' ? null : globalThis;
                return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
            },
            __wbg_static_accessor_SELF_146583524fe1469b: function() {
                const ret = typeof self === 'undefined' ? null : self;
                return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
            },
            __wbg_static_accessor_WINDOW_f2829a2234d7819e: function() {
                const ret = typeof window === 'undefined' ? null : window;
                return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
            },
            __wbindgen_cast_0000000000000001: function(arg0, arg1) {
                // Cast intrinsic for `Closure(Closure { owned: true, function: Function { arguments: [], shim_idx: 113, ret: Unit, inner_ret: Some(Unit) }, mutable: true }) -> Externref`.
                const ret = makeMutClosure(arg0, arg1, wasm_bindgen__convert__closures_____invoke__h225b229725f5259c);
                return ret;
            },
            __wbindgen_cast_0000000000000002: function(arg0, arg1) {
                // Cast intrinsic for `Ref(String) -> Externref`.
                const ret = getStringFromWasm0(arg0, arg1);
                return ret;
            },
            __wbindgen_init_externref_table: function() {
                const table = wasm.__wbindgen_externrefs;
                const offset = table.grow(4);
                table.set(0, undefined);
                table.set(offset + 0, undefined);
                table.set(offset + 1, null);
                table.set(offset + 2, true);
                table.set(offset + 3, false);
            },
        };
        return {
            __proto__: null,
            "./sketch_bg.js": import0,
            "env": import1,
            "env": import2,
            "env": import3,
            "env": import4,
            "env": import5,
            "env": import6,
            "env": import7,
            "env": import8,
            "env": import9,
            "env": import10,
            "env": import11,
            "env": import12,
            "env": import13,
            "env": import14,
            "env": import15,
            "env": import16,
            "env": import17,
            "env": import18,
            "env": import19,
            "env": import20,
            "env": import21,
            "env": import22,
            "env": import23,
            "env": import24,
            "env": import25,
            "env": import26,
            "env": import27,
            "env": import28,
            "env": import29,
            "env": import30,
            "env": import31,
            "env": import32,
            "env": import33,
            "env": import34,
            "env": import35,
            "env": import36,
            "env": import37,
            "env": import38,
            "env": import39,
            "env": import40,
            "env": import41,
            "env": import42,
            "env": import43,
            "env": import44,
            "env": import45,
            "env": import46,
            "env": import47,
            "env": import48,
            "env": import49,
            "env": import50,
            "env": import51,
            "env": import52,
            "env": import53,
            "env": import54,
            "env": import55,
            "env": import56,
            "env": import57,
            "env": import58,
            "env": import59,
            "env": import60,
            "env": import61,
            "env": import62,
            "env": import63,
            "env": import64,
            "env": import65,
            "env": import66,
            "env": import67,
            "env": import68,
            "env": import69,
            "env": import70,
            "env": import71,
            "env": import72,
            "env": import73,
            "env": import74,
            "env": import75,
            "env": import76,
            "env": import77,
            "env": import78,
            "env": import79,
            "env": import80,
            "env": import81,
            "env": import82,
            "env": import83,
            "env": import84,
            "env": import85,
            "env": import86,
            "env": import87,
            "env": import88,
            "env": import89,
            "env": import90,
            "env": import91,
            "env": import92,
            "env": import93,
            "env": import94,
            "env": import95,
            "env": import96,
            "env": import97,
            "env": import98,
            "env": import99,
            "env": import100,
            "env": import101,
            "env": import102,
            "env": import103,
            "env": import104,
            "env": import105,
            "env": import106,
            "env": import107,
        };
    }

    const lAudioContext = (typeof AudioContext !== 'undefined' ? AudioContext : (typeof webkitAudioContext !== 'undefined' ? webkitAudioContext : undefined));
    function wasm_bindgen__convert__closures_____invoke__h225b229725f5259c(arg0, arg1) {
        wasm.wasm_bindgen__convert__closures_____invoke__h225b229725f5259c(arg0, arg1);
    }

    const StreamConfigFinalization = (typeof FinalizationRegistry === 'undefined')
        ? { register: () => {}, unregister: () => {} }
        : new FinalizationRegistry(ptr => wasm.__wbg_streamconfig_free(ptr, 1));

    function addToExternrefTable0(obj) {
        const idx = wasm.__externref_table_alloc();
        wasm.__wbindgen_externrefs.set(idx, obj);
        return idx;
    }

    const CLOSURE_DTORS = (typeof FinalizationRegistry === 'undefined')
        ? { register: () => {}, unregister: () => {} }
        : new FinalizationRegistry(state => wasm.__wbindgen_destroy_closure(state.a, state.b));

    function debugString(val) {
        // primitive types
        const type = typeof val;
        if (type == 'number' || type == 'boolean' || val == null) {
            return  `${val}`;
        }
        if (type == 'string') {
            return `"${val}"`;
        }
        if (type == 'symbol') {
            const description = val.description;
            if (description == null) {
                return 'Symbol';
            } else {
                return `Symbol(${description})`;
            }
        }
        if (type == 'function') {
            const name = val.name;
            if (typeof name == 'string' && name.length > 0) {
                return `Function(${name})`;
            } else {
                return 'Function';
            }
        }
        // objects
        if (Array.isArray(val)) {
            const length = val.length;
            let debug = '[';
            if (length > 0) {
                debug += debugString(val[0]);
            }
            for(let i = 1; i < length; i++) {
                debug += ', ' + debugString(val[i]);
            }
            debug += ']';
            return debug;
        }
        // Test for built-in
        const builtInMatches = /\[object ([^\]]+)\]/.exec(toString.call(val));
        let className;
        if (builtInMatches && builtInMatches.length > 1) {
            className = builtInMatches[1];
        } else {
            // Failed to match the standard '[object ClassName]'
            return toString.call(val);
        }
        if (className == 'Object') {
            // we're a user defined class or Object
            // JSON.stringify avoids problems with cycles, and is generally much
            // easier than looping through ownProperties of `val`.
            try {
                return 'Object(' + JSON.stringify(val) + ')';
            } catch (_) {
                return 'Object';
            }
        }
        // errors
        if (val instanceof Error) {
            return `${val.name}: ${val.message}\n${val.stack}`;
        }
        // TODO we could test for more things here, like `Set`s and `Map`s.
        return className;
    }

    function getArrayF32FromWasm0(ptr, len) {
        ptr = ptr >>> 0;
        return getFloat32ArrayMemory0().subarray(ptr / 4, ptr / 4 + len);
    }

    let cachedDataViewMemory0 = null;
    function getDataViewMemory0() {
        if (cachedDataViewMemory0 === null || cachedDataViewMemory0.buffer.detached === true || (cachedDataViewMemory0.buffer.detached === undefined && cachedDataViewMemory0.buffer !== wasm.memory.buffer)) {
            cachedDataViewMemory0 = new DataView(wasm.memory.buffer);
        }
        return cachedDataViewMemory0;
    }

    let cachedFloat32ArrayMemory0 = null;
    function getFloat32ArrayMemory0() {
        if (cachedFloat32ArrayMemory0 === null || cachedFloat32ArrayMemory0.byteLength === 0) {
            cachedFloat32ArrayMemory0 = new Float32Array(wasm.memory.buffer);
        }
        return cachedFloat32ArrayMemory0;
    }

    function getStringFromWasm0(ptr, len) {
        return decodeText(ptr >>> 0, len);
    }

    let cachedUint8ArrayMemory0 = null;
    function getUint8ArrayMemory0() {
        if (cachedUint8ArrayMemory0 === null || cachedUint8ArrayMemory0.byteLength === 0) {
            cachedUint8ArrayMemory0 = new Uint8Array(wasm.memory.buffer);
        }
        return cachedUint8ArrayMemory0;
    }

    function handleError(f, args) {
        try {
            return f.apply(this, args);
        } catch (e) {
            const idx = addToExternrefTable0(e);
            wasm.__wbindgen_exn_store(idx);
        }
    }

    function isLikeNone(x) {
        return x === undefined || x === null;
    }

    function makeMutClosure(arg0, arg1, f) {
        const state = { a: arg0, b: arg1, cnt: 1 };
        const real = (...args) => {

            // First up with a closure we increment the internal reference
            // count. This ensures that the Rust closure environment won't
            // be deallocated while we're invoking it.
            state.cnt++;
            const a = state.a;
            state.a = 0;
            try {
                return f(a, state.b, ...args);
            } finally {
                state.a = a;
                real._wbg_cb_unref();
            }
        };
        real._wbg_cb_unref = () => {
            if (--state.cnt === 0) {
                wasm.__wbindgen_destroy_closure(state.a, state.b);
                state.a = 0;
                CLOSURE_DTORS.unregister(state);
            }
        };
        CLOSURE_DTORS.register(real, state, state);
        return real;
    }

    function passStringToWasm0(arg, malloc, realloc) {
        if (realloc === undefined) {
            const buf = cachedTextEncoder.encode(arg);
            const ptr = malloc(buf.length, 1) >>> 0;
            getUint8ArrayMemory0().subarray(ptr, ptr + buf.length).set(buf);
            WASM_VECTOR_LEN = buf.length;
            return ptr;
        }

        let len = arg.length;
        let ptr = malloc(len, 1) >>> 0;

        const mem = getUint8ArrayMemory0();

        let offset = 0;

        for (; offset < len; offset++) {
            const code = arg.charCodeAt(offset);
            if (code > 0x7F) break;
            mem[ptr + offset] = code;
        }
        if (offset !== len) {
            if (offset !== 0) {
                arg = arg.slice(offset);
            }
            ptr = realloc(ptr, len, len = offset + arg.length * 3, 1) >>> 0;
            const view = getUint8ArrayMemory0().subarray(ptr + offset, ptr + len);
            const ret = cachedTextEncoder.encodeInto(arg, view);

            offset += ret.written;
            ptr = realloc(ptr, len, offset, 1) >>> 0;
        }

        WASM_VECTOR_LEN = offset;
        return ptr;
    }

    let cachedTextDecoder = new TextDecoder('utf-8', { ignoreBOM: true, fatal: true });
    cachedTextDecoder.decode();
    function decodeText(ptr, len) {
        return cachedTextDecoder.decode(getUint8ArrayMemory0().subarray(ptr, ptr + len));
    }

    const cachedTextEncoder = new TextEncoder();

    if (!('encodeInto' in cachedTextEncoder)) {
        cachedTextEncoder.encodeInto = function (arg, view) {
            const buf = cachedTextEncoder.encode(arg);
            view.set(buf);
            return {
                read: arg.length,
                written: buf.length
            };
        };
    }

    let WASM_VECTOR_LEN = 0;

    let wasmModule, wasmInstance, wasm;
    function __wbg_finalize_init(instance, module) {
        wasmInstance = instance;
        wasm = instance.exports;
        wasmModule = module;
        cachedDataViewMemory0 = null;
        cachedFloat32ArrayMemory0 = null;
        cachedUint8ArrayMemory0 = null;
        wasm.__wbindgen_start();
        return wasm;
    }

    async function __wbg_load(module, imports) {
        if (typeof Response === 'function' && module instanceof Response) {
            if (typeof WebAssembly.instantiateStreaming === 'function') {
                try {
                    return await WebAssembly.instantiateStreaming(module, imports);
                } catch (e) {
                    const validResponse = module.ok && expectedResponseType(module.type);

                    if (validResponse && module.headers.get('Content-Type') !== 'application/wasm') {
                        console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", e);

                    } else { throw e; }
                }
            }

            const bytes = await module.arrayBuffer();
            return await WebAssembly.instantiate(bytes, imports);
        } else {
            const instance = await WebAssembly.instantiate(module, imports);

            if (instance instanceof WebAssembly.Instance) {
                return { instance, module };
            } else {
                return instance;
            }
        }

        function expectedResponseType(type) {
            switch (type) {
                case 'basic': case 'cors': case 'default': return true;
            }
            return false;
        }
    }

    function initSync(module) {
        if (wasm !== undefined) return wasm;


        if (module !== undefined) {
            if (Object.getPrototypeOf(module) === Object.prototype) {
                ({module} = module)
            } else {
                console.warn('using deprecated parameters for `initSync()`; pass a single object instead')
            }
        }

        const imports = __wbg_get_imports();
        if (!(module instanceof WebAssembly.Module)) {
            module = new WebAssembly.Module(module);
        }
        const instance = new WebAssembly.Instance(module, imports);
        return __wbg_finalize_init(instance, module);
    }

    async function __wbg_init(module_or_path) {
        if (wasm !== undefined) return wasm;


        if (module_or_path !== undefined) {
            if (Object.getPrototypeOf(module_or_path) === Object.prototype) {
                ({module_or_path} = module_or_path)
            } else {
                console.warn('using deprecated parameters for the initialization function; pass a single object instead')
            }
        }

        if (module_or_path === undefined && script_src !== undefined) {
            module_or_path = script_src.replace(/\.js$/, "_bg.wasm");
        }
        const imports = __wbg_get_imports();

        if (typeof module_or_path === 'string' || (typeof Request === 'function' && module_or_path instanceof Request) || (typeof URL === 'function' && module_or_path instanceof URL)) {
            module_or_path = fetch(module_or_path);
        }

        const { instance, module } = await __wbg_load(await module_or_path, imports);

        return __wbg_finalize_init(instance, module);
    }

    return Object.assign(__wbg_init, { initSync, __wbg_get_imports, __wbg_finalize_init }, exports);
})({ __proto__: null });
