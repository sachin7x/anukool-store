// Instant navigation — no cross-fade ghosting between products/pages.
export function runViewTransition(updateDomCallback) {
  updateDomCallback();
  return { finished: Promise.resolve(), ready: Promise.resolve(), updateCallbackDone: Promise.resolve() };
}
