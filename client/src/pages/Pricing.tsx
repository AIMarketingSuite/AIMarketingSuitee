import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";
import PayPalButton from "@/components/PayPalButton";
import { useAuth } from "@/hooks/useAuth";
import { useState } from "react";

export default function Pricing() {
  const { isAuthenticated } = useAuth();
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const plans = [
    {
      id: "starter",
      name: "Starter",
      price: 29,
      description: "Perfect for small businesses getting started with marketing automation.",
      features: [
        "Up to 1,000 contacts",
        "5 automated campaigns",
        "Basic analytics",
        "Email support",
      ],
      popular: false,
    },
    {
      id: "professional",
      name: "Professional",
      price: 79,
      description: "Ideal for growing businesses that need advanced automation features.",
      features: [
        "Up to 10,000 contacts",
        "Unlimited campaigns",
        "Advanced analytics & AI insights",
        "A/B testing",
        "Priority support",
      ],
      popular: true,
    },
    {
      id: "enterprise",
      name: "Enterprise",
      price: 199,
      description: "For large organizations requiring custom solutions and dedicated support.",
      features: [
        "Unlimited contacts",
        "Advanced AI features",
        "Custom integrations",
        "Dedicated account manager",
        "24/7 phone support",
      ],
      popular: false,
    },
  ];

  const faqs = [
    {
      question: "Can I change my plan anytime?",
      answer: "Yes, you can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle.",
    },
    {
      question: "Is there a free trial?",
      answer: "We offer a 14-day free trial for all plans. No credit card required to get started.",
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards and PayPal. All payments are processed securely.",
    },
  ];

  const handlePlanSelection = (planId: string, price: number) => {
    if (!isAuthenticated) {
      window.location.href = '/api/login';
      return;
    }
    setSelectedPlan(planId);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4" data-testid="text-pricing-title">
              Simple, Transparent Pricing
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose the plan that fits your business needs. All plans include our core AI features with no hidden fees.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan) => (
              <Card
                key={plan.id}
                className={`relative ${
                  plan.popular
                    ? "border-2 border-primary shadow-lg"
                    : "border border-gray-200 shadow"
                }`}
                data-testid={`card-plan-${plan.id}`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-primary text-white">Most Popular</Badge>
                  </div>
                )}
                
                <CardHeader className="text-center pb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4" data-testid={`text-plan-name-${plan.id}`}>
                    {plan.name}
                  </h3>
                  <div className="mb-6">
                    <span className="text-4xl font-bold text-primary" data-testid={`text-plan-price-${plan.id}`}>
                      ${plan.price}
                    </span>
                    <span className="text-gray-600">/month</span>
                  </div>
                  <p className="text-gray-600 mb-8" data-testid={`text-plan-description-${plan.id}`}>
                    {plan.description}
                  </p>
                </CardHeader>
                
                <CardContent>
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-center" data-testid={`text-plan-feature-${plan.id}-${index}`}>
                        <Check className="w-5 h-5 text-green-500 mr-3" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  {selectedPlan === plan.id ? (
                    <div data-testid={`paypal-button-${plan.id}`}>
                      <PayPalButton 
                        amount={plan.price.toString()} 
                        currency="USD" 
                        intent="subscription" 
                      />
                    </div>
                  ) : (
                    <Button
                      className={`w-full ${
                        plan.popular
                          ? "bg-primary hover:bg-primary/90"
                          : "bg-gray-900 hover:bg-gray-800"
                      }`}
                      onClick={() => handlePlanSelection(plan.id, plan.price)}
                      data-testid={`button-select-${plan.id}`}
                    >
                      Choose {plan.name}
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {/* FAQ Section */}
          <div className="mt-20 max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center" data-testid="text-faq-title">
              Frequently Asked Questions
            </h3>
            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-6" data-testid={`faq-${index}`}>
                  <h4 className="font-semibold text-gray-900 mb-2" data-testid={`text-faq-question-${index}`}>
                    {faq.question}
                  </h4>
                  <p className="text-gray-600" data-testid={`text-faq-answer-${index}`}>
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
