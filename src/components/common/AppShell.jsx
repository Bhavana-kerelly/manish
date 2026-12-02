/**
 * Root structural layout wrapper. Future persistent navigation and footer
 * components will mount here cleanly across routes.
 */
export function AppShell({ children }) {
  return (
    <div className="relative min-h-dvh w-full bg-canvas text-ink">
      {children}
    </div>
  );
}
