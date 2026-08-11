"use client";

type StatusBannerProps = {
  variant: "error" | "success" | "progress";
  title?: string;
  children: React.ReactNode;
};

const VARIANT_STYLES: Record<StatusBannerProps["variant"], string> = {
  error: "border-solid border-accent bg-black/20",
  success: "border-solid border-primary bg-black/20",
  progress: "border-dashed border-primary/50 bg-black/10",
};

const TITLE_COLORS: Record<StatusBannerProps["variant"], string> = {
  error: "text-accent",
  success: "text-primary",
  progress: "text-primary",
};

const DEFAULTS: Record<StatusBannerProps["variant"], string> = {
  error: "Error",
  success: "Success",
  progress: "",
};

export function StatusBanner({ variant, title, children }: StatusBannerProps) {
  const isError = variant === "error";
  const isProgress = variant === "progress";

  return (
    <div
      role={isError ? "alert" : "status"}
      aria-live={isProgress ? "polite" : "assertive"}
      className={`mb-8 p-6 border-2 ${VARIANT_STYLES[variant]}`}
    >
      {title && (
        <p
          className={`font-ui font-bold uppercase text-sm mb-2 ${TITLE_COLORS[variant]}`}
        >
          {title}
        </p>
      )}
      <p className="font-ui text-white text-sm leading-relaxed">
        {children}
        {isProgress && <span className="animate-terminal-blink">_</span>}
      </p>
    </div>
  );
}

export function ErrorBanner({ children }: { children: React.ReactNode }) {
  return (
    <StatusBanner variant="error" title={DEFAULTS.error}>
      {children}
    </StatusBanner>
  );
}

export function SuccessBanner({ children }: { children: React.ReactNode }) {
  return (
    <StatusBanner variant="success" title={DEFAULTS.success}>
      {children}
    </StatusBanner>
  );
}

export function ProgressBanner({ children }: { children: React.ReactNode }) {
  return (
    <StatusBanner variant="progress">
      {children}
    </StatusBanner>
  );
}
