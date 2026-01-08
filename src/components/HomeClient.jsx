"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";

import Header from "./Header";
import Hero from "./Hero";
import Features from "./Features";
import Testimonials from "./Testimonials";
import PricingPreview from "./PricingPreview";
import BookDemoModal from "./BookDemoModal";
import Footer from "./Footer";

export default function HomeClient() {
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
