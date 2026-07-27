import { Volume2, VolumeX } from 'lucide-react';
import { Switch } from './ui/switch.jsx';

// Mute/unmute switch for sound effects (muted by default, persisted).
export default function SoundToggle({ muted, onToggle }) {
  return (
    <div className="flex items-center gap-2">
      {muted ? (
        <VolumeX className="h-4 w-4 text-muted-foreground" />
      ) : (
        <Volume2 className="h-4 w-4 text-primary" />
      )}
      <Switch
        checked={!muted}
        onCheckedChange={onToggle}
        aria-label={muted ? 'Unmute sound effects' : 'Mute sound effects'}
      />
      <span className="text-xs text-muted-foreground">Sound</span>
    </div>
  );
}
