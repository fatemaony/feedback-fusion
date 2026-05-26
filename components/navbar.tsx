"use client";
import { Map, MessageSquare, Shield, Sparkle } from "lucide-react";
import Link from "next/link";
import ThemeToggle from "./theme-toggle";
import { UserButton, useAuth } from "@clerk/nextjs";
import { Button } from "./ui/button";
import { useEffect, useState } from "react";

export default function Navbar() {
  const { isSignedIn } = useAuth();
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAdminStatus = async () => {
      try {
        const response = await fetch("/api/check-admin");
        const data = await response.json();
        setIsAdmin(data.isAdmin);
      } catch (error) {
        console.error("Error checking admin status:", error);
        setIsAdmin(false);
      } finally {
        setLoading(false);
      }
    };

    checkAdminStatus();
  }, []);

  return (
    <nav className="border-b bg-background">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2 sm:gap-6">
          <Link href="/">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-linear-to-r from-blue-500 to-purple-500 flex items-center justify-center flex-shrink-0">
                <Sparkle className="h-4 w-4 text-white" />
              </div>
              <span className="text-sm sm:text-xl font-bold hidden xs:inline">Feedback Fusion</span>
            </div>
          </Link>
          <Link
            href="/roadmap"
            className="text-xs sm:text-sm hover:text-primary flex items-center gap-1"
          >
            <Map className="h-4 w-4 flex-shrink-0" />
            <span className="hidden sm:inline">Roadmap</span>
          </Link>
          <Link
            href="/feedback"
            className="text-xs sm:text-sm hover:text-primary flex items-center gap-1"
          >
            <MessageSquare className="h-4 w-4 flex-shrink-0" />
            <span className="hidden sm:inline">Feedback</span>
          </Link>
          {/* Admin Link*/}
          {isAdmin && (
            <Link
              href="/admin"
              className="text-xs sm:text-sm hover:text-primary transition-colors flex items-center gap-1"
            >
              <Shield className="h-4 w-4 flex-shrink-0" />
              <span className="hidden sm:inline">Admin</span>
            </Link>
          )}
        </div>
        <div className="flex items-center gap-2 sm:gap-4">
          <ThemeToggle />
          {!isSignedIn ? (
            <Button className="rounded-xl text-xs sm:text-sm px-2 sm:px-4 h-9 sm:h-10">
              <Link href="/sign-in">Sign In</Link>
            </Button>
          ) : (
            <UserButton />
          )}
        </div>
      </div>
    </nav>
  );
}