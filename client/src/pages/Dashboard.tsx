import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import Navbar from "@/components/Navbar";
import StatsCard from "@/components/StatsCard";
import CampaignModal from "@/components/CampaignModal";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import {
  BarChart3,
  Users,
  Mail,
  Zap,
  Plus,
  MoreHorizontal,
  TrendingUp,
  Clock,
  Target,
} from "lucide-react";

export default function Dashboard() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading, user } = useAuth();
  const [isCampaignModalOpen, setIsCampaignModalOpen] = useState(false);

  // Redirect to home if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, isLoading, toast]);

  const { data: analytics, isLoading: analyticsLoading } = useQuery({
    queryKey: ["/api/analytics"],
    retry: false,
  });

  const { data: campaigns, isLoading: campaignsLoading } = useQuery({
    queryKey: ["/api/campaigns"],
    retry: false,
  });

  const { data: subscription } = useQuery({
    queryKey: ["/api/subscriptions/current"],
    retry: false,
  });

  if (isLoading || analyticsLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-gray-600">Loading your dashboard...</p>
          </div>
        </div>
      </div>
    );
  }

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      active: { variant: "default" as const, className: "bg-green-100 text-green-800" },
      scheduled: { variant: "secondary" as const, className: "bg-blue-100 text-blue-800" },
      draft: { variant: "outline" as const, className: "bg-gray-100 text-gray-800" },
      completed: { variant: "default" as const, className: "bg-purple-100 text-purple-800" },
      paused: { variant: "outline" as const, className: "bg-yellow-100 text-yellow-800" },
    };
    
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.draft;
    return (
      <Badge variant={config.variant} className={config.className}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  const aiRecommendations = [
    {
      type: "optimize",
      title: "Optimize Send Times",
      description: "Your audience is most active on Tuesdays at 2 PM. Consider scheduling your next campaign then.",
      color: "blue",
    },
    {
      type: "segment",
      title: "Segment Opportunity",
      description: "Create a segment for users who haven't engaged in 30 days for a re-engagement campaign.",
      color: "green",
    },
  ];

  const quickActions = [
    { icon: Plus, label: "Create Campaign", action: () => setIsCampaignModalOpen(true) },
    { icon: Users, label: "Manage Contacts", action: () => {} },
    { icon: BarChart3, label: "View Analytics", action: () => {} },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Dashboard Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900" data-testid="text-dashboard-title">
            Dashboard
          </h1>
          <p className="text-gray-600 mt-2" data-testid="text-welcome-message">
            Welcome back, {(user as any)?.firstName || 'User'}!
          </p>
        </div>

        {/* Stats Overview */}
        {analytics && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <StatsCard
              title="Total Campaigns"
              value={(analytics as any)?.totalCampaigns || 0}
              icon={BarChart3}
              color="primary"
              testId="total-campaigns"
            />
            <StatsCard
              title="Active Contacts"
              value={((analytics as any)?.activeContacts || 0).toLocaleString()}
              icon={Users}
              color="blue"
              testId="active-contacts"
            />
            <StatsCard
              title="Emails Sent"
              value={((analytics as any)?.emailsSent || 0).toLocaleString()}
              icon={Mail}
              color="green"
              testId="emails-sent"
            />
            <StatsCard
              title="Avg. Open Rate"
              value={`${(analytics as any)?.avgOpenRate || 0}%`}
              icon={TrendingUp}
              color="yellow"
              testId="avg-open-rate"
            />
          </div>
        )}

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Campaign Management */}
          <div className="lg:col-span-2 space-y-6">
            {/* Recent Campaigns */}
            <Card>
              <CardHeader className="border-b border-gray-200">
                <div className="flex justify-between items-center">
                  <CardTitle data-testid="text-recent-campaigns-title">Recent Campaigns</CardTitle>
                  <Button onClick={() => setIsCampaignModalOpen(true)} data-testid="button-new-campaign">
                    <Plus className="w-4 h-4 mr-2" />
                    New Campaign
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                {campaignsLoading ? (
                  <div className="flex items-center justify-center h-32">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                  </div>
                ) : campaigns && (campaigns as any)?.length > 0 ? (
                  <div className="space-y-4">
                    {(campaigns as any)?.slice(0, 5).map((campaign: any, index: number) => (
                      <div
                        key={campaign.id}
                        className="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
                        data-testid={`campaign-${index}`}
                      >
                        <div className="flex items-center">
                          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center mr-4">
                            <Mail className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900" data-testid={`text-campaign-name-${index}`}>
                              {campaign.name}
                            </h3>
                            <p className="text-sm text-gray-600" data-testid={`text-campaign-stats-${index}`}>
                              {campaign.sentCount > 0 
                                ? `Sent to ${campaign.sentCount.toLocaleString()} contacts • ${Math.round((campaign.openCount / campaign.sentCount) * 100)}% open rate`
                                : `Target: ${campaign.targetAudience}`
                              }
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          {getStatusBadge(campaign.status)}
                          <Button variant="ghost" size="sm" data-testid={`button-campaign-menu-${index}`}>
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8" data-testid="empty-campaigns">
                    <Mail className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No campaigns yet</h3>
                    <p className="text-gray-600 mb-4">Get started by creating your first marketing campaign.</p>
                    <Button onClick={() => setIsCampaignModalOpen(true)} data-testid="button-create-first-campaign">
                      <Plus className="w-4 h-4 mr-2" />
                      Create Your First Campaign
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Performance Chart Placeholder */}
            <Card>
              <CardHeader className="border-b border-gray-200">
                <CardTitle data-testid="text-performance-title">Campaign Performance</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center" data-testid="performance-chart">
                  <div className="text-center">
                    <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-600">Performance analytics will appear here</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Account Info */}
            <Card>
              <CardHeader className="border-b border-gray-200">
                <CardTitle data-testid="text-account-info-title">Account Information</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-600">Current Plan</p>
                    <p className="font-semibold text-gray-900" data-testid="text-current-plan">
                      {(subscription as any)?.planType || 'Free Trial'}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Billing Cycle</p>
                    <p className="font-semibold text-gray-900" data-testid="text-billing-cycle">
                      {(subscription as any)?.billingCycle || 'N/A'}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Next Billing</p>
                    <p className="font-semibold text-gray-900" data-testid="text-next-billing">
                      {(subscription as any)?.nextBillingDate 
                        ? new Date((subscription as any).nextBillingDate).toLocaleDateString()
                        : 'N/A'
                      }
                    </p>
                  </div>
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={() => window.location.href = '/pricing'}
                    data-testid="button-manage-subscription"
                  >
                    Manage Subscription
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader className="border-b border-gray-200">
                <CardTitle data-testid="text-quick-actions-title">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-3">
                {quickActions.map((action, index) => (
                  <Button
                    key={index}
                    variant="ghost"
                    className="w-full justify-start p-3 h-auto"
                    onClick={action.action}
                    data-testid={`button-quick-action-${index}`}
                  >
                    <action.icon className="w-5 h-5 text-primary mr-3" />
                    <span className="text-gray-900">{action.label}</span>
                  </Button>
                ))}
              </CardContent>
            </Card>

            {/* AI Recommendations */}
            <Card>
              <CardHeader className="border-b border-gray-200">
                <CardTitle data-testid="text-ai-recommendations-title">AI Recommendations</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                {aiRecommendations.map((recommendation, index) => (
                  <div
                    key={index}
                    className={`p-4 rounded-lg ${
                      recommendation.color === 'blue' ? 'bg-blue-50' : 'bg-green-50'
                    }`}
                    data-testid={`ai-recommendation-${index}`}
                  >
                    <h3 className={`font-medium mb-2 ${
                      recommendation.color === 'blue' ? 'text-blue-900' : 'text-green-900'
                    }`} data-testid={`text-ai-recommendation-title-${index}`}>
                      {recommendation.title}
                    </h3>
                    <p className={`text-sm ${
                      recommendation.color === 'blue' ? 'text-blue-700' : 'text-green-700'
                    }`} data-testid={`text-ai-recommendation-description-${index}`}>
                      {recommendation.description}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <CampaignModal
        isOpen={isCampaignModalOpen}
        onClose={() => setIsCampaignModalOpen(false)}
      />
    </div>
  );
}
