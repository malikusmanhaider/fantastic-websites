"use client";

import { useEffect } from "react";

function announce(button: HTMLButtonElement, message: string) {
  let status = button.parentElement?.querySelector<HTMLElement>('[role="status"]');
  if (!status) {
    status = document.createElement("span");
    status.className = "sr-only";
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");
    button.insertAdjacentElement("afterend", status);
  }
  status.textContent = message;
}

export function HtmlPageInteractions({ path }: { path: string }) {
  useEffect(() => {
    const root = Array.from(
      document.querySelectorAll<HTMLElement>("[data-source-html-page]"),
    ).find((element) => element.dataset.sourceHtmlPage === path);
    if (!root) return;

    const updateChecklistCount = () => {
      const checkboxes = Array.from(
        root.querySelectorAll<HTMLInputElement>('input[type="checkbox"]'),
      );
      const checkedCount = checkboxes.filter((checkbox) => checkbox.checked).length;
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let node = walker.nextNode();
      while (node) {
        if (/^\d+ of \d+ checked$/.test(node.textContent?.trim() || "")) {
          node.textContent = `${checkedCount} of ${checkboxes.length} checked`;
        }
        node = walker.nextNode();
      }
    };

    const onChange = () => updateChecklistCount();
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const button = target.closest<HTMLButtonElement>("button");
      if (!button || !root.contains(button)) return;

      const label = button.textContent?.trim().toLowerCase() || "";

      if (button.classList.contains("review-slider__nav")) {
        const track = root.querySelector<HTMLElement>(".review-scroller");
        if (track) {
          track.scrollBy({
            left: (label.includes("‹") ? -1 : 1) * track.clientWidth,
            behavior: "smooth",
          });
        }
        return;
      }

      if (button.classList.contains("review-card__more")) {
        button.remove();
        return;
      }

      if (button.classList.contains("contact-options__trigger")) {
        const contactLink = root.querySelector<HTMLElement>(
          'a[href^="tel:"], a[href^="mailto:"], a[href^="https://wa.me/"]',
        );
        contactLink?.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }

      if (label === "reset") {
        root
          .querySelectorAll<HTMLInputElement>('input[type="checkbox"]')
          .forEach((checkbox) => {
            checkbox.checked = false;
          });
        root.querySelectorAll<HTMLTextAreaElement>("textarea").forEach((field) => {
          field.value = "";
        });
        updateChecklistCount();
        announce(button, "Checklist reset");
        return;
      }

      if (label === "download csv") {
        const csvLink = root.querySelector<HTMLAnchorElement>('a[href*=".csv"]');
        if (csvLink) {
          csvLink.click();
        } else {
          announce(button, "CSV download is unavailable");
        }
        return;
      }

      if (label === "copy summary") {
        const checkboxes = Array.from(
          root.querySelectorAll<HTMLInputElement>('input[type="checkbox"]'),
        );
        const completedItems = checkboxes
          .filter((checkbox) => checkbox.checked)
          .map((checkbox) => checkbox.closest("label")?.textContent?.trim())
          .filter((text): text is string => Boolean(text));
        const summary = [
          `Artwork preflight checklist: ${completedItems.length} of ${checkboxes.length} checked`,
          ...completedItems.map((item) => `- ${item}`),
        ].join("\n");
        void navigator.clipboard
          .writeText(summary)
          .then(() => announce(button, "Checklist summary copied"))
          .catch(() => announce(button, "Could not copy the checklist summary"));
        return;
      }

      if (label === "copy phone" || label === "copy email") {
        const selector =
          label === "copy phone" ? 'a[href^="tel:"]' : 'a[href^="mailto:"]';
        const contactLink = root.querySelector<HTMLAnchorElement>(selector);
        const value = contactLink?.getAttribute("href")?.replace(/^(tel:|mailto:)/, "");
        if (!value) {
          announce(button, "Contact detail unavailable");
          return;
        }
        void navigator.clipboard
          .writeText(value)
          .then(() => announce(button, `${label === "copy phone" ? "Phone" : "Email"} copied`))
          .catch(() => announce(button, "Could not copy contact detail"));
        return;
      }

      if (label === "help me choose") {
        const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
        window.location.href = `${basePath}/request-a-quote`;
        return;
      }

      if (label === "enlarge") {
        const image = button.closest("figure")?.querySelector<HTMLImageElement>("img");
        if (image) window.open(image.currentSrc || image.src, "_blank", "noopener");
      }
    };

    root.addEventListener("change", onChange);
    root.addEventListener("click", onClick);
    if (path === "/tools/artwork-preflight-checklist") updateChecklistCount();

    return () => {
      root.removeEventListener("change", onChange);
      root.removeEventListener("click", onClick);
    };
  }, [path]);

  return null;
}
