import React from "react";
import { Outlet } from "react-router";
import Header from "../components/Header";
import Footer from "../components/Footer";

function MainLayout() {
  return (
    <>
      <div className="min-h-screen flex flex-col bg-canvas text-text-primary">
        <Header />

        <main className="flex-1 w-full max-w-6xl mx-auto px-4 px-8 py-8">
          <Outlet />
        </main>

        <Footer />
      </div>
    </>
  );
}

export default MainLayout;
