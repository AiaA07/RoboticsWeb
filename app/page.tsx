"use client";

import { Navbar1 } from "@/components/ui/navbar-1";
import { SplineScene } from "@/components/ui/splite";
import { Feature108 } from "@/components/ui/shadcnblocks-com-feature108";
import { LogoCloud } from "@/components/ui/logo-cloud-2";
import { EvervaultCard } from "@/components/ui/evervault-card";
import { WorldMap } from "@/components/ui/world-map";
import { TestimonialsColumn } from "@/components/ui/testimonials-columns-1";
import { FaqsSection } from "@/components/ui/faqs-1";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-black">
      {/* Navbar */}
      <Navbar1 />

      {/* Hero Section with Spline Scene */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/50 mb-6">
              Build Better Products
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              A collection of beautiful components to help you build amazing web experiences
            </p>
          </motion.div>
          <SplineScene 
            scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode" 
            className="w-full h-full"
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <Feature108 />
      </section>

      {/* Logo Cloud Section */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Trusted by Industry Leaders</h2>
          <LogoCloud />
        </div>
      </section>

      {/* Evervault Card Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Interactive Components</h2>
          <div className="flex justify-center">
            <div className="w-full max-w-sm">
              <EvervaultCard text="hover" />
            </div>
          </div>
        </div>
      </section>

      {/* World Map Section */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Global Reach</h2>
          <WorldMap
            dots={[
              {
                start: { lat: 64.2008, lng: -149.4937 },
                end: { lat: 34.0522, lng: -118.2437 },
              },
              {
                start: { lat: 64.2008, lng: -149.4937 },
                end: { lat: -15.7975, lng: -47.8919 },
              },
              {
                start: { lat: -15.7975, lng: -47.8919 },
                end: { lat: 38.7223, lng: -9.1393 },
              },
              {
                start: { lat: 51.5074, lng: -0.1278 },
                end: { lat: 28.6139, lng: 77.209 },
              },
              {
                start: { lat: 28.6139, lng: 77.209 },
                end: { lat: 43.1332, lng: 131.9113 },
              },
              {
                start: { lat: 28.6139, lng: 77.209 },
                end: { lat: -1.2921, lng: 36.8219 },
              },
            ]}
          />
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">What Our Clients Say</h2>
          <div className="flex justify-center gap-6 overflow-hidden">
            <TestimonialsColumn
              testimonials={[
                {
                  text: "This ERP revolutionized our operations, streamlining finance and inventory.",
                  image: "https://randomuser.me/api/portraits/women/1.jpg",
                  name: "Briana Patton",
                  role: "Operations Manager",
                },
                {
                  text: "Implementing this ERP was smooth and quick. The customizable interface made training effortless.",
                  image: "https://randomuser.me/api/portraits/men/2.jpg",
                  name: "Bilal Ahmed",
                  role: "IT Manager",
                },
                {
                  text: "The support team is exceptional, guiding us through setup and providing ongoing assistance.",
                  image: "https://randomuser.me/api/portraits/women/3.jpg",
                  name: "Saman Malik",
                  role: "Customer Support Lead",
                },
              ]} 
              duration={15} 
            />
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="py-20 bg-muted/50">
        <FaqsSection />
      </section>

      {/* Footer */}
      <footer className="border-t py-12 bg-muted/30">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p className="text-sm">© 2024 Your Company. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}