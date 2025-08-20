"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function LoginPage() {
  const [step, setStep] = useState<"email" | "pin">("email");
  const [email, setEmail] = useState("");
  const [pin, setPin] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsLoading(false);
    setStep("pin");
  };

  const handlePinSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pin) return;

    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // For demo purposes, any 4-digit PIN works
    if (pin.length === 4) {
      router.push("/dashboard");
    } else {
      alert("Please enter a valid 4-digit PIN");
    }
    setIsLoading(false);
  };

  const handleResendPin = async () => {
    setIsLoading(true);
    // Simulate resend
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsLoading(false);
    alert("PIN resent to your email");
  };

  return (
    <Card className="bg-slate-800 border-slate-700 text-white">
      <CardHeader className="text-center">
        <div className="flex justify-center mb-4">
          <div className="h-12 w-12 rounded bg-amber-500 flex items-center justify-center">
            <span className="text-xl font-bold text-slate-900">F</span>
          </div>
        </div>
        <CardTitle className="text-2xl">Welcome to Foltrigg.ai</CardTitle>
        <CardDescription className="text-slate-300">
          {step === "email" 
            ? "Enter your email address to sign in" 
            : "Enter the PIN sent to your email"
          }
        </CardDescription>
      </CardHeader>
      <CardContent>
        {step === "email" ? (
          <form onSubmit={handleEmailSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
              />
            </div>
            <Button 
              type="submit" 
              className="w-full bg-amber-500 hover:bg-amber-600 text-slate-900 font-medium"
              disabled={isLoading}
            >
              {isLoading ? "Sending..." : "Send PIN"}
            </Button>
          </form>
        ) : (
          <form onSubmit={handlePinSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="pin">PIN Code</Label>
              <Input
                id="pin"
                type="text"
                value={pin}
                onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 4))}
                placeholder="Enter 4-digit PIN"
                maxLength={4}
                required
                className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400 text-center text-lg tracking-widest"
              />
            </div>
            <div className="text-center text-sm text-slate-300">
              PIN sent to {email}
            </div>
            <Button 
              type="submit" 
              className="w-full bg-amber-500 hover:bg-amber-600 text-slate-900 font-medium"
              disabled={isLoading}
            >
              {isLoading ? "Signing In..." : "Sign In"}
            </Button>
            <Button
              type="button"
              variant="ghost"
              className="w-full text-slate-300 hover:text-white"
              onClick={handleResendPin}
              disabled={isLoading}
            >
              Resend PIN
            </Button>
            <Button
              type="button"
              variant="ghost"
              className="w-full text-slate-300 hover:text-white"
              onClick={() => setStep("email")}
            >
              ← Back to Email
            </Button>
          </form>
        )}
      </CardContent>
    </Card>
  );
}