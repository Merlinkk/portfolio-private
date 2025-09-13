import Image from "next/image";
import { portfolioData } from "@/data/portfolio";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  MapPin,
  Phone,
  Mail,
  Globe,
  Github,
  Linkedin,
  Twitter,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { GlowEffect } from "../ui/glow-effect";

export function Hero() {
  const { personal, social } = portfolioData;

  return (
    <section className="relative flex flex-col items-center text-center space-y-8 py-8 mt-10">
      {/* Profile Image with Flag Badge */}
      <div className="relative">
        <GlowEffect
          colors={["#0894FF", "#C959DD", "#FF2E54", "#FF9004"]}
          mode="static"
          blur="medium"
        />
        <div className="relative w-32 h-32 rounded-2xl overflow-hidden border-2 border-border bg-card">
          <Image
            src={personal.avatar}
            alt={personal.name}
            width={128}
            height={128}
            className="w-full h-full object-cover z-10"
            priority
          />
        </div>
        <div className="absolute -top-2 -right-2 text-2xl">{personal.flag}</div>
      </div>

      {/* Name and Title */}
      <div className="space-y-2">
        <div className="flex items-center justify-center gap-2">
          <h1 className="text-4xl font-bold tracking-tight text-foreground">
            {personal.name}
          </h1>
          {personal.verified && (
            <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
              <svg
                className="w-4 h-4 text-primary-foreground"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
          )}
        </div>
        <p className="text-xl text-muted-foreground">{personal.title}</p>
        <p
          className="text-muted-foreground max-w-lg"
          dangerouslySetInnerHTML={{
            __html: personal.tagline.replace(/\n/g, "<br />"),
          }}
        />
      </div>

      {/* Contact Information */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-muted-foreground max-w-lg">
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4" />
          <span>{personal.location}</span>
        </div>
        <div className="flex items-center gap-2">
          <Phone className="w-4 h-4" />
          <span>{personal.phone}</span>
        </div>
        <div className="flex items-center gap-2">
          <Mail className="w-4 h-4" />
          <span>{personal.email}</span>
        </div>
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4" />
          <span>{personal.website}</span>
        </div>
      </div>

      {/* Social Links and Theme Toggle */}
      <div className="flex items-center gap-4">
        <ThemeToggle />
        <Button variant="outline" size="icon" asChild>
          <a
            href={social.linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Linkedin className="w-4 h-4 text-foreground" />
          </a>
        </Button>
        <Button variant="outline" size="icon" asChild>
          <a href={social.github.url} target="_blank" rel="noopener noreferrer">
            <Github className="w-4 h-4 text-foreground" />
          </a>
        </Button>
        <Button variant="outline" size="icon" asChild>
          <a
            href={social.twitter.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Twitter className="w-4 h-4 text-foreground" />
          </a>
        </Button>
        <Button variant="outline" size="sm" asChild>
          <a href={"/resume.pdf"} target="_blank" rel="noopener noreferrer">
            View Resume
          </a>
        </Button>
      </div>
    </section>
  );
}
