import { useMonet } from "../hooks/useMonet";
import { About } from "./About";
import { Footer } from "./Footer";
import { Hero } from "./Hero";
import { PlayScene } from "./PlayScene";

export function App() {
  const monet = useMonet();
  const { lang, dispatch } = monet;
  return (
    <div className="min-h-screen bg-bg text-text font-body">
      <Hero lang={lang} onToggleLang={(next) => dispatch({ type: "setLang", lang: next })} />
      <main>
        <PlayScene monet={monet} />
        {/* B11 วาง gallery ระหว่าง play กับ about (spec §2) */}
        <About lang={lang} />
      </main>
      <Footer lang={lang} />
    </div>
  );
}
