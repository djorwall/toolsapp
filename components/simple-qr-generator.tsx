"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import {
  Download,
  Star,
  Menu,
  Globe,
  Smartphone,
  QrCode,
  Mail,
  Phone,
  Wifi,
  MessageSquare,
  Utensils,
  Building,
  ShoppingBag,
  Stethoscope,
  Home,
  Calendar,
  Zap,
} from "lucide-react"

interface QRTemplate {
  id: string
  label: string
  icon: any
  placeholder: string
  category: string
  description: string
  helpText?: string
  format?: (input: string) => string
}

const qrTemplates: QRTemplate[] = [
  // Review Platforms
  {
    id: "google-review",
    label: "Google Review",
    icon: Star,
    placeholder: "https://maps.google.com/your-business-url",
    category: "Reviews",
    description: "Direct customers to your Google Business reviews",
    helpText: "Copy your Google Maps business URL",
  },
  {
    id: "yelp-review",
    label: "Yelp Review",
    icon: Star,
    placeholder: "https://www.yelp.com/biz/your-business-name",
    category: "Reviews",
    description: "Link to your Yelp business page",
    helpText: "Copy your Yelp business page URL",
  },
  {
    id: "tripadvisor-review",
    label: "TripAdvisor Review",
    icon: Star,
    placeholder: "https://www.tripadvisor.com/Restaurant_Review-your-business",
    category: "Reviews",
    description: "Perfect for restaurants and hotels",
    helpText: "Copy your TripAdvisor business page URL",
  },
  {
    id: "facebook-review",
    label: "Facebook Review",
    icon: Star,
    placeholder: "https://www.facebook.com/your-business-page",
    category: "Reviews",
    description: "Social proof for your business",
    helpText: "Copy your Facebook business page URL",
  },

  // Business Essentials
  {
    id: "website",
    label: "Website",
    icon: Globe,
    placeholder: "https://your-website.com",
    category: "Business",
    description: "Link to any website",
  },
  {
    id: "menu",
    label: "Restaurant Menu",
    icon: Menu,
    placeholder: "https://your-menu-url.com",
    category: "Business",
    description: "Contactless digital menu",
  },
  {
    id: "app-link",
    label: "App Download",
    icon: Smartphone,
    placeholder: "https://apps.apple.com/app/your-app or https://play.google.com/store/apps/details?id=your.app",
    category: "Business",
    description: "Link to app store or deep link",
  },

  // Contact Information
  {
    id: "phone",
    label: "Phone Number",
    icon: Phone,
    placeholder: "+1234567890",
    category: "Contact",
    description: "Direct phone call",
    format: (input: string) => (input.startsWith("tel:") ? input : `tel:${input}`),
  },
  {
    id: "email",
    label: "Email Address",
    icon: Mail,
    placeholder: "contact@yourbusiness.com",
    category: "Contact",
    description: "Send email directly",
    format: (input: string) => (input.startsWith("mailto:") ? input : `mailto:${input}`),
  },
  {
    id: "sms",
    label: "Text Message",
    icon: MessageSquare,
    placeholder: "+1234567890",
    category: "Contact",
    description: "Send SMS message",
    format: (input: string) => (input.startsWith("sms:") ? input : `sms:${input}`),
  },

  // Special Types
  {
    id: "wifi",
    label: "WiFi Network",
    icon: Wifi,
    placeholder: "NetworkName,Password,WPA",
    category: "Special",
    description: "Easy WiFi connection",
    helpText: "Format: NetworkName,Password,Security (e.g., MyWiFi,password123,WPA)",
    format: (input: string) => {
      const [ssid, password, security] = input.split(",")
      return `WIFI:T:${security || "WPA"};S:${ssid};P:${password};H:false;`
    },
  },
  {
    id: "text",
    label: "Plain Text",
    icon: QrCode,
    placeholder: "Enter any text or information",
    category: "Special",
    description: "Any text content",
  },
]

const industryQuickSelects = [
  {
    id: "restaurant",
    name: "Restaurant",
    icon: Utensils,
    templates: ["menu", "google-review", "yelp-review", "tripadvisor-review", "wifi"],
  },
  {
    id: "hotel",
    name: "Hotel",
    icon: Building,
    templates: ["tripadvisor-review", "google-review", "wifi", "website"],
  },
  {
    id: "retail",
    name: "Retail",
    icon: ShoppingBag,
    templates: ["google-review", "facebook-review", "website"],
  },
  {
    id: "healthcare",
    name: "Healthcare",
    icon: Stethoscope,
    templates: ["google-review", "website", "phone", "email"],
  },
  {
    id: "realestate",
    name: "Real Estate",
    icon: Home,
    templates: ["website", "phone", "email", "google-review"],
  },
  {
    id: "events",
    name: "Events",
    icon: Calendar,
    templates: ["website", "phone", "wifi"],
  },
]

export default function SimpleQRGenerator() {
  const [selectedTemplate, setSelectedTemplate] = useState("")
  const [inputValue, setInputValue] = useState("")
  const [generatedQR, setGeneratedQR] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)

  const currentTemplate = qrTemplates.find((t) => t.id === selectedTemplate)

  const generateQRCode = async () => {
    if (!selectedTemplate || !inputValue.trim()) return

    setIsGenerating(true)
    try {
      let finalData = inputValue.trim()

      // Apply formatting if template has a format function
      if (currentTemplate?.format) {
        finalData = currentTemplate.format(finalData)
      }

      const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(finalData)}`
      setGeneratedQR(qrCodeUrl)
    } catch (error) {
      console.error("QR generation failed:", error)
    } finally {
      setIsGenerating(false)
    }
  }

  const downloadQRCode = async () => {
    if (!generatedQR) return

    try {
      const response = await fetch(generatedQR)
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `${selectedTemplate}-qr-code.png`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      window.URL.revokeObjectURL(url)
    } catch (error) {
      console.error("Download failed:", error)
    }
  }

  const selectIndustryTemplate = (industryId: string, templateId: string) => {
    setSelectedTemplate(templateId)
    setInputValue("")
    setGeneratedQR("")
  }

  // Auto-generate when both fields are filled
  const handleInputChange = (value: string) => {
    setInputValue(value)
    if (selectedTemplate && value.trim()) {
      // Debounce the generation
      setTimeout(() => {
        if (selectedTemplate && value.trim()) {
          generateQRCode()
        }
      }, 500)
    }
  }

  const handleTemplateChange = (templateId: string) => {
    setSelectedTemplate(templateId)
    setGeneratedQR("")
    if (inputValue.trim()) {
      // Auto-generate if input already exists
      setTimeout(() => generateQRCode(), 100)
    }
  }

  const groupedTemplates = qrTemplates.reduce(
    (acc, template) => {
      if (!acc[template.category]) {
        acc[template.category] = []
      }
      acc[template.category].push(template)
      return acc
    },
    {} as Record<string, QRTemplate[]>,
  )

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Quick Industry Selection */}
      <div className="text-center space-y-4">
        <h3 className="text-lg font-semibold text-gray-700">Quick Start by Industry</h3>
        <div className="flex flex-wrap justify-center gap-3">
          {industryQuickSelects.map((industry) => (
            <div key={industry.id} className="relative group">
              <Button
                variant="outline"
                size="sm"
                className="flex items-center gap-2 hover:bg-blue-50 hover:border-blue-300 bg-transparent"
              >
                <industry.icon className="h-4 w-4" />
                {industry.name}
              </Button>
              <div className="absolute top-full left-0 mt-1 bg-white border rounded-lg shadow-lg p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10 min-w-48">
                <p className="text-xs text-gray-600 mb-2">Popular for {industry.name}:</p>
                {industry.templates.map((templateId) => {
                  const template = qrTemplates.find((t) => t.id === templateId)
                  return (
                    <button
                      key={templateId}
                      onClick={() => selectIndustryTemplate(industry.id, templateId)}
                      className="w-full text-left px-2 py-1 text-sm hover:bg-gray-100 rounded flex items-center gap-2"
                    >
                      {template && <template.icon className="h-3 w-3" />}
                      {template?.label}
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Generator */}
      <Card className="shadow-xl border-0">
        <CardHeader className="text-center">
          <CardTitle className="flex items-center justify-center gap-2 text-2xl">
            <Zap className="h-6 w-6 text-blue-600" />
            Instant QR Code Generator
          </CardTitle>
          <CardDescription>
            Choose a template and enter your information - QR code generates automatically!
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Template Selector */}
          <div className="space-y-2">
            <Label htmlFor="template-select">1. Choose QR Code Type</Label>
            <Select value={selectedTemplate} onValueChange={handleTemplateChange}>
              <SelectTrigger className="h-12">
                <SelectValue placeholder="Select what you want to create a QR code for..." />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(groupedTemplates).map(([category, templates]) => (
                  <div key={category}>
                    <div className="px-2 py-1 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                      {category}
                    </div>
                    {templates.map((template) => (
                      <SelectItem key={template.id} value={template.id}>
                        <div className="flex items-center gap-3 py-1">
                          <template.icon className="h-4 w-4 text-gray-500" />
                          <div>
                            <div className="font-medium">{template.label}</div>
                            <div className="text-xs text-gray-500">{template.description}</div>
                          </div>
                        </div>
                      </SelectItem>
                    ))}
                  </div>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Input Field */}
          {selectedTemplate && (
            <div className="space-y-2">
              <Label htmlFor="qr-input">2. Enter Your Information</Label>
              <Input
                id="qr-input"
                placeholder={currentTemplate?.placeholder}
                value={inputValue}
                onChange={(e) => handleInputChange(e.target.value)}
                className="h-12 text-lg"
              />
              {currentTemplate?.helpText && (
                <p className="text-sm text-blue-600 bg-blue-50 p-2 rounded">{currentTemplate.helpText}</p>
              )}
            </div>
          )}

          {/* Generate Button (for manual generation if needed) */}
          {selectedTemplate && inputValue && !generatedQR && (
            <Button onClick={generateQRCode} disabled={isGenerating} className="w-full h-12 text-lg">
              {isGenerating ? "Generating..." : "Generate QR Code"}
            </Button>
          )}
        </CardContent>
      </Card>

      {/* Generated QR Code */}
      {generatedQR && (
        <Card className="shadow-xl border-0">
          <CardHeader className="text-center">
            <CardTitle className="flex items-center justify-center gap-2">
              <QrCode className="h-5 w-5 text-green-600" />
              Your QR Code is Ready!
            </CardTitle>
            <CardDescription>
              {currentTemplate && (
                <div className="flex items-center justify-center gap-2 mt-2">
                  <currentTemplate.icon className="h-4 w-4" />
                  <span>{currentTemplate.label}</span>
                  <Badge variant="secondary">Generated</Badge>
                </div>
              )}
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-6">
            <div className="bg-white p-8 rounded-lg border-2 border-dashed border-gray-200 inline-block">
              <img src={generatedQR || "/placeholder.svg"} alt="Generated QR Code" className="w-64 h-64 mx-auto" />
            </div>

            <div className="space-y-4">
              <Button onClick={downloadQRCode} size="lg" className="w-full max-w-md">
                <Download className="h-4 w-4 mr-2" />
                Download High Quality PNG
              </Button>
              <p className="text-sm text-gray-600">Perfect for print and digital use • No watermarks • Free forever</p>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-wrap justify-center gap-2 pt-4 border-t">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSelectedTemplate("")
                  setInputValue("")
                  setGeneratedQR("")
                }}
              >
                Create Another QR Code
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setInputValue("")
                  setGeneratedQR("")
                }}
              >
                Change Information
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Help Section */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
        <CardContent className="pt-6">
          <div className="text-center space-y-4">
            <h3 className="font-semibold text-gray-900">💡 Pro Tips</h3>
            <div className="grid md:grid-cols-3 gap-4 text-sm text-gray-700">
              <div>
                <strong>For Reviews:</strong> Place QR codes near checkout or exit areas when customers are most
                satisfied
              </div>
              <div>
                <strong>For Menus:</strong> Use table tents or stickers on tables for easy scanning
              </div>
              <div>
                <strong>For WiFi:</strong> Display prominently at entrances or reception areas
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
