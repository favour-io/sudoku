export class SoundManager {
  private static instance: SoundManager;
  private sounds: Record<string, HTMLAudioElement> = {};
  private enabled = true;

  private constructor() {
    // Preload sounds
    this.loadSound('click', '/sounds/click.mp3');
    this.loadSound('error', '/sounds/error.mp3');
    this.loadSound('success', '/sounds/success.mp3');
    this.loadSound('win', '/sounds/win.mp3');
  }

  public static getInstance(): SoundManager {
    if (!SoundManager.instance) {
      SoundManager.instance = new SoundManager();
    }
    return SoundManager.instance;
  }

  private loadSound(name: string, path: string) {
    this.sounds[name] = new Audio(path);
    this.sounds[name].load();
  }

  public toggle(enabled?: boolean) {
    this.enabled = enabled !== undefined ? enabled : !this.enabled;
    return this.enabled;
  }

  public play(name: string) {
    if (!this.enabled) return;
    const sound = this.sounds[name];
    if (sound) {
      sound.currentTime = 0;
      sound.play().catch(e => console.warn('Sound playback failed:', e));
    }
  }
}

// Singleton instance
export const sound = SoundManager.getInstance();