import { Footer } from "../../../shared/ui/Footer";
import { Navbar } from "../../../shared/ui/Navbar";
import { Title } from "../../../shared/ui/Title";
import { Button } from "../../../shared/ui/Button";

function ChiSiamo() {
  return (
    <div>
      <Navbar />
      <div className="flex min-h-screen flex-col py-20">
        <Title>Chi Siamo</Title>
        <div className="mx-auto my-10 w-[90%] max-w-[700px] sm:w-[70%]">
          <h2 className="w-[90%] text-center text-xl text-neutral-500 italic">
            "Da oltre 20 anni realizziamo edifici sicuri, sostenibili e
            durevoli. L’esperienza artigiana incontra le tecnologie più
            moderne."
          </h2>
          <div className="mt-10 flex flex-col gap-1 text-lg">
            <p className="font-[Inter]">
              <span className="font-bold">EdilNova S.r.l.</span>
              nasce con l’obiettivo di unire l’esperienza artigiana alla
              precisione della tecnologia moderna.
            </p>
            <br />
            <p className="text-right">
              Da oltre vent’anni operiamo nel settore delle costruzioni e delle
              ristrutturazioni offrendo soluzioni complete, sicure e
              sostenibili. Ogni progetto è seguito con attenzione ai dettagli,
              dal concept iniziale alla consegna finale, garantendo qualità,
              puntualità e trasparenza.
            </p>
            <br />
            <p>
              Crediamo in un’edilizia che rispetti le persone e l’ambiente,
              costruendo oggi gli spazi in cui vivremo domani.
            </p>
          </div>
        </div>
        <div className="mx-auto flex">
          <Button>Richiedi un preventivo</Button>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export { ChiSiamo };
