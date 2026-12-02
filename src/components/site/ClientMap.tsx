import { ClientOnly } from "@tanstack/react-router";
import { lazy, Suspense, type ComponentProps } from "react";

const MapView = lazy(() => import("./MapView"));

export function ClientMap(props: ComponentProps<typeof MapView>) {
  const fallback = <div className="h-full min-h-64 w-full animate-pulse rounded-2xl bg-muted" />;
  return (
    <ClientOnly fallback={fallback}>
      <Suspense fallback={fallback}>
        <MapView {...props} />
      </Suspense>
    </ClientOnly>
  );
}
