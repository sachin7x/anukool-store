import React from 'react';

// Layout-matching skeleton while a lazy page chunk loads: reserved blocks
// in the final page shape, no spinner and no blank rectangles.
export function PageSkeleton() {
  return (
    <div className="page-skeleton wrap" role="status" aria-label="Loading page" aria-busy="true">
      <div className="skeleton-block skeleton-hero" aria-hidden="true" />
      <div className="skeleton-grid" aria-hidden="true">
        <div className="skeleton-block skeleton-card" />
        <div className="skeleton-block skeleton-card" />
        <div className="skeleton-block skeleton-card" />
        <div className="skeleton-block skeleton-card" />
      </div>
      <span className="sr-only">Loading page</span>
    </div>
  );
}
export const AnukoolLoadingSpinner = PageSkeleton;

// Legacy exports kept as no-ops: the consistent site shell (announcement,
// header, footer) is rendered once by App on every shopper page.
export function AnukoolPageHeader() { return null; }
export function AnukoolPageFooter() { return null; }
