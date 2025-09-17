"use client";
import Link from "next/link";
import {
  ArrowRight,
  Mail,
  Shield,
  Upload,
  Link as LinkIcon,
  MessageSquare,
  Timer,
  FolderX,
  Rocket,
  Check,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useMemo, useState } from "react";

export default function Home() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [messageType, setMessageType] = useState<'success' | 'error' | null>(null);
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const emailRegex = useMemo(() => /^[^\s@]+@[^\s@]+\.[^\s@]+$/, []);
  return (
    <div className="min-h-screen">
      <header className="border-b sticky top-0 z-50 bg-background/70 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="mx-auto max-w-6xl px-6 py-3 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-1 font-medium tracking-tight text-foreground"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 -0.5 25 25"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-primary"
            >
              <path
                d="M12.5 6.25C12.9142 6.25 13.25 5.91421 13.25 5.5C13.25 5.08579 12.9142 4.75 12.5 4.75V6.25ZM20.25 12.5C20.25 12.0858 19.9142 11.75 19.5 11.75C19.0858 11.75 18.75 12.0858 18.75 12.5H20.25ZM19.5 6.25C19.9142 6.25 20.25 5.91421 20.25 5.5C20.25 5.08579 19.9142 4.75 19.5 4.75V6.25ZM15.412 4.75C14.9978 4.75 14.662 5.08579 14.662 5.5C14.662 5.91421 14.9978 6.25 15.412 6.25V4.75ZM20.25 5.5C20.25 5.08579 19.9142 4.75 19.5 4.75C19.0858 4.75 18.75 5.08579 18.75 5.5H20.25ZM18.75 9.641C18.75 10.0552 19.0858 10.391 19.5 10.391C19.9142 10.391 20.25 10.0552 20.25 9.641H18.75ZM20.0303 6.03033C20.3232 5.73744 20.3232 5.26256 20.0303 4.96967C19.7374 4.67678 19.2626 4.67678 18.9697 4.96967L20.0303 6.03033ZM11.9697 11.9697C11.6768 12.2626 11.6768 12.7374 11.9697 13.0303C12.2626 13.3232 12.7374 13.3232 13.0303 13.0303L11.9697 11.9697ZM12.5 4.75H9.5V6.25H12.5V4.75ZM9.5 4.75C6.87665 4.75 4.75 6.87665 4.75 9.5H6.25C6.25 7.70507 7.70507 6.25 9.5 6.25V4.75ZM4.75 9.5V15.5H6.25V9.5H4.75ZM4.75 15.5C4.75 18.1234 6.87665 20.25 9.5 20.25V18.75C7.70507 18.75 6.25 17.2949 6.25 15.5H4.75ZM9.5 20.25H15.5V18.75H9.5V20.25ZM15.5 20.25C18.1234 20.25 20.25 18.1234 20.25 15.5H18.75C18.75 17.2949 17.2949 18.75 15.5 18.75V20.25ZM20.25 15.5V12.5H18.75V15.5H20.25ZM19.5 4.75H15.412V6.25H19.5V4.75ZM18.75 5.5V9.641H20.25V5.5H18.75ZM18.9697 4.96967L11.9697 11.9697L13.0303 13.0303L20.0303 6.03033L18.9697 4.96967Z"
                fill="currentColor"
              />
            </svg>
            Sharefast
          </Link>
          <nav className="hidden sm:flex items-center gap-6 text-sm text-muted-foreground">
            <a href="#how-it-works" className="hover:text-foreground">
              How it works
            </a>
            <a href="#waitlist" className="hover:text-foreground">
              Waitlist
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="border-b relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 opacity-[0.4] [mask-image:radial-gradient(60%_50%_at_30%_20%,black,transparent)]">
            <div className="absolute -inset-40 bg-[radial-gradient(ellipse_at_top,theme(colors.border),transparent_60%)]" />
          </div>
          <div className="mx-auto max-w-6xl px-6 py-20 grid gap-8 md:grid-cols-2 items-center">
            <div className="flex flex-col gap-6">
              <h1 className="text-3xl md:text-5xl font-semibold tracking-tight leading-tight">
                The fastest way to share videos with clients.
              </h1>
              <p className="text-muted-foreground text-balance">
                No more emailing giant files or confusing folders. Upload your
                video, share a link, and your client can watch instantly in the
                browser.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a href="#waitlist">
                  <Button size="lg">
                    Get Early Access
                    <ArrowRight className="size-4 ml-2" />
                  </Button>
                </a>
                <a href="#how-it-works">
                  <Button size="lg" variant="outline">
                    See how it works
                  </Button>
                </a>
              </div>
            </div>
            <Card className="md:ml-auto shadow-lg">
              <CardContent className="p-6">
                <div className="space-y-5">
                  {/* Upload mockup */}
                  <div className="group rounded-lg border-2 border-dashed border-muted-foreground/30 p-6 text-center transition-all duration-300 hover:border-primary/50 hover:bg-primary/5">
                    <div className="relative">
                      <Upload className="mx-auto size-8 text-muted-foreground/60 mb-2 transition-transform duration-300 group-hover:scale-110" />
                      <div className="absolute -top-1 -right-1 size-3 rounded-full bg-green-500 animate-pulse" />
                    </div>
                    <p className="text-sm text-muted-foreground font-medium">
                      Drop your video here
                    </p>
                    <p className="text-xs text-muted-foreground/60 mt-1">
                      or click to browse
                    </p>
                    <div className="mt-3 flex justify-center gap-2 text-xs text-muted-foreground/50">
                      <span>MP4, MOV, AVI</span>
                      <span>•</span>
                      <span>Up to 2GB</span>
                    </div>
                  </div>

                  {/* Progress bar mockup */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-xs">
                      <div className="flex items-center gap-2">
                        <div className="size-2 rounded-full bg-blue-500 animate-pulse" />
                        <span className="text-muted-foreground font-medium">
                          client_review_v3.mp4
                        </span>
                      </div>
                      <span className="text-muted-foreground">85%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-primary to-primary/80 rounded-full w-4/5 transition-all duration-1000 animate-pulse" />
                    </div>
                    <div className="flex justify-between text-xs text-muted-foreground/60">
                      <span>1.2 GB of 1.4 GB</span>
                      <span>2 min remaining</span>
                    </div>
                  </div>

                  {/* Link generation mockup */}
                  <div className="rounded-lg border bg-gradient-to-r from-muted/40 to-muted/20 p-4 transition-all duration-300 hover:shadow-md">
                    <div className="flex items-center gap-3">
                      <div className="rounded-full bg-primary/10 p-2">
                        <LinkIcon className="size-4 text-primary" />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs text-muted-foreground mb-1">
                          Share link ready
                        </p>
                        <div className="font-mono text-sm text-foreground bg-background/50 rounded px-2 py-1 border">
                          sharefast.app/v/abc123
                        </div>
                      </div>
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-8 px-3 text-xs"
                      >
                        Copy
                      </Button>
                    </div>
                  </div>

                  {/* Browser preview mockup */}
                  <div className="rounded-lg border bg-background shadow-sm">
                    <div className="border-b px-4 py-3 flex items-center gap-3">
                      <div className="flex gap-1.5">
                        <div className="size-2.5 rounded-full bg-red-500" />
                        <div className="size-2.5 rounded-full bg-yellow-500" />
                        <div className="size-2.5 rounded-full bg-green-500" />
                      </div>
                      <div className="flex-1 bg-muted/50 rounded-md px-3 py-1.5 text-xs text-muted-foreground flex items-center gap-2">
                        <div className="size-3 rounded bg-primary/20" />
                        sharefast.app/v/abc123
                      </div>
                      <div className="flex gap-1">
                        <div className="size-1.5 rounded-full bg-muted-foreground/30" />
                        <div className="size-1.5 rounded-full bg-muted-foreground/30" />
                        <div className="size-1.5 rounded-full bg-muted-foreground/30" />
                      </div>
                    </div>
                    <div className="aspect-video bg-gradient-to-br from-muted/10 to-muted/30 flex items-center justify-center relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
                      <div className="text-center relative z-10">
                        <div className="size-16 mx-auto mb-3 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center shadow-lg">
                          <MessageSquare className="size-8 text-primary" />
                        </div>
                        <p className="text-sm text-foreground font-medium">
                          Video ready to watch
                        </p>
                        <p className="text-xs text-muted-foreground/70 mt-1">
                          Comments & feedback enabled
                        </p>
                        <div className="mt-3 flex justify-center gap-4 text-xs text-muted-foreground/60">
                          <span className="flex items-center gap-1">
                            <div className="size-1.5 rounded-full bg-green-500" />
                            HD Quality
                          </span>
                          <span>•</span>
                          <span>2:34 duration</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="mx-auto max-w-6xl px-6 pb-10">
            <div className="mt-2 flex items-center gap-6 text-xs text-muted-foreground">
              <span className="uppercase tracking-wider">Trusted by</span>
              <div className="h-px w-8 bg-border" />
              <div className="flex gap-6 opacity-70">
                <span>Editors</span>
                <span>Agencies</span>
                <span>Course creators</span>
              </div>
            </div>
          </div>
        </section>

        {/* Pain points */}
        <section className="border-b relative" id="problems">
          <div className="pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(55%_40%_at_50%_0%,black,transparent)]">
            <div className="absolute -inset-40 bg-[radial-gradient(ellipse_at_top,theme(colors.border),transparent_60%)]" />
          </div>
          <div className="mx-auto max-w-6xl px-6 py-16">
            <div className="mb-12 text-center">
              <div className="mb-4 flex items-center justify-center gap-3 text-xs text-muted-foreground">
                <span className="uppercase tracking-wider">Why Sharefast</span>
                <div className="h-px w-8 bg-border" />
              </div>
              <h2 className="text-3xl font-semibold tracking-tight">
                Built for creators who value their time
              </h2>
              <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
                Stop wrestling with file sizes and confusing workflows.
                Sharefast makes video sharing effortless.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              <Card className="transition-colors hover:bg-muted/40">
                <CardContent className="p-6 flex items-start gap-4">
                  <div className="rounded-md border bg-muted/50 p-2">
                    {" "}
                    <Timer className="size-5" />{" "}
                  </div>
                  <div>
                    <h3 className="font-medium">Sharing shouldn’t take days</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      Stop wasting hours emailing giant files.
                    </p>
                  </div>
                </CardContent>
              </Card>
              <Card className="transition-colors hover:bg-muted/40">
                <CardContent className="p-6 flex items-start gap-4">
                  <div className="rounded-md border bg-muted/50 p-2">
                    {" "}
                    <FolderX className="size-5" />{" "}
                  </div>
                  <div>
                    <h3 className="font-medium">Keep it simple</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      Avoid confusing folders and downloads.
                    </p>
                  </div>
                </CardContent>
              </Card>
              <Card className="transition-colors hover:bg-muted/40">
                <CardContent className="p-6 flex items-start gap-4">
                  <div className="rounded-md border bg-muted/50 p-2">
                    {" "}
                    <Rocket className="size-5" />{" "}
                  </div>
                  <div>
                    <h3 className="font-medium">Faster feedback</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      Clients watch in browser and comment.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="border-b" id="how-it-works">
          <div className="mx-auto max-w-6xl px-6 py-16">
            <div className="mb-12 text-center">
              <div className="mb-4 flex items-center justify-center gap-3 text-xs text-muted-foreground">
                <span className="uppercase tracking-wider">How it works</span>
                <div className="h-px w-8 bg-border" />
              </div>
              <h2 className="text-3xl font-semibold tracking-tight">
                Simple as 1, 2, 3
              </h2>
              <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
                Get your videos shared with clients in minutes, not hours. No
                technical setup required.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="flex items-start gap-4">
                <div className="mt-1 rounded-md border bg-muted/50 p-2">
                  <Upload className="size-5" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Step 1</div>
                  <h4 className="mt-1 font-medium">Upload</h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    Drag & drop your video.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="mt-1 rounded-md border bg-muted/50 p-2">
                  <LinkIcon className="size-5" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Step 2</div>
                  <h4 className="mt-1 font-medium">Share</h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    Get a link instantly.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="mt-1 rounded-md border bg-muted/50 p-2">
                  <MessageSquare className="size-5" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Step 3</div>
                  <h4 className="mt-1 font-medium">Stream & Feedback</h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    Clients watch in browser and comment.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Waitlist form */}
        <section id="waitlist" className="relative">
          <div className="pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(60%_45%_at_70%_0%,black,transparent)]">
            <div className="absolute -inset-40 bg-[radial-gradient(ellipse_at_top,theme(colors.border),transparent_60%)]" />
          </div>
          <div className="mx-auto max-w-6xl px-6 py-16">
            <div className="mb-8 flex items-center gap-2">
              <Badge variant="outline" className="uppercase tracking-wide">
                Early access
              </Badge>
              <span className="text-xs text-muted-foreground">
                Limited invites
              </span>
            </div>
            <Card>
              <CardContent className="p-6 md:p-8 grid gap-8 md:grid-cols-2 items-center">
                <div>
                  <h2 className="text-2xl font-semibold tracking-tight">
                    Join the waitlist
                  </h2>
                  <p className="text-sm text-muted-foreground mt-2">
                    Be the first to try Sharefast and get exclusive early
                    access.
                  </p>
                  <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <Check className="size-4 mt-0.5" /> Instant browser
                      playback
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="size-4 mt-0.5" /> No downloads or messy
                      folders
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="size-4 mt-0.5" /> Built for editors and
                      agencies
                    </li>
                  </ul>
                </div>
                <form
                  className="grid gap-4"
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const form = e.currentTarget as HTMLFormElement;
                    const formData = new FormData(form);
                    const name = String(formData.get("name") || "").trim();
                    const email = String(formData.get("email") || "").trim();
                    
                    // Clear previous messages and errors
                    setMessage(null);
                    setMessageType(null);
                    
                    // Client-side validation
                    const nextErrors: { name?: string; email?: string } = {};
                    if (!name) nextErrors.name = "Name is required";
                    if (!email) nextErrors.email = "Email is required";
                    else if (!emailRegex.test(email))
                      nextErrors.email = "Enter a valid email";
                    
                    setErrors(nextErrors);
                    if (Object.keys(nextErrors).length) return;
                    
                    try {
                      setIsSubmitting(true);
                      
                      const res = await fetch("/api/waitlist", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ name, email }),
                      });
                      
                      const data = await res.json();
                      
                      if (res.ok) {
                        // Success
                        setMessage(data.message || "You're on the waitlist 🎉");
                        setMessageType('success');
                        form.reset();
                        setErrors({});
                      } else {
                        // Error
                        setMessage(data.error || "Something went wrong. Please try again.");
                        setMessageType('error');
                      }
                    } catch {
                      setMessage("Something went wrong. Please try again.");
                      setMessageType('error');
                    } finally {
                      setIsSubmitting(false);
                    }
                  }}
                >
                  <div className="grid gap-2">
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      name="name"
                      placeholder="Your name"
                      aria-invalid={!!errors.name}
                    />
                    {errors.name && (
                      <p className="text-xs text-destructive">{errors.name}</p>
                    )}
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="email">Email</Label>
                    <div className="flex gap-2">
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="you@studio.com"
                        aria-invalid={!!errors.email}
                      />
                      <Button
                        type="submit"
                        className="whitespace-nowrap"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="size-4 mr-2 animate-spin" />
                            Joining...
                          </>
                        ) : (
                          <>
                            <Mail className="size-4 mr-2" />
                            Join the Waitlist
                          </>
                        )}
                      </Button>
                    </div>
                    {errors.email && (
                      <p className="text-xs text-destructive">{errors.email}</p>
                    )}
                  </div>
                  {message && (
                    <div className={`text-sm p-3 rounded-md ${
                      messageType === 'success' 
                        ? 'bg-green-50 text-green-700 border border-green-200' 
                        : messageType === 'error'
                        ? 'bg-red-50 text-red-700 border border-red-200'
                        : 'text-muted-foreground'
                    }`}>
                      {message}
                    </div>
                  )}
                  <p className="text-xs text-muted-foreground flex items-center gap-2">
                    <Shield className="size-3" /> We respect your inbox.
                    Unsubscribe anytime.
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <footer className="border-t">
        <div className="mx-auto max-w-6xl px-6 py-10 text-sm text-muted-foreground flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()}</span>
            <span className="flex items-center gap-1">
              {" "}
              <svg
                width="20"
                height="20"
                viewBox="0 -0.5 25 25"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-primary"
              >
                <path
                  d="M12.5 6.25C12.9142 6.25 13.25 5.91421 13.25 5.5C13.25 5.08579 12.9142 4.75 12.5 4.75V6.25ZM20.25 12.5C20.25 12.0858 19.9142 11.75 19.5 11.75C19.0858 11.75 18.75 12.0858 18.75 12.5H20.25ZM19.5 6.25C19.9142 6.25 20.25 5.91421 20.25 5.5C20.25 5.08579 19.9142 4.75 19.5 4.75V6.25ZM15.412 4.75C14.9978 4.75 14.662 5.08579 14.662 5.5C14.662 5.91421 14.9978 6.25 15.412 6.25V4.75ZM20.25 5.5C20.25 5.08579 19.9142 4.75 19.5 4.75C19.0858 4.75 18.75 5.08579 18.75 5.5H20.25ZM18.75 9.641C18.75 10.0552 19.0858 10.391 19.5 10.391C19.9142 10.391 20.25 10.0552 20.25 9.641H18.75ZM20.0303 6.03033C20.3232 5.73744 20.3232 5.26256 20.0303 4.96967C19.7374 4.67678 19.2626 4.67678 18.9697 4.96967L20.0303 6.03033ZM11.9697 11.9697C11.6768 12.2626 11.6768 12.7374 11.9697 13.0303C12.2626 13.3232 12.7374 13.3232 13.0303 13.0303L11.9697 11.9697ZM12.5 4.75H9.5V6.25H12.5V4.75ZM9.5 4.75C6.87665 4.75 4.75 6.87665 4.75 9.5H6.25C6.25 7.70507 7.70507 6.25 9.5 6.25V4.75ZM4.75 9.5V15.5H6.25V9.5H4.75ZM4.75 15.5C4.75 18.1234 6.87665 20.25 9.5 20.25V18.75C7.70507 18.75 6.25 17.2949 6.25 15.5H4.75ZM9.5 20.25H15.5V18.75H9.5V20.25ZM15.5 20.25C18.1234 20.25 20.25 18.1234 20.25 15.5H18.75C18.75 17.2949 17.2949 18.75 15.5 18.75V20.25ZM20.25 15.5V12.5H18.75V15.5H20.25ZM19.5 4.75H15.412V6.25H19.5V4.75ZM18.75 5.5V9.641H20.25V5.5H18.75ZM18.9697 4.96967L11.9697 11.9697L13.0303 13.0303L20.0303 6.03033L18.9697 4.96967Z"
                  fill="currentColor"
                />
              </svg>{" "}
              Sharefast
            </span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="#">Privacy</Link>
            <Link href="#">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
