"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Download, Star, Menu, Globe, Smartphone, QrCodeIcon, Mail } from "lucide-react"

export default function QRCodeGenerator() {
  const [qrCodeType, setQrCodeType] = useState("url")
  const [qrData, setQrData] = useState("")
  const [generatedQR, setGeneratedQR] = useState("")
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const generateQRCode = async () => {
    if (!qrData.trim()) return

    let finalData = qrData

    // Format data based on type
    switch (qrCodeType) {
      case "google-review":
      case "yelp-review":
      case "tripadvisor-review":
      case "facebook-review":
        // Just use the URL as provided for all review platforms
        finalData = qrData
        break
      case "email":
        if (!qrData.startsWith("mailto:")) {
          finalData = `mailto:${qrData}`
        }
        break
      case "phone":
        if (!qrData.startsWith("tel:")) {
          finalData = `tel:${qrData}`
        }
        break
      case "sms":
        if (!qrData.startsWith("sms:")) {
          finalData = `sms:${qrData}`
        }
        break
      case "wifi":
        // WiFi format: WIFI:T:WPA;S:NetworkName;P:Password;H:false;
        const [ssid, password, security] = qrData.split(",")
        finalData = `WIFI:T:${security || "WPA"};S:${ssid};P:${password};H:false;`
        break
    }

    // Generate QR code using a simple API (in a real app, you'd use a proper QR library)
    const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(finalData)}`
    setGeneratedQR(qrCodeUrl)
  }

  const downloadQRCode = async () => {
    if (!generatedQR) return

    try {
      const response = await fetch(generatedQR)
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `qr-code-${qrCodeType}.png`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      window.URL.revokeObjectURL(url)
    } catch (error) {
      console.error("Download failed:", error)
    }
  }

  const qrTypes = [
    { value: "url", label: "Website URL", icon: Globe, placeholder: "https://example.com" },
    {
      value: "google-review",
      label: "Google Review",
      icon: Star,
      placeholder: "https://maps.google.com/your-business-url",
    },
    {
      value: "yelp-review",
      label: "Yelp Review",
      icon: Star,
      placeholder: "https://www.yelp.com/biz/your-business-name",
    },
    {
      value: "tripadvisor-review",
      label: "TripAdvisor Review",
      icon: Star,
      placeholder: "https://www.tripadvisor.com/Restaurant_Review-your-business",
    },
    {
      value: "facebook-review",
      label: "Facebook Review",
      icon: Star,
      placeholder: "https://www.facebook.com/your-business-page",
    },
    { value: "menu", label: "Restaurant Menu", icon: Menu, placeholder: "https://your-menu-url.com" },
    { value: "app-deeplink", label: "App Deep Link", icon: Smartphone, placeholder: "myapp://page/content" },
    { value: "text", label: "Plain Text", icon: QrCodeIcon, placeholder: "Enter any text" },
    { value: "email", label: "Email", icon: Mail, placeholder: "contact@example.com" },
    { value: "phone", label: "Phone", icon: QrCodeIcon, placeholder: "+1234567890" },
    { value: "sms", label: "SMS", icon: QrCodeIcon, placeholder: "+1234567890" },
    { value: "wifi", label: "WiFi", icon: QrCodeIcon, placeholder: "NetworkName,Password,WPA" },
  ]

  const currentType = qrTypes.find((type) => type.value === qrCodeType)

  return (
    <div className="grid lg:grid-cols-2 gap-8 items-start">
      {/* Generator Form */}
      <Card className="shadow-xl border-0">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-2xl">
            {currentType?.icon && <currentType.icon className="h-6 w-6 text-blue-600" />}
            QR Code Generator
          </CardTitle>
          <CardDescription>
            Select the type of QR code you want to create and enter the required information
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="qr-type">QR Code Type</Label>
            <Select value={qrCodeType} onValueChange={setQrCodeType}>
              <SelectTrigger>
                <SelectValue placeholder="Select QR code type" />
              </SelectTrigger>
              <SelectContent>
                {qrTypes.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    <div className="flex items-center gap-2">
                      <type.icon className="h-4 w-4" />
                      {type.label}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="qr-data">
              {qrCodeType === "google-review" && "Google Maps Business URL"}
              {qrCodeType === "yelp-review" && "Yelp Business Page URL"}
              {qrCodeType === "tripadvisor-review" && "TripAdvisor Business Page URL"}
              {qrCodeType === "facebook-review" && "Facebook Business Page URL"}
              {qrCodeType === "url" && "Website URL"}
              {qrCodeType === "menu" && "Menu URL"}
              {qrCodeType === "app-deeplink" && "App Deep Link URL"}
              {qrCodeType === "text" && "Text Content"}
              {qrCodeType === "email" && "Email Address"}
              {qrCodeType === "phone" && "Phone Number"}
              {qrCodeType === "sms" && "Phone Number"}
              {qrCodeType === "wifi" && "WiFi Details (SSID,Password,Security)"}
            </Label>
            {qrCodeType === "text" ? (
              <Textarea
                id="qr-data"
                placeholder={currentType?.placeholder}
                value={qrData}
                onChange={(e) => setQrData(e.target.value)}
                rows={4}
              />
            ) : (
              <Input
                id="qr-data"
                placeholder={currentType?.placeholder}
                value={qrData}
                onChange={(e) => setQrData(e.target.value)}
              />
            )}
          </div>

          {qrCodeType === "google-review" && (
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm text-blue-800">
                <strong>How to get your Google Maps URL:</strong> Search for your business on Google Maps, click on your
                business listing, then copy the URL from your browser's address bar.
              </p>
            </div>
          )}

          {qrCodeType === "yelp-review" && (
            <div className="bg-red-50 p-4 rounded-lg">
              <p className="text-sm text-red-800">
                <strong>How to get your Yelp URL:</strong> Go to Yelp.com, search for your business, click on your
                business page, then copy the URL from your browser's address bar.
              </p>
            </div>
          )}

          {qrCodeType === "tripadvisor-review" && (
            <div className="bg-green-50 p-4 rounded-lg">
              <p className="text-sm text-green-800">
                <strong>How to get your TripAdvisor URL:</strong> Search for your business on TripAdvisor, go to your
                business page, then copy the URL from your browser's address bar.
              </p>
            </div>
          )}

          {qrCodeType === "facebook-review" && (
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm text-blue-800">
                <strong>How to get your Facebook URL:</strong> Go to your Facebook business page, click on "Reviews"
                tab, then copy the URL from your browser's address bar.
              </p>
            </div>
          )}

          {qrCodeType === "wifi" && (
            <div className="bg-green-50 p-4 rounded-lg">
              <p className="text-sm text-green-800">
                <strong>Format:</strong> Enter as NetworkName,Password,Security (e.g., "MyWiFi,password123,WPA")
              </p>
            </div>
          )}

          <Button onClick={generateQRCode} className="w-full" size="lg" disabled={!qrData.trim()}>
            Generate QR Code
          </Button>
        </CardContent>
      </Card>

      {/* QR Code Display */}
      <Card className="shadow-xl border-0">
        <CardHeader>
          <CardTitle>Your QR Code</CardTitle>
          <CardDescription>
            {generatedQR ? "Your QR code is ready! Click download to save it." : "Generate a QR code to see it here"}
          </CardDescription>
        </CardHeader>
        <CardContent className="text-center space-y-6">
          {generatedQR ? (
            <>
              <div className="bg-white p-8 rounded-lg border-2 border-dashed border-gray-200 inline-block">
                <img src={generatedQR || "/placeholder.svg"} alt="Generated QR Code" className="w-64 h-64 mx-auto" />
              </div>
              <div className="space-y-4">
                <Button onClick={downloadQRCode} size="lg" className="w-full">
                  <Download className="h-4 w-4 mr-2" />
                  Download QR Code (PNG)
                </Button>
                <p className="text-sm text-gray-600">High resolution PNG format, perfect for print and digital use</p>
              </div>
            </>
          ) : (
            <div className="bg-gray-50 p-16 rounded-lg border-2 border-dashed border-gray-200">
              <QrCodeIcon className="h-24 w-24 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">Your QR code will appear here</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
