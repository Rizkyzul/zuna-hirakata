import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis.js';
import { AchievementsPage } from '../components/AchievementsPage.jsx';

export function Achievements({ data, onExportJson, onImportJson, onResetAll, onToggleFavorite }) {
  const tts = useSpeechSynthesis({ rate: data.settings?.speechRate || 0.9 });

  return (
    <div className="mx-auto max-w-4xl">
      <AchievementsPage
        data={data}
        onExportJson={onExportJson}
        onImportJson={onImportJson}
        onResetAll={onResetAll}
        onToggleFavorite={onToggleFavorite}
        onSpeak={tts.speak}
      />
    </div>
  );
}
