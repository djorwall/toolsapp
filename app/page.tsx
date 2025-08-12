"use client"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Menu, Globe, Download, Zap, Shield, Users, Palette, Eye } from "lucide-react"
import Link from "next/link"
import SimpleQRGenerator from "@/components/simple-qr-generator"

export default function HomePage() {
  const [visitorCount, setVisitorCount] = useState(0)

  useEffect(() => {
    // Get current visitor count from localStorage
    const currentCount = localStorage.getItem("toolsapp-visitor-count")
    const count = currentCount ? Number.parseInt(currentCount) : 0

    // Increment the count
    const newCount = count + 1

    // Save back to localStorage
    localStorage.setItem("toolsapp-visitor-count", newCount.toString())

    // Update state
    setVisitorCount(newCount)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/toolsapp%20-%202-XfqixnVVw38kzq0KeAuKjVgLq7BTMa.jpeg"
              alt="Toolsapp Logo"
              className="h-8 w-auto"
            />
            <Badge variant="secondary" className="ml-2">
              FREE
            </Badge>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="#generator" className="text-gray-600 hover:text-blue-600 transition-colors">
              Generator
            </Link>
            <Link href="#features" className="text-gray-600 hover:text-blue-600 transition-colors">
              Features
            </Link>
            <Link href="#about" className="text-gray-600 hover:text-blue-600 transition-colors">
              About
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <Badge variant="outline" className="mb-4 text-blue-600 border-blue-200">
            100% Free Forever
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Create QR Codes
            <span className="text-blue-600 block">In Seconds</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            The fastest way to create professional QR codes. Just select a template, enter your information, and your QR
            code generates instantly. Perfect for Google Reviews, menus, websites, and more.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" className="text-lg px-8 py-6" asChild>
              <Link href="#generator">Start Creating Now</Link>
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-6 bg-transparent">
              View Features
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center items-center gap-8 text-gray-500 text-sm">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              <span>No Registration Required</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4" />
              <span>Instant Generation</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              <span>Unlimited Usage</span>
            </div>
          </div>
        </div>
      </section>

      {/* QR Code Generator Section */}
      <section id="generator" className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Free QR Code Generator</h2>
            <p className="text-xl text-gray-600">
              Select a template and enter your info - QR code generates automatically!
            </p>
          </div>

          <SimpleQRGenerator />
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Our Free QR Builder?</h2>
            <p className="text-xl text-gray-600">The fastest and easiest way to create professional QR codes</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <Zap className="h-12 w-12 text-yellow-500 mb-4" />
                <CardTitle>Instant Generation</CardTitle>
                <CardDescription>
                  QR codes generate automatically as you type. No waiting, no clicking generate buttons - just instant
                  results.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <Palette className="h-12 w-12 text-purple-500 mb-4" />
                <CardTitle>Smart Templates</CardTitle>
                <CardDescription>
                  Pre-configured templates for every business need. From Google Reviews to restaurant menus - we've got
                  you covered.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <Star className="h-12 w-12 text-yellow-500 mb-4" />
                <CardTitle>All Review Platforms</CardTitle>
                <CardDescription>
                  Generate QR codes for Google Reviews, Yelp, TripAdvisor, and Facebook reviews to boost your online
                  reputation.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <Menu className="h-12 w-12 text-green-500 mb-4" />
                <CardTitle>Restaurant Ready</CardTitle>
                <CardDescription>
                  Perfect for contactless menus, WiFi sharing, and review collection. Everything restaurants need in one
                  place.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <Globe className="h-12 w-12 text-blue-500 mb-4" />
                <CardTitle>Any Website or App</CardTitle>
                <CardDescription>
                  Create QR codes for websites, app downloads, deep links, and any URL. Perfect for marketing and
                  business cards.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <Download className="h-12 w-12 text-indigo-500 mb-4" />
                <CardTitle>High Quality Downloads</CardTitle>
                <CardDescription>
                  Download your QR codes in high resolution PNG format, perfect for print and digital use. No
                  watermarks, ever.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-8">100% Free QR Code Generator</h2>
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="p-6">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">No Hidden Costs</h3>
              <p className="text-gray-600">Completely free forever. No premium plans, no limitations, no watermarks.</p>
            </div>
            <div className="p-6">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Lightning Fast</h3>
              <p className="text-gray-600">
                QR codes generate instantly as you type. The fastest QR generator on the internet.
              </p>
            </div>
            <div className="p-6">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">No Registration</h3>
              <p className="text-gray-600">
                Start creating QR codes immediately without signing up or providing personal information.
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-8 rounded-2xl">
            <h3 className="text-2xl font-bold mb-4">Ready to Create Your Free QR Code?</h3>
            <p className="text-lg mb-6 opacity-90">Join thousands of businesses using the fastest QR code generator</p>
            <Button size="lg" variant="secondary" asChild>
              <Link href="#generator">Generate QR Code Now</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/toolsapp%20-%202-XfqixnVVw38kzq0KeAuKjVgLq7BTMa.jpeg"
                  alt="Toolsapp Logo"
                  className="h-6 w-auto brightness-0 invert"
                />
              </div>
              <p className="text-gray-400">
                The fastest free QR code generator. Create unlimited QR codes instantly without any cost or
                registration.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Popular Templates</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Google Reviews</li>
                <li>Restaurant Menus</li>
                <li>Website Links</li>
                <li>WiFi Networks</li>
                <li>Phone Numbers</li>
                <li>Email Addresses</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Review Platforms</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Google Reviews</li>
                <li>Yelp Reviews</li>
                <li>TripAdvisor Reviews</li>
                <li>Facebook Reviews</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Features</h4>
              <ul className="space-y-2 text-gray-400">
                <li>100% Free</li>
                <li>Instant Generation</li>
                <li>No Registration</li>
                <li>High Quality</li>
                <li>No Watermarks</li>
                <li>Mobile Friendly</li>
              </ul>
            </div>
          </div>

          {/* Visitor Counter */}
          <div className="border-t border-gray-800 mt-8 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-gray-400 text-center md:text-left">
                &copy; 2024 Toolsapp. The fastest free QR code generator for everyone.
              </p>
              <div className="flex items-center gap-2 text-gray-400">
                <Eye className="h-4 w-4" />
                <span className="text-sm">
                  Visitors: <span className="font-mono text-green-400">{visitorCount.toLocaleString()}</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
