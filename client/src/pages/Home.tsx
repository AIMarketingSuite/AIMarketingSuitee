import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import { Zap, BarChart3, Users, Mail, Plus } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  const { user } = useAuth();
  
  const { data: analytics } = useQuery({
    queryKey: ["/api/analytics"],
  });

  const quickActions = [
    {
      icon: Plus,
      title: "Create Campaign",
      description: "Start a new marketing campaign",
      href: "/dashboard",
    },
    {
      icon: Users,
      title: "Manage Contacts",
      description: "Add and organize your contacts",
      href: "/dashboard",
    },
    {
      icon: BarChart3,
      title: "View Analytics",
      description: "Check your campaign performance",
      href: "/dashboard",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900" data-testid="text-welcome">
            Welcome back, {(user as any)?.firstName || 'User'}!
          </h1>
          <p className="text-gray-600 mt-2">
            Here's what's happening with your marketing campaigns today.
          </p>
        </div>

        {/* Stats Overview */}
        {analytics && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card data-testid="card-total-campaigns">
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                    <BarChart3 className="w-6 h-6 text-white" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm text-gray-600">Total Campaigns</p>
                    <p className="text-2xl font-bold text-gray-900" data-testid="text-total-campaigns">
                      {(analytics as any)?.totalCampaigns || 0}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card data-testid="card-active-contacts">
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm text-gray-600">Active Contacts</p>
                    <p className="text-2xl font-bold text-gray-900" data-testid="text-active-contacts">
                      {((analytics as any)?.activeContacts || 0).toLocaleString()}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card data-testid="card-emails-sent">
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm text-gray-600">Emails Sent</p>
                    <p className="text-2xl font-bold text-gray-900" data-testid="text-emails-sent">
                      {((analytics as any)?.emailsSent || 0).toLocaleString()}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card data-testid="card-avg-open-rate">
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center">
                    <Zap className="w-6 h-6 text-white" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm text-gray-600">Avg. Open Rate</p>
                    <p className="text-2xl font-bold text-gray-900" data-testid="text-avg-open-rate">
                      {(analytics as any)?.avgOpenRate || 0}%
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {quickActions.map((action, index) => (
                  <Link key={index} href={action.href}>
                    <Button
                      variant="ghost"
                      className="w-full justify-start p-4 h-auto"
                      data-testid={`button-${action.title.toLowerCase().replace(' ', '-')}`}
                    >
                      <action.icon className="w-5 h-5 text-primary mr-3" />
                      <div className="text-left">
                        <div className="font-medium text-gray-900">{action.title}</div>
                        <div className="text-sm text-gray-600">{action.description}</div>
                      </div>
                    </Button>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Get Started</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <h3 className="font-medium text-blue-900 mb-2">
                    Welcome to AI Marketing Pro!
                  </h3>
                  <p className="text-sm text-blue-700 mb-3">
                    Ready to create your first automated marketing campaign? Our AI will help you every step of the way.
                  </p>
                  <Link href="/dashboard">
                    <Button size="sm" data-testid="button-get-started">
                      Get Started
                    </Button>
                  </Link>
                </div>
                
                <div className="p-4 bg-green-50 rounded-lg">
                  <h3 className="font-medium text-green-900 mb-2">
                    Explore Features
                  </h3>
                  <p className="text-sm text-green-700 mb-3">
                    Discover all the powerful features available in your plan.
                  </p>
                  <Link href="/features">
                    <Button variant="outline" size="sm" data-testid="button-explore-features">
                      Learn More
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
