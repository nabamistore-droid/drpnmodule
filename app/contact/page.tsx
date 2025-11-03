"use client"

import type React from "react"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Mail, Phone, MapPin, Send } from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    formation: "",
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const formations = [
    "Caravane Coding Pour Tous",
    "Africa Code Week",
    "First Lego League",
    "First Tech League",
    "Autre",
  ]

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      console.log("Form submitted:", formData)

      // Store in localStorage for demo (in production, use proper backend)
      const existingMessages = JSON.parse(localStorage.getItem("contactMessages") || "[]")
      existingMessages.push({
        ...formData,
        id: Date.now(),
        timestamp: new Date().toISOString(),
      })
      localStorage.setItem("contactMessages", JSON.stringify(existingMessages))

      setSubmitted(true)
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
        formation: "",
      })

      // Reset success message after 5 seconds
      setTimeout(() => setSubmitted(false), 5000)
    } catch (err) {
      setError("Une erreur est survenue. Veuillez réessayer.")
    } finally {
      setLoading(false)
    }
  }

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "contact@drpn.org",
      href: "mailto:contact@drpn.org",
    },
    {
      icon: Phone,
      title: "Téléphone",
      value: "+212 XXXX XXXX",
      href: "tel:+212XXXXXXXX",
    },
    {
      icon: MapPin,
      title: "Adresse",
      value: "Rabat, Maroc",
      href: "#",
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-gradient-to-br from-slate-50 to-slate-100">
        {/* Hero Section */}
        <section className="mx-auto max-w-6xl px-4 py-16 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Contactez-Nous</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Avez des questions? Nous serions ravis de vous aider. Remplissez le formulaire ci-dessous.
          </p>
        </section>

        {/* Contact Info Cards */}
        <section className="mx-auto max-w-6xl px-4 pb-12">
          <div className="grid md:grid-cols-3 gap-6">
            {contactInfo.map((info, idx) => {
              const Icon = info.icon
              return (
                <Card key={idx} className="p-6 border-slate-200 bg-white text-center">
                  <div className="flex justify-center mb-4">
                    <div className="p-3 bg-blue-100 rounded-lg">
                      <Icon className="w-6 h-6 text-blue-600" />
                    </div>
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-2">{info.title}</h3>
                  <a href={info.href} className="text-slate-600 hover:text-blue-600 transition-colors">
                    {info.value}
                  </a>
                </Card>
              )
            })}
          </div>
        </section>

        {/* Contact Form */}
        <section className="mx-auto max-w-2xl px-4 pb-16">
          <Card className="p-8 border-slate-200 bg-white">
            {submitted && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-700">
                <p className="font-semibold">Merci pour votre message!</p>
                <p className="text-sm mt-1">Nous vous répondrons dans les 24 heures.</p>
              </div>
            )}

            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                <p>{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Name */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Nom Complet *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Jean Dupont"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                    required
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="jean@example.com"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Phone */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Téléphone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+212 XXXX XXXX"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                {/* Formation */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Formation d'intérêt</label>
                  <select
                    name="formation"
                    value={formData.formation}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  >
                    <option value="">Sélectionnez une formation</option>
                    {formations.map((f) => (
                      <option key={f} value={f}>
                        {f}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Subject */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Sujet *</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Comment pouvons-nous vous aider?"
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  required
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Message *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Votre message..."
                  rows={6}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 resize-none"
                  required
                />
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                {loading ? "Envoi en cours..." : "Envoyer le Message"}
              </Button>

              <p className="text-xs text-slate-500 text-center">Nous vous répondrons dès que possible.</p>
            </form>
          </Card>
        </section>

        {/* FAQ Section */}
        <section className="mx-auto max-w-6xl px-4 pb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">Questions Fréquentes</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                q: "Quand les formations commencent-elles?",
                a: "Les formations commencent selon un calendrier régulier. Contactez-nous pour connaître les dates exactes.",
              },
              {
                q: "Quel est le coût des formations?",
                a: "Les tarifs varient selon la formation. Nous proposons également des tarifs réduits pour les groupes.",
              },
              {
                q: "Y a-t-il des prérequis?",
                a: "Certaines formations ont des prérequis. Consultez la description de chaque formation pour plus de détails.",
              },
              {
                q: "Comment m'inscrire?",
                a: "Remplissez le formulaire de contact avec vos informations et nous vous enverrons les détails d'inscription.",
              },
            ].map((faq, idx) => (
              <Card key={idx} className="p-6 border-slate-200 bg-white">
                <h3 className="font-semibold text-slate-900 mb-2">{faq.q}</h3>
                <p className="text-slate-600 text-sm">{faq.a}</p>
              </Card>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
