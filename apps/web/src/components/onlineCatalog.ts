import { useEffect, useState } from "react";
import type { Offer, Product } from "@salon/booking";
import { isPrelaunch } from "../data/content";
import { provider } from "../booking/provider";

/**
 * From the booking system: the products sold online (so each can show "Buy online") and the offers customers claim
 * when booking. None pre-launch, and no products in demo mode or when the salon sells them only in person.
 * Undefined until known.
 */
export interface Online {
  products: Product[];
  claimable: Offer[];
}
export const NOTHING_ONLINE: Online = { products: [], claimable: [] };

export function useOnline(): Online | undefined {
  const [online, setOnline] = useState<Online | undefined>(isPrelaunch ? NOTHING_ONLINE : undefined);
  useEffect(() => {
    if (isPrelaunch) return;
    let cancelled = false;
    provider.getCatalog().then(
      (c) =>
        !cancelled &&
        setOnline({
          products: provider.buyProducts ? (c.products ?? []).filter((p) => p.kind !== "retail") : [],
          claimable: (c.offers ?? []).filter((o) => o.claim),
        }),
      () => !cancelled && setOnline(NOTHING_ONLINE),
    );
    return () => {
      cancelled = true;
    };
  }, []);
  return online;
}
