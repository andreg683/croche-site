import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { getAllBlocks } from "@/lib/content.functions";
import { CUSTOM_SCRIPTS_KEY } from "@/lib/blocks";

const MARKER = "data-custom-head-script";

/**
 * Injeta o HTML/script salvo pelo admin (content_blocks -> custom_scripts)
 * dentro do <head> em todas as rotas do site.
 */
export function CustomHeadScripts() {
  const { data } = useQuery({
    queryKey: ["content-blocks"],
    queryFn: () => getAllBlocks(),
    staleTime: 60_000,
  });

  const raw = data?.[CUSTOM_SCRIPTS_KEY]?.["head_scripts"];
  const html = typeof raw === "string" ? raw.trim() : "";

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.head.querySelectorAll(`[${MARKER}]`).forEach((node) => node.remove());
    if (!html) return;

    const template = document.createElement("template");
    template.innerHTML = html;

    const inserted: Element[] = [];
    for (const node of Array.from(template.content.children)) {
      let element: Element;
      if (node.tagName === "SCRIPT") {
        const script = document.createElement("script");
        for (const attr of Array.from(node.attributes)) {
          script.setAttribute(attr.name, attr.value);
        }
        script.text = node.textContent ?? "";
        element = script;
      } else {
        element = node.cloneNode(true) as Element;
      }
      element.setAttribute(MARKER, "true");
      document.head.appendChild(element);
      inserted.push(element);
    }

    return () => {
      for (const element of inserted) element.remove();
    };
  }, [html]);

  return null;
}
