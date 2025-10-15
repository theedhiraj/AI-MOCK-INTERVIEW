import { Button } from "@/components/ui/button";
import { NEXT_HMR_REFRESH_HEADER } from "next/dist/client/components/app-router-headers";
import Image from "next/image";
import Header from "./_components/Header";
import Hero from "./_components/Hero";

export default function Home() {
  return (
    <div>
     {/* Header */}
    
    <Header />
     {/* hero section */}

     <Hero />

    </div>
   
  );
}
