import { beforeEach, describe, expect, it, vi } from "vitest";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ClatPageVisibilityControl from "./ClatPageVisibilityControl";

const visibilityMocks = vi.hoisted(() => ({ read: vi.fn(), update: vi.fn() }));

vi.mock("@/lib/clatPageVisibility", () => ({
  CLAT_PAGE_VISIBILITY_QUERY_KEY: ["site-page-visibility", "clat-air-63"],
  readClatPageVisibility: visibilityMocks.read,
  updateClatPageVisibility: visibilityMocks.update,
}));

describe("CLAT profile visibility control", () => {
  beforeEach(() => {
    visibilityMocks.read.mockReset();
    visibilityMocks.update.mockReset();
    visibilityMocks.read.mockResolvedValue(true);
    visibilityMocks.update.mockResolvedValue(undefined);
  });

  it("hides the page from visitors when the admin turns its visibility switch off", async () => {
    const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    render(
      <QueryClientProvider client={client}>
        <ClatPageVisibilityControl />
      </QueryClientProvider>,
    );

    expect(await screen.findByText("Shown to visitors")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("switch", { name: "Show CLAT AIR 63 page to visitors" }));

    await waitFor(() => expect(visibilityMocks.update).toHaveBeenCalledWith(false));
    expect(await screen.findByText("Hidden from visitors")).toBeInTheDocument();
  });
});