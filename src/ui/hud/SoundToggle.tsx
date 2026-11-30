import { Button } from '@/shared/components';
import { t } from '@/shared/i18n';
import { useSoundSettings } from '@/shared/lib/sound';

export function SoundToggle() {
  const isMuted = useSoundSettings((state) => state.isMuted);
  const toggleMute = useSoundSettings((state) => state.toggleMute);
  const label = isMuted ? t().HUD_TEXTS.soundOn : t().HUD_TEXTS.soundOff;

  return (
    <Button
      variant="ghost"
      size="small"
      sound={isMuted ? 'toggle' : null}
      onClick={toggleMute}
      aria-label={label}
      title={label}
    >
      {isMuted ? t().HUD_TEXTS.mutedIcon : t().HUD_TEXTS.soundIcon}
    </Button>
  );
}
