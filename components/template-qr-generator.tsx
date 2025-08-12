"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Download } from "lucide-react"

interface TemplateQRGeneratorProps {
  template: {
    id: string
    name: string
    qrTypes: {
      type: string
      label: string
      icon: any
      priority: "high" | "medium" | "low"
      description: string
    }[]
  }
}

export default function TemplateQRGenerator({ template }: TemplateQRGeneratorProps) {
  const [qrData, setQrData] = useState<Record<string, string>>({})
  const [generatedQRs, setGeneratedQRs] = useState<Record<string, string>>({})

  const updateQRData = (type: string, value: string) => {
    setQrData((prev) => ({ ...prev, [type]: value }))
  }

  const generateQRCode = async (type: string, data: string) => {
    if (!data.trim()) return

    let finalData = data

    // Format data based on type
    switch (type) {
      case "email":
        if (!data.startsWith("mailto:")) {
          finalData = `mailto:${data}`
        }
        break
      case "phone":
        if (!data.startsWith("tel:")) {
          finalData = `tel:${data}`
        }
        break
      case "wifi":
        const [ssid, password, security] = data.split(",")
        finalData = `WIFI:T:${security || "WPA"};S:${ssid};P:${password};H:false;`
        break
    }

    const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(finalData)}`
    setGeneratedQRs((prev) => ({ ...prev, [type]: qrCodeUrl }))
  }

  const downloadQRCode = async (type: string, url: string) => {
    try {
      const response = await fetch(url)
      const blob = await response.blob()
      const downloadUrl = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = downloadUrl
      a.download = `${template.name.toLowerCase().replace(/\s+/g, "-")}-${type}-qr.png`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      window.URL.revokeObjectURL(downloadUrl)
    } catch (error) {
      console.error("Download failed:", error)
    }
  }

  const getPlaceholder = (type: string) => {
    const placeholders: Record<string, string> = {
      url: "https://your-website.com",
      "google-review": "https://maps.google.com/your-business",
      "yelp-review": "https://www.yelp.com/biz/your-business",
      "tripadvisor-review": "https://www.tripadvisor.com/Restaurant_Review-your-business",
      "facebook-review": "https://www.facebook.com/your-business-page",
      menu: "https://your-menu-url.com",
      email: "contact@yourbusiness.com",
      phone: "+1234567890",
      wifi: "NetworkName,Password,WPA",
      text: "Your business information",
    }
    return placeholders[type] || "Enter your information"
  }

  const getHelpText = (type: string) => {
    const helpTexts: Record<string, string> = {
      "google-review": "Copy your Google Maps business URL",
      "yelp-review": "Copy your Yelp business page URL",
      "tripadvisor-review": "Copy your TripAdvisor business page URL",
      "facebook-review": "Copy your Facebook business page URL",
      wifi: "Format: NetworkName,Password,Security (e.g., MyWiFi,password123,WPA)",
      menu: "Link to your digital menu or PDF",
      phone: "Include country code for international numbers",
      email: "Your business contact email",
    }
    return helpTexts[type]
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Generate QR Codes for {template.name}</h3>
        <p className="text-gray-600">Fill in your business information to generate professional QR codes</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {template.qrTypes.map((qrType) => (
          <Card key={qrType.type} className="border-0 shadow-lg">
            <CardHeader>
              <div className="flex items-center gap-3">
                <qrType.icon className="h-5 w-5 text-blue-600" />
                <div>
                  <CardTitle className="text-lg flex items-center gap-2">
                    {qrType.label}
                    <Badge variant={qrType.priority === "high" ? "default" : "secondary"} className="text-xs">
                      {qrType.priority}
                    </Badge>
                  </CardTitle>
                  <CardDescription>{qrType.description}</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor={qrType.type}>Enter Information</Label>
                <Input
                  id={qrType.type}
                  placeholder={getPlaceholder(qrType.type)}
                  value={qrData[qrType.type] || ""}
                  onChange={(e) => updateQRData(qrType.type, e.target.value)}
                />
                {getHelpText(qrType.type) && <p className="text-xs text-gray-500">{getHelpText(qrType.type)}</p>}
              </div>

              <Button
                onClick={() => generateQRCode(qrType.type, qrData[qrType.type] || "")}
                disabled={!qrData[qrType.type]?.trim()}
                className="w-full"
              >
                Generate QR Code
              </Button>

              {generatedQRs[qrType.type] && (
                <div className="text-center space-y-3">
                  <div className="bg-white p-4 rounded-lg border-2 border-dashed border-gray-200 inline-block">
                    <img
                      src={generatedQRs[qrType.type] || "/placeholder.svg"}
                      alt={`${qrType.label} QR Code`}
                      className="w-32 h-32 mx-auto"
                    />
                  </div>
                  <Button
                    onClick={() => downloadQRCode(qrType.type, generatedQRs[qrType.type])}
                    variant="outline"
                    size="sm"
                    className="w-full"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download PNG
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="bg-green-50 border border-green-200 rounded-lg p-6">
        <h4 className="font-semibold text-green-900 mb-2">💡 Pro Tips for {template.name}</h4>
        <ul className="text-green-800 text-sm space-y-1">
          {template.id === "restaurant" && (
            <>
              <li>• Place menu QR codes on tables for contactless ordering</li>
              <li>• Display review QR codes near the exit to capture happy customers</li>
              <li>• Include WiFi QR codes on receipts or table tents</li>
            </>
          )}
          {template.id === "hotel" && (
            <>
              <li>• Place WiFi QR codes in guest rooms and common areas</li>
              <li>• Display review QR codes at checkout for satisfied guests</li>
              <li>• Include website QR codes on business cards and brochures</li>
            </>
          )}
          {template.id === "retail" && (
            <>
              <li>• Place review QR codes near the checkout counter</li>
              <li>• Include website QR codes on product packaging</li>
              <li>• Display catalog QR codes for extended product information</li>
            </>
          )}
          {template.id === "healthcare" && (
            <>
              <li>• Display review QR codes in waiting areas</li>
              <li>• Include contact QR codes on appointment cards</li>
              <li>• Place website QR codes with patient information</li>
            </>
          )}
          {template.id === "realestate" && (
            <>
              <li>• Place property QR codes on yard signs and flyers</li>
              <li>• Include contact QR codes on business cards</li>
              <li>• Display review QR codes to build agent credibility</li>
            </>
          )}
          {template.id === "events" && (
            <>
              <li>• Include event website QR codes on invitations</li>
              <li>• Display WiFi QR codes at venue entrances</li>
              <li>• Place contact QR codes for event coordination</li>
            </>
          )}
        </ul>
      </div>
    </div>
  )
}
