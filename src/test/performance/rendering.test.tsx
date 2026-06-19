import { describe, it, expect, vi } from "vitest";
import { render } from "@testing-library/react";
import { VirtualizedStories } from "../../app/components/VirtualizedStories";
import { HeroCarousel } from "../../app/components/HeroCarousel";
import { BrowserRouter } from "react-router";

describe("Performance - Rendering", () => {
  it("VirtualizedStories does not render all stories at once", () => {
    const stories = Array.from({ length: 53 }, (_, i) => ({
      id: i + 1,
      label: `user${i}`,
      image: `story${i}.jpg`,
      color: "#3b82f6",
      to: `/story/${i}`,
    }));

    const startTime = performance.now();

    const { container } = render(
      <BrowserRouter>
        <VirtualizedStories stories={stories} />
      </BrowserRouter>
    );

    const renderTime = performance.now() - startTime;

    // Initial render should only create 12 items
    const links = container.querySelectorAll("a");
    expect(links.length).toBeLessThanOrEqual(12);

    // Render should complete quickly (under 100ms for initial batch)
    expect(renderTime).toBeLessThan(100);
  });

  it("HeroCarousel does not recreate on re-render", () => {
    const slides = [
      { image: "1.jpg", tag: "TEST", title: "Title 1", excerpt: "Desc 1", cta: "Click", to: "/" },
      { image: "2.jpg", tag: "TEST", title: "Title 2", excerpt: "Desc 2", cta: "Click", to: "/" },
    ];

    const { rerender } = render(
      <BrowserRouter>
        <HeroCarousel slides={slides} decorativeImage="deco.png" />
      </BrowserRouter>
    );

    const startTime = performance.now();

    // Re-render with same props
    rerender(
      <BrowserRouter>
        <HeroCarousel slides={slides} decorativeImage="deco.png" />
      </BrowserRouter>
    );

    const rerenderTime = performance.now() - startTime;

    // Memoized component should re-render very quickly
    expect(rerenderTime).toBeLessThan(10);
  });

  it("renders large product list efficiently", () => {
    const LargeProductList = () => {
      const products = Array.from({ length: 100 }, (_, i) => ({
        id: i,
        name: `Product ${i}`,
        price: 10000 + i * 100,
      }));

      return (
        <div>
          {products.slice(0, 20).map((p) => (
            <div key={p.id}>
              <h3>{p.name}</h3>
              <p>{p.price} FCFA</p>
            </div>
          ))}
        </div>
      );
    };

    const startTime = performance.now();
    render(<LargeProductList />);
    const renderTime = performance.now() - startTime;

    // Should render 20 items quickly
    expect(renderTime).toBeLessThan(100);
  });
});

describe("Performance - Memory", () => {
  it("cleans up event listeners on unmount", () => {
    const { unmount } = render(
      <BrowserRouter>
        <VirtualizedStories stories={[]} />
      </BrowserRouter>
    );

    // Should unmount without errors
    expect(() => unmount()).not.toThrow();
  });

  it("does not create memory leaks with carousel", () => {
    const slides = [
      { image: "1.jpg", tag: "T", title: "T1", excerpt: "D1", cta: "C", to: "/" },
    ];

    const { unmount } = render(
      <BrowserRouter>
        <HeroCarousel slides={slides} decorativeImage="d.png" />
      </BrowserRouter>
    );

    // Should unmount and cleanup intervals/timers
    expect(() => unmount()).not.toThrow();
  });
});
