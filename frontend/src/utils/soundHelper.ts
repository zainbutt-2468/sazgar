import { Platform, Vibration } from 'react-native';
import { requireOptionalNativeModule } from 'expo';

let cachedExpoAudio: any = null;
let cachedPlayer: any = null;

// Preload audio player eagerly so it plays instantly when requested
export const preloadSound = async (): Promise<void> => {
  try {
    const hasExpoAudio = requireOptionalNativeModule('ExpoAudio');
    if (hasExpoAudio && !cachedExpoAudio) {
      cachedExpoAudio = await import('expo-audio');
      if (cachedExpoAudio && typeof cachedExpoAudio.createAudioPlayer === 'function') {
        const player = cachedExpoAudio.createAudioPlayer(require('../../assets/notification_sound.wav'));
        try {
          player.volume = 0.4;
        } catch {}
        try {
          if (typeof player.setPlaybackRate === 'function') {
            player.setPlaybackRate(0.8);
          } else {
            player.playbackRate = 0.8;
          }
        } catch {}
        cachedPlayer = player;
      }
    }
  } catch {
    // Ignore preload error
  }
};

// Initiate preload immediately on module import
preloadSound();

/**
 * Safe notification sound player that never crashes the runtime
 * even if native audio modules are absent in Expo Go.
 */
export const playNotificationSound = async (): Promise<void> => {
  try {
    // 1. Immediate gentle haptic/vibration feedback
    try {
      Vibration.vibrate(40);
    } catch {
      // Ignore vibration error on unsupported platforms
    }

    // 2. Web fallback (standard HTML5 Audio)
    if (Platform.OS === 'web' && typeof window !== 'undefined' && (window as any).Audio) {
      try {
        const audio = new (window as any).Audio(require('../../assets/notification_sound.wav'));
        audio.volume = 0.4;
        audio.playbackRate = 0.8;
        await audio.play();
        return;
      } catch {
        // Ignore web audio autoplay policy error
      }
    }

    // 3. Fast playback via preloaded cached player
    if (cachedPlayer) {
      try {
        try {
          cachedPlayer.seekTo?.(0);
        } catch {}
        cachedPlayer.play();
        return;
      } catch (err) {
        console.log('[SoundHelper] cachedPlayer replay issue, creating new:', err);
        cachedPlayer = null;
      }
    }

    // 4. Safe check for ExpoAudio (Expo SDK 52/53/58)
    const hasExpoAudio = requireOptionalNativeModule('ExpoAudio');
    if (hasExpoAudio) {
      try {
        if (!cachedExpoAudio) {
          cachedExpoAudio = await import('expo-audio');
        }
        if (cachedExpoAudio && typeof cachedExpoAudio.createAudioPlayer === 'function') {
          const player = cachedExpoAudio.createAudioPlayer(require('../../assets/notification_sound.wav'));
          try {
            player.volume = 0.4;
          } catch {}
          try {
            if (typeof player.setPlaybackRate === 'function') {
              player.setPlaybackRate(0.8);
            } else {
              player.playbackRate = 0.8;
            }
          } catch {}
          cachedPlayer = player;
          player.play();
          return;
        }
      } catch (err) {
        console.log('[SoundHelper] expo-audio error:', err);
      }
    }
  } catch (err) {
    console.log('[SoundHelper] Safe fallback triggered:', err);
  }
};
