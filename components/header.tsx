"use client"

import { Button } from "@/components/ui/button"
import Image from "next/image"

export default function Header() {
  return (
    <header className="fixed top-0 w-full bg-background/80 backdrop-blur-md border-b border-border z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Image src="/baymax-logo.png" alt="Dr Baymax" width={40} height={40} className="rounded-lg" />
          <span className="text-xl font-bold">Dr Baymax</span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm hover:text-accent transition">
            Features
          </a>
          <a href="#how-it-works" className="text-sm hover:text-accent transition">
            How It Works
          </a>
          <a href="#stats" className="text-sm hover:text-accent transition">
            Impact
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm">
            Sign In
          </Button>
          <Button size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90">
            Get Started
          </Button>
        </div>
      </div>
    </header>
  )
}
