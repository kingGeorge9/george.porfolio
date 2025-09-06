import { useState } from "react"

import About from "./Components/Sections/About"
import Banner from "./Components/Sections/banner"
import Contact from "./Components/Sections/Contact"
import Footer from "./Components/Sections/Footer"
import Navbar from "./Components/Navbar"
import RecentWork from "./Components/Sections/Work"
import { LoadingScreen } from "./Components/LoadingScreen";
import { MobileMenu } from "./Components/MobileMenu";


function App() {

    const [isLoaded, setIsLoaded] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
       
       {!isLoaded && <LoadingScreen onComplete={() => setIsLoaded(true)} />}
      <div className={`min-h-screen w-full transition-opacity duration-700 ${
        isLoaded ? "opacity-100" : "opacity-0"
        } bg-black text-gray-100 flex flex-col`}>
        {/* <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} /> */}
        <MobileMenu menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
        <main className="flex-1 w-full">
          <Banner/>
          <About/>
          <RecentWork/>
          <Contact/>
        </main>
        <Footer />
      </div>
    </>
  )
}

export default App