import { act, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { ProjectsSection } from "@/components/projects-section";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

it("reveals a pending milestone when it receives keyboard focus", () => {
  class Observer {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  vi.stubGlobal("ResizeObserver", Observer);
  vi.stubGlobal("IntersectionObserver", Observer);
  vi.stubGlobal("matchMedia", () => ({ matches: false }));
  vi.spyOn(Element.prototype, "getBoundingClientRect").mockReturnValue({
    top: window.innerHeight + 100,
  } as DOMRect);

  const { container } = render(<ProjectsSection />);
  const milestone = container.querySelector<HTMLElement>(".milestone")!;
  expect(milestone.getAttribute("data-reveal")).toBe("pending");

  const summary = milestone.querySelector("summary")!;
  summary.tabIndex = 0;
  act(() => summary.focus());
  expect(milestone.hasAttribute("data-reveal")).toBe(false);
});
