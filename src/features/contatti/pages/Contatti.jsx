import { Mail, Phone, MapPin } from "lucide-react";

import { Form } from "../components/Form";

import { Footer } from "../../../shared/ui/Footer";
import { Navbar } from "../../../shared/ui/Navbar";
import { Title } from "../../../shared/ui/Title";

function Contatti() {
  return (
    <>
      <Navbar />
      <div className="flex min-h-screen flex-col items-center py-20 font-[Inter]">
        <Title>Contatti</Title>
        <Form />
        <div className="mt-10">
          <h3 className="text-center text-2xl">Altrimenti</h3>
          <div className="mt-4 flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <Mail size={20} />
              <span>contatti@edilnova.it</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone size={20} />
              <span>+39 331 24 11 823</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={20} />
              <span>Via Diaz, 22, Firenze IT</span>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export { Contatti };
