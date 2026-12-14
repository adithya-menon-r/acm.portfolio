import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Calendar,
  Cpu,
  ExternalLink,
  GraduationCap,
  Library,
  MessageCircle,
  Users,
} from "lucide-react";

export const Route = createFileRoute("/join-us/")({
  component: JoinUsComponent,
});

function BenefitItem({
  icon: Icon,
  title,
  description,
}: {
  icon: any;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-start gap-5 rounded-2xl p-4 transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800/50">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-white">
        <Icon className="h-6 w-6" />
      </div>

      <div>
        <h3 className="mb-1 text-lg font-bold text-zinc-900 dark:text-white">
          {title}
        </h3>
        <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
          {description}
        </p>
      </div>
    </div>
  );
}

function TimelineStep({
  number,
  title,
  children,
  isLast = false,
}: {
  number: string;
  title: string;
  children: React.ReactNode;
  isLast?: boolean;
}) {
  return (
    <div className="relative flex gap-4 md:gap-8">
      <div className="flex shrink-0 flex-col items-center">
        <div className="z-10 flex h-12 w-12 items-center justify-center rounded-full bg-zinc-900 text-xl font-bold text-white shadow-md ring-4 ring-white dark:bg-white dark:text-zinc-900 dark:ring-zinc-900">
          {number}
        </div>
        {!isLast && (
          <div className="absolute top-12 bottom-0 left-6 -ml-[1px] h-full w-0.5 bg-zinc-200 dark:bg-zinc-800" />
        )}
      </div>

      <div className={`flex-1 ${!isLast ? `pb-16` : `pb-0`}`}>
        <div className="pt-1">
          <h3 className="mb-4 text-2xl font-bold text-zinc-900 dark:text-white">
            {title}
          </h3>
          <div className="space-y-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}

function JoinUsComponent() {
  return (
    <div className="min-h-screen bg-white font-sans text-zinc-900 selection:bg-zinc-200 dark:bg-zinc-900 dark:text-white dark:selection:bg-zinc-700">
      <main className="container mx-auto max-w-6xl p-4">
        <section className="border-b border-zinc-100 pt-5 pb-8 dark:border-zinc-800">
          <div className="mb-12 text-center">
            <h2 className="mb-2 text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl dark:text-white">
              Why Join Us?
            </h2>
            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
              Unlock a world of opportunities, from technical skill building to
              networking
            </p>
          </div>

          <div className="grid grid-cols-1 gap-x-4 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
            <BenefitItem
              icon={Library}
              title="ACM Digital Library"
              description="Access the world's largest educational and scientific computing library. Download research papers, journals, and technical resources for free."
            />

            <BenefitItem
              icon={GraduationCap}
              title="Summer & Winter Schools"
              description="Get exclusive discounts on ACM India Summer & Winter Schools. Attend 2-week immersive learning programs at top institutes in India."
            />

            <BenefitItem
              icon={BookOpen}
              title="Student Magazine (XRDS)"
              description="Get a subscription to XRDS: Crossroads, the ACM magazine written specifically for students, covering industry trends and career advice."
            />

            <BenefitItem
              icon={Users}
              title="Community"
              description="Network with like minded individuals, seniors, and industry experts. Build connections that last a lifetime."
            />

            <BenefitItem
              icon={Cpu}
              title="Projects & Skill Building"
              description="Work on cutting edge open-source projects while gaining valuable technical and management experience."
            />

            <BenefitItem
              icon={Calendar}
              title="Event Organization"
              description="Take the lead. Organize workshops, hackathons, and tech talks. Build leadership on your resume."
            />
          </div>
        </section>

        <section className="pt-10 pb-10 md:pb-14">
          <div className="mb-12 text-center">
            <h2 className="mb-2 text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl dark:text-white">
              How to Join
            </h2>
            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
              Choose the path that fits you
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-[1fr_auto_1fr] md:gap-12">
            {/* Left half: ACM Member Registration */}
            <div>
              <div className="mb-10 flex items-start gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-white">
                  <BadgeCheck className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="mb-1 text-2xl font-bold text-zinc-900 dark:text-white">
                    ACM Member Registration
                  </h3>
                  <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                    For those interested in joining as an ACM Member to conduct
                    events and workshops.
                  </p>
                </div>
              </div>

              <TimelineStep number="1" title="Get ACM India Student Membership">
                <p>
                  Purchase the ACM India Student Membership (₹1500) from the
                  official ACM India website.
                </p>
                <div className="mt-2 flex items-start gap-2">
                  <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-zinc-400" />
                  <p>
                    <a
                      href="https://india.acm.org/membership"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-blue-600 hover:underline dark:text-blue-400"
                    >
                      india.acm.org/membership{" "}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </p>
                </div>
              </TimelineStep>

              <TimelineStep number="2" title="Get your ACM Registration Number">
                <p>
                  Once your membership is active, note down your ACM
                  Registration Number. You will need it in the next step.
                </p>
              </TimelineStep>

              <TimelineStep number="3" title="Fill out the Form" isLast={true}>
                <p>
                  Submit your details along with your ACM Registration Number
                  in the form below.
                </p>
                <div className="mt-2 flex items-start gap-2">
                  <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-zinc-400" />
                  <p>
                    <a
                      href="https://forms.cloud.microsoft/r/VGNJa9aDse"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-blue-600 hover:underline dark:text-blue-400"
                    >
                      Registration Form Link{" "}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-zinc-400" />
                  <span>We will add you to the chapter group.</span>
                </div>
              </TimelineStep>
            </div>

            {/* Divider */}
            <div className="flex items-center gap-4 md:flex-col">
              <div className="h-px flex-1 bg-zinc-200 md:h-auto md:w-px dark:bg-zinc-800" />
              <span className="text-sm font-semibold tracking-widest text-zinc-400 uppercase">
                Or
              </span>
              <div className="h-px flex-1 bg-zinc-200 md:h-auto md:w-px dark:bg-zinc-800" />
            </div>

            {/* Right half: WhatsApp Open Discussion Forum */}
            <div>
              <div className="mb-8 flex items-start gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-white">
                  <MessageCircle className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="mb-1 text-2xl font-bold text-zinc-900 dark:text-white">
                    Open Discussion Forum
                  </h3>
                  <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                    Want to be part of the conversation? Join our WhatsApp
                    group to discuss tech, ask questions and stay updated on
                    upcoming events.
                  </p>
                </div>
              </div>

              <a
                href="https://chat.whatsapp.com/KhR0hv9SlTrBISXqrYSWQ4?mode=gi_t"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-5 py-3 font-semibold text-white shadow-md transition-colors hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                <MessageCircle className="h-5 w-5" />
                Join the WhatsApp Group
                <ExternalLink className="h-4 w-4" />
              </a>

              <div className="mt-8 rounded-2xl border border-zinc-200 bg-zinc-50 p-5 dark:border-zinc-800 dark:bg-zinc-800/50">
                <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                  If you haven't already, please spread the word and share this
                  group link with your friends, class groups, and batch groups.
                  🔗
                </p>
                <a
                  href="https://chat.whatsapp.com/KhR0hv9SlTrBISXqrYSWQ4?mode=gi_t"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-2 font-semibold text-green-600 hover:underline dark:text-green-500"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  Click here to join the community
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
