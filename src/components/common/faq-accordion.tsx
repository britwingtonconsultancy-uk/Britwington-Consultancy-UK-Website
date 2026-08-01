import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";
import type { FaqItem } from "@/lib/types";

/**
 * FAQ list.
 *
 * Structured data is emitted by the caller (via `FaqJsonLd`) rather than here,
 * so a page that renders several FAQ groups still publishes exactly one
 * `FAQPage` node.
 */
export function FaqAccordion({
  items,
  className,
  idPrefix = "faq",
}: {
  items: FaqItem[];
  className?: string;
  idPrefix?: string;
}) {
  return (
    <Accordion
      // Keeps answers in the DOM behind `hidden="until-found"`, so crawlers can
      // read them and the browser's own find-in-page can expand them.
      hiddenUntilFound
      className={cn(
        "divide-y divide-border/70 overflow-hidden rounded-2xl border border-border/70 bg-card",
        className
      )}
    >
      {items.map((item, index) => (
        <AccordionItem
          key={`${idPrefix}-${index}`}
          value={`${idPrefix}-${index}`}
          className="border-b-0 px-5 sm:px-7"
        >
          <AccordionTrigger className="gap-6 py-5 text-left text-base font-medium hover:no-underline sm:text-[1.0625rem]">
            <span className="flex-1 pr-2 text-balance">{item.question}</span>
          </AccordionTrigger>
          <AccordionContent className="pb-6 text-[0.95rem] leading-relaxed text-muted-foreground">
            <p>{item.answer}</p>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
