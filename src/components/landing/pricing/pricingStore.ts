import { useSyncExternalStore } from "react";
import type { Billing, Currency } from "../constants/pricing";

type Listener = () => void;

interface State {
  currency: Currency;
  billing: Billing;
}

let state: State = { currency: "USD", billing: "monthly" };
const listeners = new Set<Listener>();

function emit() {
  for (const l of listeners) l();
}

export const pricingStore = {
  getCurrency: () => state.currency,
  getBilling: () => state.billing,
  setCurrency(c: Currency) {
    if (state.currency === c) return;
    state = { ...state, currency: c };
    emit();
  },
  setBilling(b: Billing) {
    if (state.billing === b) return;
    state = { ...state, billing: b };
    emit();
  },
  subscribe(fn: Listener) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },
};

const subscribe = (l: Listener) => pricingStore.subscribe(l);

export function useCurrency(): Currency {
  return useSyncExternalStore(
    subscribe,
    pricingStore.getCurrency,
    pricingStore.getCurrency,
  );
}
export function useBilling(): Billing {
  return useSyncExternalStore(
    subscribe,
    pricingStore.getBilling,
    pricingStore.getBilling,
  );
}
