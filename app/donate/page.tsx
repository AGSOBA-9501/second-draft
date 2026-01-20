"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Progress } from "@/components/ui/progress"
import { Heart, GraduationCap, Building, Users, CheckCircle, CreditCard, Building2, Wallet } from "lucide-react"

const donationCauses = [
  {
    id: "scholarship",
    icon: GraduationCap,
    title: "Scholarship Fund",
    description: "Support outstanding students at AGS with educational scholarships covering tuition, books, and supplies.",
    raised: 2450000,
    goal: 5000000,
    currency: "NGN"
  },
  {
    id: "infrastructure",
    icon: Building,
    title: "School Infrastructure",
    description: "Contribute to improving facilities at our alma mater - classrooms, laboratories, and sports facilities.",
    raised: 1800000,
    goal: 10000000,
    currency: "NGN"
  },
  {
    id: "welfare",
    icon: Users,
    title: "Member Welfare",
    description: "Support members in need during difficult times - medical emergencies, bereavement, and other challenges.",
    raised: 950000,
    goal: 2000000,
    currency: "NGN"
  }
]

const predefinedAmounts = [5000, 10000, 25000, 50000, 100000]

export default function DonatePage() {
  const [selectedCause, setSelectedCause] = useState("scholarship")
  const [selectedAmount, setSelectedAmount] = useState<number | null>(10000)
  const [customAmount, setCustomAmount] = useState("")
  const [paymentMethod, setPaymentMethod] = useState("card")
  const [donorName, setDonorName] = useState("")
  const [donorEmail, setDonorEmail] = useState("")
  const [isAnonymous, setIsAnonymous] = useState(false)
  const [step, setStep] = useState(1)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 0
    }).format(amount)
  }

  const getProgress = (raised: number, goal: number) => {
    return Math.min((raised / goal) * 100, 100)
  }

  const handleAmountSelect = (amount: number) => {
    setSelectedAmount(amount)
    setCustomAmount("")
  }

  const handleCustomAmountChange = (value: string) => {
    setCustomAmount(value)
    setSelectedAmount(null)
  }

  const finalAmount = customAmount ? parseInt(customAmount, 10) : selectedAmount

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main>
        {/* Hero Section */}
        <section className="relative bg-primary py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl text-center">
              <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-gold/20 mb-6">
                <Heart className="h-8 w-8 text-gold" />
              </div>
              <p className="text-sm font-medium uppercase tracking-wider text-gold mb-3">Support Our Mission</p>
              <h1 className="font-serif text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl md:text-6xl">
                Make a Donation
              </h1>
              <p className="mt-6 text-lg text-primary-foreground/80">
                Your generous contribution helps us support current AGS students, maintain our school&apos;s legacy, 
                and assist members in need.
              </p>
            </div>
          </div>
        </section>

        {/* Donation Causes */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-4xl">
              <h2 className="font-serif text-2xl font-bold text-foreground text-center mb-8">Our Causes</h2>
              <div className="grid gap-6 md:grid-cols-3 mb-12">
                {donationCauses.map((cause) => (
                  <Card 
                    key={cause.id} 
                    className={`cursor-pointer transition-all hover:border-primary/50 ${
                      selectedCause === cause.id ? "border-primary ring-2 ring-primary/20" : ""
                    }`}
                    onClick={() => setSelectedCause(cause.id)}
                  >
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                          <cause.icon className="h-6 w-6" />
                        </div>
                        {selectedCause === cause.id && (
                          <CheckCircle className="h-5 w-5 text-primary" />
                        )}
                      </div>
                      <CardTitle className="font-serif text-lg">{cause.title}</CardTitle>
                      <CardDescription>{cause.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Raised</span>
                          <span className="font-medium">{formatCurrency(cause.raised)}</span>
                        </div>
                        <Progress value={getProgress(cause.raised, cause.goal)} className="h-2" />
                        <p className="text-xs text-muted-foreground text-right">
                          Goal: {formatCurrency(cause.goal)}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Donation Form */}
              <Card className="max-w-2xl mx-auto">
                <CardHeader>
                  <CardTitle className="font-serif text-2xl">Your Donation</CardTitle>
                  <CardDescription>
                    Select an amount and complete your donation
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {step === 1 && (
                    <>
                      {/* Amount Selection */}
                      <div className="space-y-4">
                        <Label className="text-base">Select Amount (NGN)</Label>
                        <div className="grid grid-cols-3 gap-3">
                          {predefinedAmounts.map((amount) => (
                            <Button
                              key={amount}
                              type="button"
                              variant={selectedAmount === amount ? "default" : "outline"}
                              onClick={() => handleAmountSelect(amount)}
                              className="h-12"
                            >
                              {formatCurrency(amount)}
                            </Button>
                          ))}
                          <div className="col-span-3">
                            <Input
                              type="number"
                              placeholder="Enter custom amount"
                              value={customAmount}
                              onChange={(e) => handleCustomAmountChange(e.target.value)}
                              className="h-12 text-center"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Donor Info */}
                      <div className="space-y-4 pt-4 border-t">
                        <div className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            id="anonymous"
                            checked={isAnonymous}
                            onChange={(e) => setIsAnonymous(e.target.checked)}
                            className="rounded border-input"
                          />
                          <Label htmlFor="anonymous" className="text-sm font-normal cursor-pointer">
                            Make this donation anonymous
                          </Label>
                        </div>

                        {!isAnonymous && (
                          <div className="grid gap-4 sm:grid-cols-2">
                            <div className="space-y-2">
                              <Label htmlFor="name">Full Name</Label>
                              <Input
                                id="name"
                                placeholder="Enter your name"
                                value={donorName}
                                onChange={(e) => setDonorName(e.target.value)}
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="email">Email Address</Label>
                              <Input
                                id="email"
                                type="email"
                                placeholder="Enter your email"
                                value={donorEmail}
                                onChange={(e) => setDonorEmail(e.target.value)}
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    </>
                  )}

                  {step === 2 && (
                    <div className="space-y-6">
                      {/* Payment Method */}
                      <div className="space-y-4">
                        <Label className="text-base">Payment Method</Label>
                        <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="grid gap-3">
                          <div className="flex items-center space-x-3 rounded-lg border p-4 cursor-pointer hover:bg-muted/50">
                            <RadioGroupItem value="card" id="card" />
                            <Label htmlFor="card" className="flex-1 cursor-pointer flex items-center gap-3">
                              <CreditCard className="h-5 w-5 text-muted-foreground" />
                              <div>
                                <p className="font-medium">Credit/Debit Card</p>
                                <p className="text-sm text-muted-foreground">Visa, Mastercard, Verve</p>
                              </div>
                            </Label>
                          </div>
                          <div className="flex items-center space-x-3 rounded-lg border p-4 cursor-pointer hover:bg-muted/50">
                            <RadioGroupItem value="transfer" id="transfer" />
                            <Label htmlFor="transfer" className="flex-1 cursor-pointer flex items-center gap-3">
                              <Building2 className="h-5 w-5 text-muted-foreground" />
                              <div>
                                <p className="font-medium">Bank Transfer</p>
                                <p className="text-sm text-muted-foreground">Direct bank transfer</p>
                              </div>
                            </Label>
                          </div>
                          <div className="flex items-center space-x-3 rounded-lg border p-4 cursor-pointer hover:bg-muted/50">
                            <RadioGroupItem value="wallet" id="wallet" />
                            <Label htmlFor="wallet" className="flex-1 cursor-pointer flex items-center gap-3">
                              <Wallet className="h-5 w-5 text-muted-foreground" />
                              <div>
                                <p className="font-medium">Mobile Wallet</p>
                                <p className="text-sm text-muted-foreground">Opay, PalmPay, etc.</p>
                              </div>
                            </Label>
                          </div>
                        </RadioGroup>
                      </div>

                      {paymentMethod === "transfer" && (
                        <Card className="bg-muted/50">
                          <CardContent className="p-4">
                            <h4 className="font-semibold mb-3">Bank Transfer Details</h4>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">Bank Name:</span>
                                <span className="font-medium">First Bank of Nigeria</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">Account Name:</span>
                                <span className="font-medium">AGSOBA Set 9501</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">Account Number:</span>
                                <span className="font-medium">3012345678</span>
                              </div>
                            </div>
                            <p className="text-xs text-muted-foreground mt-3">
                              After transfer, please send proof of payment to treasurer@agsoba9501.org
                            </p>
                          </CardContent>
                        </Card>
                      )}

                      {/* Summary */}
                      <div className="rounded-lg border p-4 bg-muted/50">
                        <h4 className="font-semibold mb-3">Donation Summary</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Cause:</span>
                            <span className="font-medium">
                              {donationCauses.find(c => c.id === selectedCause)?.title}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Amount:</span>
                            <span className="font-medium">{formatCurrency(finalAmount || 0)}</span>
                          </div>
                          {!isAnonymous && donorName && (
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Donor:</span>
                              <span className="font-medium">{donorName}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
                <CardFooter className="flex gap-3">
                  {step === 2 && (
                    <Button variant="outline" onClick={() => setStep(1)}>
                      Back
                    </Button>
                  )}
                  <Button 
                    className="flex-1"
                    onClick={() => step === 1 ? setStep(2) : alert("Payment integration would be implemented here")}
                    disabled={!finalAmount || finalAmount < 100}
                  >
                    {step === 1 ? "Continue" : `Donate ${formatCurrency(finalAmount || 0)}`}
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        </section>

        {/* Impact Section */}
        <section className="py-12 md:py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-4">Your Impact</h2>
              <p className="text-muted-foreground mb-8">
                Every donation makes a difference. Here&apos;s what your contribution can achieve:
              </p>
              <div className="grid gap-4 sm:grid-cols-3">
                <Card>
                  <CardContent className="p-6 text-center">
                    <p className="text-3xl font-bold text-primary font-serif">{formatCurrency(10000)}</p>
                    <p className="text-sm text-muted-foreground mt-2">Sponsors books for 5 students</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6 text-center">
                    <p className="text-3xl font-bold text-primary font-serif">{formatCurrency(50000)}</p>
                    <p className="text-sm text-muted-foreground mt-2">One term school fees scholarship</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6 text-center">
                    <p className="text-3xl font-bold text-primary font-serif">{formatCurrency(200000)}</p>
                    <p className="text-sm text-muted-foreground mt-2">Full year scholarship for one student</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
