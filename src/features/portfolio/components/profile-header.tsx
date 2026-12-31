import Image from "next/image";

import { USER } from "@/features/portfolio/data/user";
import { FlipSentences } from "@/registry/flip-sentences";

import { PronounceMyName } from "./pronounce-my-name";
import { VerifiedIcon } from "./verified-icon";

export function ProfileHeader() {
  return (
    <div className="screen-line-after flex border-x border-edge">
      <div className="shrink-0 border-r border-edge">
        <div className="mx-0.5 my-[3px]">
          <div className="relative size-32 overflow-hidden rounded-full bg-zinc-200 ring-1 ring-zinc-300 ring-offset-2 ring-offset-background transition-[box-shadow] duration-200 select-none hover:ring-zinc-400 sm:size-40 dark:bg-zinc-800 dark:ring-zinc-600 dark:hover:ring-zinc-500">
            <Image
              src={USER.avatar}
              alt={`${USER.displayName}'s avatar`}
              fill
              className="object-cover object-[center_15%] contrast-[1.05] dark:contrast-100"
              sizes="(max-width: 640px) 128px, 160px"
              priority
              unoptimized
            />
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col">
        <div className="flex grow items-end pb-1 pl-4">
          <div
            className="line-clamp-1 font-mono text-xs text-muted-foreground select-none max-sm:hidden"
            aria-hidden
          >
            $ whoami
          </div>
        </div>

        <div className="border-t border-edge">
          <div className="flex items-center gap-2 pl-4">
            <h1 className="-translate-y-px text-3xl font-semibold">
              {USER.displayName}
            </h1>

            <VerifiedIcon
              className="size-4.5 text-info select-none"
              aria-label="Verified"
            />

            {USER.namePronunciationUrl && (
              <PronounceMyName
                namePronunciationUrl={USER.namePronunciationUrl}
              />
            )}
          </div>

          <div className="h-12.5 border-t border-edge py-1 pl-4 sm:h-9">
            <FlipSentences
              className="font-mono text-sm text-balance text-muted-foreground"
              variants={{
                initial: { y: -10, opacity: 0 },
                animate: { y: -1, opacity: 1 },
                exit: { y: 10, opacity: 0 },
              }}
            >
              {USER.flipSentences}
            </FlipSentences>
          </div>
        </div>
      </div>
    </div>
  );
}