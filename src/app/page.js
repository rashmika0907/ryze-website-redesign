"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";

import Header from "../components/Header";
import Hero from "../components/Hero";
import Features from "../components/Features";
import PricingPreview from "../components/PricingPreview";
import BookDemoModal from "../components/BookDemoModal";
import Footer from "../components/Footer";
import Testimonials from "../components/Testimonials";


export default function Home() {
  const [open, setOpen] = useState(false);
  const searchParams = useSearchParams();

  useEffect(() => {
    if (searchParams.get("demo") === "true") {
      setOpen(true);
    }
  }, [searchParams]);

  return (
    <div className="bg-[#FAFAFA]">
      <Header onBookDemo={() => setOpen(true)} />
      <Hero onBookDemo={() => setOpen(true)} />
      <Features />
       <Testimonials />
      <PricingPreview />
      <Footer />

      {open && <BookDemoModal onClose={() => setOpen(false)} />}
    </div>
  );
}
