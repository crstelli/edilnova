import { Navbar } from "../../../shared/ui/Navbar";
import { Footer } from "../../../shared/ui/Footer";
import { Title } from "../../../shared/ui/Title";
import { Project } from "../components/Project";

function Progetti() {
  return (
    <>
      <div className="min-h-screen">
        <Navbar />
        <div className="py-20">
          <Title>Progetti</Title>
          <div className="mx-auto mt-10 grid w-[80%] max-w-[675px] grid-cols-[250px] items-center justify-center gap-x-2 gap-y-20 md:grid-cols-[300px_300px] md:justify-between">
            <Project
              title="Parco Floriana"
              desc="Complesso residenziale a Bologna"
            />
            <Project title="Villa Serena" desc="Ristrutturazione Privata" />
            <Project
              title="EcoOffice 23"
              desc="Edificio a basso impatto energetico"
            />
            <Project title="Palazzo Manin" desc="Restauro Storico" />
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export { Progetti };
