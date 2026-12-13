import type { PropsWithChildren } from "react";
import { Contact } from "@/components/contact";
import { CustomCursor } from "@/components/custom-cursor";
import { LayoutReadiness } from "@/components/motion/layout-readiness";
import { MotionProvider } from "@/components/motion/motion-provider";
import { SiteHeader } from "@/components/site-header";
import { JsonLd } from "@/components/subpage/json-ld";

/** Header, main content and the shared contact footer for every inner page. */
export function SubpageShell({ children, jsonLd }: PropsWithChildren<{ jsonLd: object }>) {
  return (
    <MotionProvider>
      <JsonLd data={jsonLd} />
      <LayoutReadiness />
      <CustomCursor />
      <SiteHeader />
      <main className="subpage">{children}</main>
      <Contact />
    </MotionProvider>
  );
}
