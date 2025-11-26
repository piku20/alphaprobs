'use client';

import Header from "@/components/nav/Header";
import About from "@components/main/about/About";
import Contact from "@components/main/contact/Contact";
import Footer from "@components/main/footer/Footer";
import Hero from "@components/main/hero/Hero";
import Portfolio from "@components/main/portfolio/Portfolio";
import Resource from "@components/main/resource/Resource";
import Service from "@components/main/service/Service";

export default function Home() {
  return (
    <div className="min-h-screen bg-surface-50 text-slate-900 antialiased selection:bg-indigo-200 selection:text-indigo-900">
      {/* Header */}
      <Header/>

      <main className="pt-20">

        {/* HERO */}
        <Hero/>

        {/*About */}
        <About/>

        {/* SERVICES */}
        <Service/>

        {/* RESOURCES */}
        <Resource/>

        {/* PORTFOLIO */}
        <Portfolio/>

        {/* CONTACT */}
        <Contact/>        

      </main>

      {/* FOOTER */}
      <Footer/>
    </div>
  );
}
