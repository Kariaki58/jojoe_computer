import { scrollToId } from "@/lib/utils";

/**
 * Lightweight bridge between the Services section and the Contact form.
 * Clicking "Learn more" on a service pre-selects it in the enquiry form and
 * scrolls the visitor there — no global state library required.
 */
export const SERVICE_REQUEST_EVENT = "jojoe:service-request";

export function requestService(serviceId: string): void {
  window.dispatchEvent(
    new CustomEvent<string>(SERVICE_REQUEST_EVENT, { detail: serviceId }),
  );
  scrollToId("contact");
}

export function onServiceRequest(handler: (serviceId: string) => void) {
  const listener = (event: Event) => {
    handler((event as CustomEvent<string>).detail);
  };

  window.addEventListener(SERVICE_REQUEST_EVENT, listener);
  return () => window.removeEventListener(SERVICE_REQUEST_EVENT, listener);
}
