import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ThemeToggle } from "@/components/theme-toggle";

const { setTheme } = vi.hoisted(() => ({ setTheme: vi.fn() }));
vi.mock("next-themes", () => ({ useTheme: () => ({ theme: "dark", setTheme }) }));

afterEach(() => {
  cleanup();
  setTheme.mockClear();
});

describe("Theme choices", () => {
  it.each([
    ["Light", "light"],
    ["Dark", "dark"],
    ["Follow device", "system"],
  ])("selects %s explicitly", async (label, value) => {
    render(<ThemeToggle />);
    fireEvent.keyDown(screen.getByRole("button", { name: "Toggle theme" }), { key: "Enter" });
    const choice = await screen.findByRole("menuitemradio", { name: label });
    fireEvent.click(choice);
    expect(setTheme).toHaveBeenCalledWith(value);
  });
});
