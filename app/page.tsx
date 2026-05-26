import { GradientHeader } from "@/components/gradient-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ArrowRight,
  BarChart,
  Map,
  MessageSquare,
  Users,
  Zap,
} from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="space-y-8 sm:space-y-12">
      {/* Hero Section */}
      <GradientHeader
        title="Shape the future of our product"
        subtitle="Feedback Fusion is where your ideas come to life. Suggest features, vote on what matters most, and follow our public roadmap."
      >
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center pt-4">
          <Button
            size="lg"
            className="bg-white rounded-lg sm:rounded-2xl text-blue-600 hover:bg-gray-100 w-full sm:w-auto text-sm sm:text-base"
          >
            <Link href="/feedback/new" className="flex items-center justify-center w-full h-full">
              Submit Feedback <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button
            size="lg"
            className="bg-white rounded-lg sm:rounded-2xl text-black hover:bg-gray-100 w-full sm:w-auto text-sm sm:text-base"
          >
            <Link href="/roadmap" className="flex items-center justify-center w-full h-full">
              View Roadmap <Map className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </GradientHeader>
      {/* Feature Section */}
      <section>
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-center mb-6 sm:mb-8">How It Works</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader>
              <MessageSquare className=" h-8 w-8 text-primary mb-2" />
              <CardTitle>Submit Ideas</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Share your suggestion and feature requests with the community
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <BarChart className=" h-8 w-8 text-primary mb-2" />
              <CardTitle>Vote & Prioritize</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Upvote ideas you love to help us understand what matters most.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <Users className=" h-8 w-8 text-primary mb-2" />
              <CardTitle>Track Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Follow our public roadmap to see what we&#39;re working on next.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <Zap className=" h-8 w-8 text-primary mb-2" />
              <CardTitle>See Results</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Watch as your feedback transforms into real features and
                improvements.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
      {/* Stats Section */}
      <section className="text-center">
        <div className="inline-grid grid-cols-3 gap-8">
          <div>
            <div className="text-3xl font-bold">1,234+</div>
            <div className="text-muted-foreground">Suggestions</div>
          </div>
          <div>
            <div className="text-3xl font-bold">8,901+</div>
            <div className="text-muted-foreground">Votes Cast</div>
          </div>
          <div>
            <div className="text-3xl font-bold">254+</div>
            <div className="text-muted-foreground">Features Shipped</div>
          </div>
        </div>
      </section>
    </div>
  );
}