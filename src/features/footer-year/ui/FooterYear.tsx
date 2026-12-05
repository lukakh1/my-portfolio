"use client";

export function FooterYear() {
  // The page is static: a build from December hydrating in January would
  // otherwise log a mismatch for this one node.
  return (
    <span id="year" suppressHydrationWarning>
      {new Date().getFullYear()}
    </span>
  );
}
