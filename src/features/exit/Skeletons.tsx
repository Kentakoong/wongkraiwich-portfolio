import type { CSSProperties, ReactNode } from "react";

import { GitHub } from "@/components/icons/social/GitHub";
import { LinkedIn } from "@/components/icons/social/LinkedIn";
import { cn } from "@/lib/utils";

import type { Layout } from "./destinations";

/*
 * Outlines of the pages we hand off to, drawn in placeholder blocks the way
 * those sites draw their own loading states. Rough on purpose: enough that
 * the page you land on feels like where you were already going. Colours come
 * from the overlay's --exit-* variables (destinations.ts).
 */

/** A placeholder block with a shimmer */
const Bone = ({
  className,
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) => (
  <span className={cn("exit-bone block rounded-md", className)} style={style} />
);

/** A section that rises in, `i`-th in line */
const Rise = ({
  i,
  className,
  children,
}: {
  i: number;
  className?: string;
  children: ReactNode;
}) => (
  <div
    className={cn("exit-rise", className)}
    style={{ "--i": i } as CSSProperties}
  >
    {children}
  </div>
);

/** A card on the site's surface colour */
const Card = ({
  className,
  children,
}: {
  className?: string;
  children?: ReactNode;
}) => (
  <div
    className={cn(
      "rounded-lg border border-(--exit-border) bg-(--exit-surface)",
      className
    )}
  >
    {children}
  </div>
);

/** Lines of text of varying length */
const Lines = ({ count, className }: { count: number; className?: string }) => (
  <div className={cn("space-y-2.5", className)}>
    {Array.from({ length: count }, (_, i) => (
      <Bone
        className={cn("h-3", ["w-full", "w-11/12", "w-4/5", "w-2/3"][i % 4])}
        key={i}
      />
    ))}
  </div>
);

function GitHubHeader() {
  return (
    <Rise
      className="flex h-16 items-center gap-4 border-b border-(--exit-border) bg-(--exit-surface) px-4 md:px-6"
      i={0}
    >
      <GitHub className="size-8 opacity-80" />
      <Bone className="h-4 w-24" />
      <Bone className="ml-auto hidden h-8 w-64 rounded-md md:block" />
      <Bone className="ml-auto size-8 rounded-full md:ml-0" />
    </Rise>
  );
}

function GitHubProfile() {
  return (
    <>
      <GitHubHeader />
      <div className="mx-auto flex max-w-[1280px] flex-col gap-6 p-4 md:flex-row md:gap-8 md:p-8">
        <Rise className="flex gap-4 md:w-[296px] md:shrink-0 md:flex-col" i={1}>
          <Bone className="size-20 shrink-0 rounded-full md:size-[296px]" />
          <div className="flex-1 space-y-2.5 pt-2">
            <Bone className="h-6 w-48" />
            <Bone className="h-4 w-32" />
            <Bone className="mt-4 hidden h-8 w-full md:block" />
            <Lines className="hidden pt-2 md:block" count={3} />
          </div>
        </Rise>
        <div className="flex-1 space-y-6">
          <Rise
            className="flex gap-6 border-b border-(--exit-border) pb-3"
            i={2}
          >
            {[16, 24, 20, 20, 16].map((w, i) => (
              <Bone className="h-4" key={i} style={{ width: w * 4 }} />
            ))}
          </Rise>
          <Rise className="space-y-3" i={3}>
            <Bone className="h-4 w-40" />
            <div className="grid gap-4 sm:grid-cols-2">
              {Array.from({ length: 6 }, (_, i) => (
                <Card className="space-y-3 p-4" key={i}>
                  <Bone className="h-4 w-1/2 bg-(--exit-accent)/25" />
                  <Lines count={2} />
                  <Bone className="h-3 w-24" />
                </Card>
              ))}
            </div>
          </Rise>
          <Rise i={4}>
            <Card className="h-32" />
          </Rise>
        </div>
      </div>
    </>
  );
}

function GitHubRepo() {
  return (
    <>
      <GitHubHeader />
      <Rise
        className="space-y-4 border-b border-(--exit-border) bg-(--exit-surface) px-4 pt-4 md:px-8"
        i={1}
      >
        <Bone className="h-5 w-56" />
        <div className="flex gap-6 pb-3">
          {[14, 16, 20, 18, 14].map((w, i) => (
            <Bone className="h-4" key={i} style={{ width: w * 4 }} />
          ))}
        </div>
      </Rise>
      <div className="mx-auto flex max-w-[1280px] flex-col gap-6 p-4 md:flex-row md:p-8">
        <div className="flex-1 space-y-4">
          <Rise className="flex gap-2" i={2}>
            <Bone className="h-8 w-28" />
            <Bone className="h-8 w-20" />
            <Bone className="ml-auto h-8 w-24 bg-(--exit-accent)/60" />
          </Rise>
          <Rise i={3}>
            <Card className="divide-y divide-(--exit-border) overflow-hidden">
              {Array.from({ length: 8 }, (_, i) => (
                <div
                  className="flex items-center gap-3 bg-(--exit-bg) px-4 py-2.5"
                  key={i}
                >
                  <Bone className="size-4 rounded-sm" />
                  <Bone
                    className="h-3"
                    style={{ width: 80 + ((i * 37) % 90) }}
                  />
                  <Bone className="ml-auto hidden h-3 w-48 md:block" />
                </div>
              ))}
            </Card>
          </Rise>
          <Rise i={4}>
            <Card className="space-y-4 bg-(--exit-bg) p-6">
              <Bone className="h-6 w-40" />
              <Lines count={6} />
            </Card>
          </Rise>
        </div>
        <Rise className="space-y-3 md:w-[296px]" i={3}>
          <Bone className="h-4 w-16" />
          <Lines count={3} />
          <Bone className="h-3 w-32" />
          <Bone className="h-3 w-24" />
        </Rise>
      </div>
    </>
  );
}

function LinkedInProfile() {
  return (
    <>
      <Rise
        className="flex h-[52px] items-center gap-3 border-b border-(--exit-border) bg-(--exit-surface) px-4 md:px-[max(1rem,calc(50%-564px))]"
        i={0}
      >
        <LinkedIn className="size-8 fill-(--exit-accent)" />
        <Bone className="h-8 w-60 rounded-sm" />
        <div className="ml-auto hidden gap-8 md:flex">
          {Array.from({ length: 5 }, (_, i) => (
            <Bone className="size-6 rounded-sm" key={i} />
          ))}
        </div>
      </Rise>
      <div className="mx-auto flex max-w-[1128px] gap-6 p-4 md:py-6">
        <div className="flex-1 space-y-2">
          <Rise i={1}>
            <Card className="overflow-hidden">
              <div className="h-28 bg-(--exit-accent)/20 md:h-[200px]" />
              <div className="px-6 pb-6">
                <Bone className="-mt-16 size-32 rounded-full border-4 border-(--exit-surface) md:-mt-24 md:size-40" />
                <div className="mt-4 space-y-2.5">
                  <Bone className="h-6 w-56" />
                  <Bone className="h-4 w-80 max-w-full" />
                  <Bone className="h-3 w-48" />
                </div>
                <div className="mt-4 flex gap-2">
                  <span className="h-8 w-24 rounded-full bg-(--exit-accent)" />
                  <span className="h-8 w-28 rounded-full border border-(--exit-accent)" />
                  <Bone className="h-8 w-20 rounded-full" />
                </div>
              </div>
            </Card>
          </Rise>
          <Rise i={2}>
            <Card className="space-y-4 p-6">
              <Bone className="h-5 w-24" />
              <Lines count={4} />
            </Card>
          </Rise>
          <Rise i={3}>
            <Card className="space-y-5 p-6">
              <Bone className="h-5 w-28" />
              {Array.from({ length: 3 }, (_, i) => (
                <div className="flex gap-3" key={i}>
                  <Bone className="size-12 shrink-0 rounded-sm" />
                  <div className="flex-1 space-y-2">
                    <Bone className="h-4 w-48" />
                    <Bone className="h-3 w-36" />
                    <Bone className="h-3 w-24" />
                  </div>
                </div>
              ))}
            </Card>
          </Rise>
        </div>
        <Rise className="hidden w-[300px] shrink-0 space-y-2 md:block" i={2}>
          {[3, 5].map((rows, i) => (
            <Card className="space-y-4 p-4" key={i}>
              <Bone className="h-4 w-32" />
              {Array.from({ length: rows }, (_, j) => (
                <div className="flex gap-3" key={j}>
                  <Bone className="size-12 shrink-0 rounded-full" />
                  <div className="flex-1 space-y-2 pt-1">
                    <Bone className="h-3 w-3/4" />
                    <Bone className="h-3 w-1/2" />
                  </div>
                </div>
              ))}
            </Card>
          ))}
        </Rise>
      </div>
    </>
  );
}

function NpmPackage() {
  return (
    <>
      <Rise i={0}>
        <div className="h-2 bg-linear-to-r from-[#fb8817] via-[#e02aff] to-[#ff4b01]" />
        <div className="flex h-16 items-center gap-4 border-b border-(--exit-border) px-4 md:px-8">
          <span className="rounded-sm bg-(--exit-accent) px-2 py-1 font-mono text-sm font-bold text-white">
            npm
          </span>
          <Bone className="h-9 flex-1 rounded-sm" />
          <Bone className="hidden h-9 w-24 md:block" />
        </div>
      </Rise>
      <div className="mx-auto max-w-[1200px] p-4 md:p-8">
        <Rise className="space-y-3" i={1}>
          <Bone className="h-7 w-64" />
          <Bone className="h-3 w-48" />
          <div className="flex gap-1 pt-3">
            {[
              "bg-[#ffcd3a]",
              "bg-[#cb3837]",
              "bg-[#c836c3]",
              "bg-[#8956ff]",
              "bg-[#29abe2]",
              "bg-[#43d36d]",
            ].map((tone) => (
              <span className={cn("h-1 flex-1", tone)} key={tone} />
            ))}
          </div>
        </Rise>
        <div className="mt-6 flex flex-col gap-8 md:flex-row">
          <Rise className="flex-1 space-y-4" i={2}>
            <Bone className="h-6 w-40" />
            <Lines count={5} />
            <Card className="h-24" />
            <Lines count={4} />
          </Rise>
          <Rise className="space-y-4 md:w-[340px]" i={3}>
            <Bone className="h-4 w-16" />
            <Card className="flex h-12 items-center px-4">
              <Bone className="h-3 w-3/4" />
            </Card>
            {Array.from({ length: 4 }, (_, i) => (
              <div
                className="space-y-2 border-b border-(--exit-border) pb-3"
                key={i}
              >
                <Bone className="h-3 w-20" />
                <Bone className="h-4 w-32" />
              </div>
            ))}
          </Rise>
        </div>
      </div>
    </>
  );
}

export const skeletons: Record<Layout, () => ReactNode> = {
  "github-profile": GitHubProfile,
  "github-repo": GitHubRepo,
  "linkedin-profile": LinkedInProfile,
  "npm-package": NpmPackage,
};
