import React, { useState } from "react";
import { Outlet } from "react-router";
import Header from "../components/Header";
import Footer from "../components/Footer";

function MainLayout() {
  // bruger usestate til at bestemme hvad inputtet i feltet er
  // jeg har løftet state op til mainlayout så både Header og HomePage kan se searchText i søgefeltet, da Header skal styre hvad
  // value er ved at bruge både searchText og setSearchText, og Homepage skal kunne se hvad searchText er så den får kun searchText
  // jeg sender dem ned som props. Jeg sender den direkte ind i Header som prop, og jeg bruger outlet context til at sende den ned
  // til alle MainLayout's child pages (alle pages der bruger mainlayout kan bruge props'ne), men kun HomePage kommer til at bede om den
  const [searchText, setSearchText] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <>
      <div className="min-h-screen flex flex-col bg-canvas text-text-primary">
        <Header
          searchText={searchText}
          setSearchText={setSearchText}
          isSearchOpen={isSearchOpen}
          setIsSearchOpen={setIsSearchOpen}
        />

        {/* med flex-1 tager main den ledige plads der er til overs efter at footer og header har taget deres plads, det gør at main tager
resten af skærmhøjden mellem footer og header (eftersom at hele mainlayout har min-h-screen på sig) */}
        <main className="flex-1 w-full flex flex-col">
          <Outlet context={{ searchText, isSearchOpen }} />
        </main>

        <Footer />
      </div>
    </>
  );
}

export default MainLayout;
