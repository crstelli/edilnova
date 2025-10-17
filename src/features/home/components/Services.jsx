import { Hammer, House, Map } from "lucide-react";
import { Title } from "../../../shared/ui/Title";

function Services() {
  return (
    <div className="py-20">
      <Title>I Nostri Servizi</Title>
      <div className="mx-auto mt-15 grid w-[70%] max-w-[700px] grid-cols-1 items-start gap-10 text-center sm:grid-cols-3">
        <Item icon={<Hammer size={60} />}>
          Costruzioni civili e industriali
        </Item>
        <Item icon={<House size={60} />}>Ristrutturazioni chiavi in mano</Item>
        <Item icon={<Map size={60} />}>Progettazioni e consulenza tecnica</Item>
      </div>
    </div>
  );
}

function Item({ children, icon }) {
  return (
    <div className="flex flex-col items-center gap-3">
      <span className="rounded-full bg-orange-400/90 p-4 text-white">
        {icon}
      </span>
      <h3 className="font-[Inter] font-bold text-neutral-800">{children}</h3>
    </div>
  );
}

export { Services };
