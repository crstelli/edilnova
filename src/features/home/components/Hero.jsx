import { Header } from "./Header";
import { Navbar } from "../../../shared/ui/Navbar";

function Hero() {
  return (
    <div
      className="flex h-screen w-full flex-col bg-cover bg-center"
      style={{
        backgroundImage:
          "linear-gradient(rgba(30, 30, 30, 0.8), rgba(30, 30, 30, 0.8)), url(background.jpg)",
      }}
    >
      <Navbar />
      <Header />
    </div>
  );
}

export { Hero };
