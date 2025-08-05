import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { Link } from "wouter";

export default function Features() {
  const features = [
    {
      title: "Automated Campaign Creation",
      description: "Our AI analyzes your audience data and creates personalized campaigns that drive engagement. Set your goals and let our platform handle the rest.",
      benefits: [
        "AI-powered content generation",
        "Multi-channel campaign deployment",
        "Real-time performance optimization",
      ],
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    },
    {
      title: "Advanced Audience Segmentation",
      description: "Automatically segment your audience based on behavior, demographics, and engagement patterns for highly targeted campaigns.",
      benefits: [
        "Behavioral-based segmentation",
        "Predictive audience modeling",
        "Dynamic segment updates",
      ],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    },
    {
      title: "Comprehensive Analytics Dashboard",
      description: "Get deep insights into your marketing performance with AI-powered analytics that reveal what's working and what needs improvement.",
      benefits: [
        "Real-time performance metrics",
        "Custom reporting and exports",
        "AI-driven insights and recommendations",
      ],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    },
    {
      title: "AI-Driven Content Recommendations",
      description: "Let our AI suggest the best content for your campaigns based on your audience preferences and industry best practices.",
      benefits: [
        "Personalized content suggestions",
        "A/B testing optimization",
        "Content performance prediction",
      ],
      image: "https://images.unsplash.com/photo-1555421689-491a97ff2040?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4" data-testid="text-features-title">
              Powerful Features
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to automate your marketing and grow your business with AI-powered tools.
            </p>
          </div>

          <div className="space-y-20">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
                data-testid={`feature-${index}`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <h2 className="text-3xl font-bold text-gray-900 mb-6" data-testid={`text-feature-title-${index}`}>
                    {feature.title}
                  </h2>
                  <p className="text-lg text-gray-600 mb-6" data-testid={`text-feature-description-${index}`}>
                    {feature.description}
                  </p>
                  <ul className="space-y-3">
                    {feature.benefits.map((benefit, benefitIndex) => (
                      <li key={benefitIndex} className="flex items-center" data-testid={`text-feature-benefit-${index}-${benefitIndex}`}>
                        <Check className="w-5 h-5 text-green-500 mr-3" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`${index % 2 === 1 ? "lg:order-1" : ""} shadow-lg rounded-xl p-2 bg-gray-50`}>
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="rounded-lg w-full h-auto"
                    data-testid={`img-feature-${index}`}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="text-center mt-20">
            <h3 className="text-2xl font-bold text-gray-900 mb-4" data-testid="text-features-cta-title">
              Ready to Transform Your Marketing?
            </h3>
            <p className="text-lg text-gray-600 mb-8">
              Start your free trial today and see the difference AI can make.
            </p>
            <Button
              size="lg"
              onClick={() => window.location.href = '/api/login'}
              data-testid="button-features-cta"
            >
              Start Free Trial
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
