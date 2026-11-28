"use client"

import type { CSSProperties } from "react"

import { useTranslation } from "@/lib/i18n/use-translation"

import { STACK_CATEGORIES, TECH_STACK } from "../data/tech-stack"
import type { TechStack as TechStackType } from "../types/tech-stack"
import { Panel, PanelHeader, PanelTitle } from "./panel"

export function TechStack() {
  const { t } = useTranslation()
  const grouped = groupByCategory(TECH_STACK)

  return (
    <Panel id="stack">
      <PanelHeader>
        <PanelTitle>{t.techStack.title}</PanelTitle>
      </PanelHeader>

      <div className="relative [--badge-height:--spacing(6)] [--col-left-width:--spacing(48)]">
        <div
          className="pointer-events-none absolute inset-y-0 left-(--col-left-width) -z-1 w-px bg-[linear-gradient(to_bottom,var(--line)_4px,transparent_2px)] bg-size-[1px_6px] bg-repeat-y max-sm:hidden"
          aria-hidden
        />

        {STACK_CATEGORIES.map((category, index) => {
          const items = grouped[category]
          if (!items || items.length === 0) return null

          return (
            <div
              key={category}
              className="grid items-start gap-y-2 border-b border-line py-4 last:border-none sm:grid-cols-[var(--col-left-width)_1fr]"
            >
              <div className="pl-4 text-sm/[--badge-height] text-muted-foreground">
                <span className="mr-1.5 font-mono text-muted-foreground select-none">
                  {(index + 1).toString().padStart(2, "0")}
                </span>
                {category}
              </div>

              <ul className="flex flex-wrap gap-1.5 px-4">
                {items.map((tech) => (
                  <li key={tech.key} className="flex">
                    <a
                      href={tech.href}
                      target="_blank"
                      rel="noopener"
                      className="flex h-(--badge-height) items-center justify-center gap-1.5 rounded-lg bg-muted/60 px-1.75 font-mono text-xs text-foreground inset-ring-1 inset-ring-border transition-colors hover:bg-muted/90 [&_svg]:pointer-events-none [&_svg]:size-3.5 [&_svg]:shrink-0"
                    >
                      {tech.iconId === "chatgpt" ? (
                        <>
                          <img
                            src="/icons/chatgpt-light.svg"
                            alt=""
                            aria-hidden
                            className="size-4.5 shrink-0 scale-[1.35] dark:hidden"
                          />

                          <img
                            src="/icons/chatgpt-dark.svg"
                            alt=""
                            aria-hidden
                            className="hidden size-4.5 shrink-0 scale-[1.35] dark:block"
                          />
                        </>
                      ) : tech.iconId === "vscode" ? (
                        // <img
                        //   src="/icons/vscode-original.svg"
                        //   alt=""
                        //   width={16}
                        //   height={16}
                        //   aria-hidden
                        //   className="size-4 shrink-0 object-contain"
                        // />
                        <>
                          <img
                            src="/icons/vscode-plain.svg"
                            alt=""
                            aria-hidden
                            className="size-4 shrink-0 object-contain dark:hidden"
                          />
                          <img
                            src="/icons/vscode-alt.svg"
                            alt=""
                            aria-hidden
                            className="hidden size-4 shrink-0 object-contain dark:block"
                          />
                        </>
                      ) : (
                        <svg
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                          className="size-3.5 shrink-0 [color:var(--tech-icon-color)] dark:[color:var(--tech-icon-dark-color)]"
                          style={
                            {
                              "--tech-icon-color": tech.color,
                              "--tech-icon-dark-color":
                                tech.darkColor ?? tech.color,
                            } as CSSProperties
                          }
                        >
                          <use
                            href={`/icons/tech-stack-v1.svg#${tech.iconId}`}
                          />
                        </svg>
                      )}
                      {tech.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>
    </Panel>
  )
}

function groupByCategory(
  items: TechStackType[]
): Record<string, TechStackType[]> {
  return items.reduce<Record<string, TechStackType[]>>((acc, item) => {
    for (const category of item.categories) {
      ;(acc[category] ??= []).push(item)
    }
    return acc
  }, {})
}
