import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Eye, EyeOff } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import {
  CLAT_PAGE_VISIBILITY_QUERY_KEY,
  readClatPageVisibility,
  updateClatPageVisibility,
} from "@/lib/clatPageVisibility";

export default function ClatPageVisibilityControl() {
  const queryClient = useQueryClient();
  const visibility = useQuery({
    queryKey: CLAT_PAGE_VISIBILITY_QUERY_KEY,
    queryFn: readClatPageVisibility,
    retry: false,
  });

  const updateVisibility = useMutation({
    mutationFn: updateClatPageVisibility,
    onSuccess: async (_result, isVisible) => {
      queryClient.setQueryData(CLAT_PAGE_VISIBILITY_QUERY_KEY, isVisible);
    },
  });

  const status = updateVisibility.isError
    ? "Could not save the visibility change. Try again."
    : visibility.isPending
      ? "Loading visibility…"
      : visibility.isError
        ? "Visibility status is unavailable."
        : visibility.data
          ? "Shown to visitors"
          : "Hidden from visitors";

  return (
    <section className="mb-3 rounded-xl border border-border/70 bg-surface-2/60 px-4 py-3">
      <div className="flex items-center gap-3">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border/70 bg-surface-3/70">
          {visibility.data ? (
            <Eye className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
          ) : (
            <EyeOff className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
          )}
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="text-[12.5px] font-semibold tracking-tight text-foreground">CLAT AIR 63 profile</h2>
          <p className="text-[11px] text-muted-foreground">Control whether visitors can view the public page.</p>
        </div>
        <Switch
          checked={visibility.data === true}
          onCheckedChange={(checked) => updateVisibility.mutate(checked)}
          disabled={visibility.isPending || visibility.isError || updateVisibility.isPending}
          aria-label="Show CLAT AIR 63 page to visitors"
        />
      </div>
      <p className="ml-11 mt-2 text-[11px] text-muted-foreground" role="status" aria-live="polite">
        {status}
      </p>
    </section>
  );
}