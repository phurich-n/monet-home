import { useMonet } from "../hooks/useMonet";
import { About } from "./About";
import { Footer } from "./Footer";
import { Gallery } from "./Gallery";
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
        <Gallery lang={lang} />
        <About lang={lang} />
      </main>
      <Footer lang={lang} />
    </div>
  );
}
