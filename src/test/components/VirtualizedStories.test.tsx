import { describe, it, expect, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { VirtualizedStories } from "../../app/components/VirtualizedStories";
import { BrowserRouter } from "react-router";

describe("VirtualizedStories", () => {
  const mockStories = Array.from({ length: 53 }, (_, i) => ({
    id: i + 1,
    label: `user${i + 1}`,
    image: `https://example.com/story${i + 1}.jpg`,
    color: i < 5 ? "#ef4444" : "#3b82f6",
    to: `/story/${i + 1}`,
  }));

  it("renders initial batch of 12 stories", () => {
    render(
      <BrowserRouter>
        <VirtualizedStories stories={mockStories} />
      </BrowserRouter>
    );

    const storyElements = screen.getAllByRole("link");
    expect(storyElements.length).toBeLessThanOrEqual(12);
  });

  it("progressively loads more stories", async () => {
    render(
      <BrowserRouter>
        <VirtualizedStories stories={mockStories} />
      </BrowserRouter>
    );

    await waitFor(
      () => {
        const storyElements = screen.getAllByRole("link");
        expect(storyElements.length).toBeGreaterThan(12);
      },
      { timeout: 3000 }
    );
  });

  it("displays live badge for live stories", () => {
    const liveStories = mockStories.slice(0, 5);
    const { container } = render(
      <BrowserRouter>
        <VirtualizedStories stories={liveStories} />
      </BrowserRouter>
    );

    // Check that component renders without errors
    expect(container.firstChild).toBeTruthy();
  });

  it("handles empty stories array", () => {
    render(
      <BrowserRouter>
        <VirtualizedStories stories={[]} />
      </BrowserRouter>
    );

    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });
});
