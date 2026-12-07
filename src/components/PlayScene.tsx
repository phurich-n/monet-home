import { useMonet } from "../hooks/useMonet";
import { AffectionMeter } from "./AffectionMeter";
import { SpeechBubble } from "./SpeechBubble";
import { Stage } from "./Stage";

export function PlayScene() {
  const { mood, affection, peakSeen, line, lang } = useMonet();

  return (
    <section id="play" className="mx-auto flex w-full max-w-lg flex-col gap-stack px-gutter py-section">
      <AffectionMeter affection={affection} peakSeen={peakSeen} lang={lang} />
      <Stage mood={mood} lang={lang} />
      <SpeechBubble line={line} lang={lang} />
    </section>
  );
}
