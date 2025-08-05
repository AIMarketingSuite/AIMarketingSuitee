import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import { Zap, BarChart3, Users, Mail, TrendingUp, Target } from "lucide-react";

export default function Landing() {
  const benefits = [
    {
      icon: Zap,
      title: "Automated Campaigns",
      description: "Create and deploy intelligent marketing campaigns that adapt to customer behavior in real-time.",
    },
    {
      icon: BarChart3,
      title: "Advanced Analytics",
      description: "Get detailed insights into campaign performance with AI-powered analytics and reporting.",
    },
    {
      icon: Users,
      title: "Smart Segmentation",
      description: "Automatically segment your audience based on behavior, preferences, and engagement patterns.",
    },
  ];

  const stats = [
    { value: "300%", label: "Average ROI Increase" },
    { value: "10,000+", label: "Active Users" },
    { value: "50M+", label: "Emails Delivered" },
    { value: "99.9%", label: "Uptime Guarantee" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-blue-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6" data-testid="text-hero-title">
              AI-Powered Marketing<br />
              <span className="text-blue-200">Automation Platform</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto" data-testid="text-hero-description">
              Transform your marketing strategy with intelligent automation, personalized campaigns, and data-driven insights that boost conversions by up to 300%.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-white text-primary hover:bg-blue-50"
                onClick={() => window.location.href = '/api/login'}
                data-testid="button-start-trial"
              >
                Start Free Trial
              </Button>
              <Link href="/features">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-primary"
                  data-testid="button-view-features"
                >
                  View Features
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4" data-testid="text-benefits-title">
              Why Choose AI Marketing Pro?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Harness the power of artificial intelligence to automate your marketing workflows and maximize ROI.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center p-6" data-testid={`card-benefit-${index}`}>
                <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900" data-testid={`text-benefit-title-${index}`}>
                  {benefit.title}
                </h3>
                <p className="text-gray-600" data-testid={`text-benefit-description-${index}`}>
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index} data-testid={`stat-${index}`}>
                <div className="text-4xl font-bold text-primary mb-2" data-testid={`text-stat-value-${index}`}>
                  {stat.value}
                </div>
                <div className="text-gray-600" data-testid={`text-stat-label-${index}`}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-cta-title">
            Ready to Transform Your Marketing?
          </h2>
          <p className="text-xl text-blue-100 mb-8" data-testid="text-cta-description">
            Join thousands of businesses using AI Marketing Pro to automate their marketing and grow faster.
          </p>
          <Button
            size="lg"
            className="bg-white text-primary hover:bg-blue-50"
            onClick={() => window.location.href = '/api/login'}
            data-testid="button-cta-start"
          >
            Start Your Free Trial Today
          </Button>
        </div>
      </section>
    </div>
  );
}
