use kira::sound::PlaybackState;
use kira::sound::static_sound::{StaticSoundData, StaticSoundHandle};
use kira::{AudioManager, AudioManagerSettings, DefaultBackend, Tween};
use std::io::Cursor;
use std::sync::LazyLock;

const AUDIO_BYTES: &[u8] = include_bytes!("../bad_apple.ogg");
static DATA: LazyLock<StaticSoundData> =
    LazyLock::new(|| StaticSoundData::from_cursor(Cursor::new(AUDIO_BYTES)).unwrap());

pub struct AudioPlayer {
    manager: AudioManager<DefaultBackend>,
    handle: Option<StaticSoundHandle>,
    video_frames_count: f64,
}

enum AudioPlayerStateSnapshot {
    Playing,
    Paused,
    Stopped,
}

impl AudioPlayer {
    pub fn new_slow(video_frames_count: usize) -> AudioPlayer {
        // Decode the audio now upfront
        let _ = DATA.clone();

        AudioPlayer {
            manager: AudioManager::<DefaultBackend>::new(AudioManagerSettings::default()).unwrap(),
            handle: None,
            video_frames_count: video_frames_count as f64,
        }
    }

    fn get_state(&self) -> AudioPlayerStateSnapshot {
        match &self.handle {
            Some(handle) => {
                match handle.state() {
                    // The sound is playing normally.
                    PlaybackState::Playing => AudioPlayerStateSnapshot::Playing,

                    // The sound is fading out, and when the fade-out
                    // is finished, playback will pause.
                    PlaybackState::Pausing => AudioPlayerStateSnapshot::Paused,

                    // Playback is paused.
                    PlaybackState::Paused => AudioPlayerStateSnapshot::Paused,

                    // The sound is paused, but is schedule to resume in the future.
                    PlaybackState::WaitingToResume => AudioPlayerStateSnapshot::Playing,

                    // The sound is fading back in after being previously paused.
                    PlaybackState::Resuming => AudioPlayerStateSnapshot::Playing,

                    // The sound is fading out, and when the fade-out
                    // is finished, playback will stop.
                    PlaybackState::Stopping => AudioPlayerStateSnapshot::Stopped,

                    // The sound has stopped and can no longer be resumed.
                    PlaybackState::Stopped => AudioPlayerStateSnapshot::Stopped,
                }
            }
            None => AudioPlayerStateSnapshot::Stopped,
        }
    }

    pub fn sync_to_video(&mut self, sketch_state: &crate::SketchState) {
        // Sync playing state
        match self.get_state() {
            AudioPlayerStateSnapshot::Playing => {
                if !sketch_state.is_playing {
                    self.handle.as_mut().unwrap().pause(Tween::default())
                }
            }
            AudioPlayerStateSnapshot::Paused => {
                if sketch_state.is_playing {
                    self.handle.as_mut().unwrap().resume(Tween::default())
                }
            }
            AudioPlayerStateSnapshot::Stopped => {
                self.handle = match sketch_state.is_playing {
                    true => Some(self.manager.play(DATA.clone()).unwrap()),
                    false => None,
                }
            }
        };

        // Sync position
        if let Some(handle) = &mut self.handle {
            let total_secs = DATA.duration().as_secs_f64();
            let current_frame = sketch_state.current_frame as f64;
            let target = current_frame / self.video_frames_count * total_secs;

            if (handle.position() - target).abs() > 0.05 {
                handle.seek_to(target);
            }
        }
    }
}
