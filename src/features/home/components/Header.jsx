import { Button } from "../../../shared/ui/Button";

function Header() {
  return (
    <div className="m-auto text-center font-[Inter]">
      <h1 className="mx-auto w-[90%] text-4xl font-bold text-white sm:text-5xl">
        Costruiamo oggi le <br className="max-sm:hidden" />
        fondamenta del domani.
      </h1>
      <Button>Richiedi un preventivo</Button>
    </div>
  );
}

export { Header };
