import { ArrowUpRight, CalendarDays, Clock, MapPin } from "lucide-react";
import { Card } from "@/components/ui/card";
import type { UpcomingEvent } from "@/lib/upcoming-events";

export function UpcomingEventCard({ event }: { event: UpcomingEvent }) {
  return (
    <Card className="overflow-hidden rounded-lg border border-zinc-200 bg-white p-0 md:rounded-xl dark:border-zinc-800 dark:bg-zinc-800">
      <div className="grid grid-cols-1 md:grid-cols-2">
        <div className="leading-[0]">
          <img
            src={event.poster}
            alt={`${event.name} poster`}
            className="block aspect-square h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-center gap-5 p-6 md:p-8">
          <div>
            {event.edition && (
              <p className="mb-1 text-xs font-semibold tracking-widest text-violet-700 uppercase">
                {event.edition}
              </p>
            )}
            <h3 className="font-geist text-2xl leading-tight font-bold text-zinc-900 md:text-3xl dark:text-white">
              {event.name}
            </h3>
            <p className="mt-2 text-zinc-600 dark:text-zinc-300">
              {event.tagline}
            </p>
          </div>

          <ul className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
            <li className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4 shrink-0" />
              <span>{event.date}</span>
            </li>
            <li className="flex items-center gap-2">
              <Clock className="h-4 w-4 shrink-0" />
              <span>{event.time}</span>
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0" />
              <span>{event.venue}</span>
            </li>
          </ul>

          {event.highlights && event.highlights.length > 0 && (
            <ul className="space-y-2 border-t border-zinc-200 pt-4 dark:border-zinc-700">
              {event.highlights.map((h) => (
                <li key={h.title}>
                  <p className="font-semibold text-zinc-900 dark:text-white">
                    {h.title}
                  </p>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    {h.detail}
                  </p>
                </li>
              ))}
            </ul>
          )}

          {event.registerUrl && (
            <a
              href={event.registerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-1.5 rounded-full bg-zinc-900 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              Register now
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </Card>
  );
}
