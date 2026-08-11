import Navbar from "./Navbar";
import Footer from "./components/Footer";

import Hero from "./sections/Hero";
import SmileMeter from "./sections/SmileMeter";
import Services from "./sections/Services";
import CharacterBreak from "./sections/CharacterBreak";
import Process from "./sections/Process";
import Dentist from "./sections/Dentist";
import Reviews from "./sections/Reviews";
import BookingCTA from "./sections/BookingCTA";

function App() {
  return (
    <main
      id="top"
      className="min-h-screen overflow-x-hidden bg-[#FFF7DF] text-[#111111]"
    >
      <Navbar />
      <Hero />
      <SmileMeter />
      <Services />
      <CharacterBreak />
      <Process />
      <Dentist />
      <Reviews />
      <BookingCTA />
      <Footer />
    </main>
  );
}

export default App;
