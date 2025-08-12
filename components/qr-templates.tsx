"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Utensils,
  Building,
  ShoppingBag,
  Stethoscope,
  Home,
  Calendar,
  Star,
  Menu,
  Globe,
  Wifi,
  Phone,
  Mail,
  QrCode,
  ArrowRight,
} from "lucide-react"

interface Template {
  id: string
  name: string
  description: string
  icon: any
  color: string
  bgColor: string
  qrTypes: {
    type: string
    label: string
    icon: any
    priority: "high" | "medium" | "low"
    description: string
  }[]
}

const templates: Template[] = [
  {
    id: "restaurant",
    name: "Restaurant & Food",
    description: "Perfect for restaurants, cafes, bars, and food businesses",
    icon: Utensils,
    color: "text-orange-600",
    bgColor: "bg-orange-50 border-orange-200",
    qrTypes: [
      {
        type: "menu",
        label: "Digital Menu",
        icon: Menu,
        priority: "high",
        description: "Contactless menu access for customers",
      },
      {
        type: "google-review",
        label: "Google Reviews",
        icon: Star,
        priority: "high",
        description: "Boost your Google Business rating",
      },
      {
        type: "yelp-review",
        label: "Yelp Reviews",
        icon: Star,
        priority: "high",
        description: "Increase Yelp visibility and reviews",
      },
      {
        type: "tripadvisor-review",
        label: "TripAdvisor Reviews",
        icon: Star,
        priority: "medium",
        description: "Great for tourist areas and fine dining",
      },
      {
        type: "wifi",
        label: "WiFi Access",
        icon: Wifi,
        priority: "medium",
        description: "Easy WiFi connection for guests",
      },
    ],
  },
  {
    id: "hotel",
    name: "Hotels & Hospitality",
    description: "Ideal for hotels, B&Bs, resorts, and accommodation",
    icon: Building,
    color: "text-blue-600",
    bgColor: "bg-blue-50 border-blue-200",
    qrTypes: [
      {
        type: "tripadvisor-review",
        label: "TripAdvisor Reviews",
        icon: Star,
        priority: "high",
        description: "Essential for hospitality businesses",
      },
      {
        type: "google-review",
        label: "Google Reviews",
        icon: Star,
        priority: "high",
        description: "Improve local search ranking",
      },
      {
        type: "wifi",
        label: "Guest WiFi",
        icon: Wifi,
        priority: "high",
        description: "Seamless WiFi access for guests",
      },
      {
        type: "url",
        label: "Hotel Website",
        icon: Globe,
        priority: "medium",
        description: "Direct booking and information",
      },
      {
        type: "phone",
        label: "Concierge Phone",
        icon: Phone,
        priority: "medium",
        description: "Quick access to hotel services",
      },
    ],
  },
  {
    id: "retail",
    name: "Retail & Shopping",
    description: "Great for stores, boutiques, and retail businesses",
    icon: ShoppingBag,
    color: "text-purple-600",
    bgColor: "bg-purple-50 border-purple-200",
    qrTypes: [
      {
        type: "google-review",
        label: "Google Reviews",
        icon: Star,
        priority: "high",
        description: "Build trust with customer reviews",
      },
      {
        type: "facebook-review",
        label: "Facebook Reviews",
        icon: Star,
        priority: "high",
        description: "Social proof for your business",
      },
      {
        type: "url",
        label: "Online Store",
        icon: Globe,
        priority: "high",
        description: "Drive traffic to your website",
      },
      {
        type: "text",
        label: "Product Catalog",
        icon: QrCode,
        priority: "medium",
        description: "Link to digital product catalogs",
      },
      {
        type: "wifi",
        label: "Store WiFi",
        icon: Wifi,
        priority: "low",
        description: "Customer WiFi access",
      },
    ],
  },
  {
    id: "healthcare",
    name: "Healthcare & Medical",
    description: "Perfect for clinics, doctors, and healthcare providers",
    icon: Stethoscope,
    color: "text-green-600",
    bgColor: "bg-green-50 border-green-200",
    qrTypes: [
      {
        type: "google-review",
        label: "Google Reviews",
        icon: Star,
        priority: "high",
        description: "Build patient trust and credibility",
      },
      {
        type: "url",
        label: "Practice Website",
        icon: Globe,
        priority: "high",
        description: "Patient information and services",
      },
      {
        type: "phone",
        label: "Appointment Line",
        icon: Phone,
        priority: "high",
        description: "Easy appointment booking",
      },
      {
        type: "email",
        label: "Contact Email",
        icon: Mail,
        priority: "medium",
        description: "Patient inquiries and communication",
      },
    ],
  },
  {
    id: "realestate",
    name: "Real Estate",
    description: "For realtors, property managers, and real estate agencies",
    icon: Home,
    color: "text-indigo-600",
    bgColor: "bg-indigo-50 border-indigo-200",
    qrTypes: [
      {
        type: "url",
        label: "Property Listing",
        icon: Globe,
        priority: "high",
        description: "Virtual tours and property details",
      },
      {
        type: "phone",
        label: "Agent Phone",
        icon: Phone,
        priority: "high",
        description: "Direct contact with agent",
      },
      {
        type: "email",
        label: "Agent Email",
        icon: Mail,
        priority: "high",
        description: "Property inquiries and information",
      },
      {
        type: "google-review",
        label: "Google Reviews",
        icon: Star,
        priority: "medium",
        description: "Build agent credibility",
      },
    ],
  },
  {
    id: "events",
    name: "Events & Weddings",
    description: "Perfect for event planners, weddings, and special occasions",
    icon: Calendar,
    color: "text-pink-600",
    bgColor: "bg-pink-50 border-pink-200",
    qrTypes: [
      {
        type: "url",
        label: "Event Website",
        icon: Globe,
        priority: "high",
        description: "Event details and RSVP",
      },
      {
        type: "phone",
        label: "Event Coordinator",
        icon: Phone,
        priority: "high",
        description: "Quick contact for event questions",
      },
      {
        type: "wifi",
        label: "Event WiFi",
        icon: Wifi,
        priority: "medium",
        description: "Guest WiFi access",
      },
      {
        type: "google-review",
        label: "Google Reviews",
        icon: Star,
        priority: "medium",
        description: "Build event planning reputation",
      },
    ],
  },
]

interface QRTemplatesProps {
  onSelectTemplate: (template: Template) => void
}

export default function QRTemplates({ onSelectTemplate }: QRTemplatesProps) {
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null)

  const handleSelectTemplate = (template: Template) => {
    setSelectedTemplate(template.id)
    onSelectTemplate(template)
  }

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Industry Templates</h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Choose a pre-designed template for your industry. Each template includes the most important QR codes for your
          business type.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {templates.map((template) => (
          <Card
            key={template.id}
            className={`cursor-pointer transition-all hover:shadow-lg border-2 ${
              selectedTemplate === template.id ? template.bgColor : "border-gray-200 hover:border-gray-300"
            }`}
            onClick={() => handleSelectTemplate(template)}
          >
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className={`p-2 rounded-lg ${template.bgColor}`}>
                  <template.icon className={`h-6 w-6 ${template.color}`} />
                </div>
                <div>
                  <CardTitle className="text-lg">{template.name}</CardTitle>
                  {selectedTemplate === template.id && (
                    <Badge variant="secondary" className="mt-1">
                      Selected
                    </Badge>
                  )}
                </div>
              </div>
              <CardDescription>{template.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <h4 className="font-semibold text-sm text-gray-700 mb-2">Included QR Codes:</h4>
                {template.qrTypes.map((qrType) => (
                  <div key={qrType.type} className="flex items-center gap-2">
                    <qrType.icon className="h-4 w-4 text-gray-500" />
                    <span className="text-sm font-medium">{qrType.label}</span>
                    <Badge variant={qrType.priority === "high" ? "default" : "secondary"} className="text-xs">
                      {qrType.priority}
                    </Badge>
                  </div>
                ))}
              </div>

              <Button className="w-full mt-4" variant={selectedTemplate === template.id ? "default" : "outline"}>
                {selectedTemplate === template.id ? "Template Selected" : "Use This Template"}
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {selectedTemplate && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <div className="flex items-center gap-2 mb-3">
            <QrCode className="h-5 w-5 text-blue-600" />
            <h3 className="font-semibold text-blue-900">Template Selected!</h3>
          </div>
          <p className="text-blue-800 mb-4">
            Great choice! Your selected template will help you create the most important QR codes for your business.
            Scroll down to start generating your QR codes.
          </p>
          <Button variant="outline" onClick={() => setSelectedTemplate(null)}>
            Choose Different Template
          </Button>
        </div>
      )}
    </div>
  )
}
