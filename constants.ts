import { buildWhatsAppLink } from "@/lib/whatsapp";

interface WhatsAppButtonProps {
  message: string;
  label: string;
  variant?: "solid" | "outline";
  className?: string;
}

export default function WhatsAppButton({
  message,
  label,
  variant = "solid",
  className = "",
}: WhatsAppButtonProps) {
  const href = buildWhatsAppLink(message);
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-colors duration-200";
  const styles =
    variant === "solid"
      ? "bg-charcoal text-cream hover:bg-gold"
      : "border border-charcoal text-charcoal hover:border-gold hover:text-gold";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${styles} ${className}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        width="16"
        height="16"
        fill="currentColor"
      >
        <path d="M12.04 2c-5.5 0-9.96 4.46-9.96 9.96 0 1.76.46 3.42 1.27 4.86L2 22l5.3-1.39a9.9 9.9 0 0 0 4.74 1.2h.01c5.5 0 9.96-4.45 9.96-9.95S17.54 2 12.04 2zm5.8 14.15c-.24.68-1.4 1.32-1.93 1.4-.5.08-1.13.11-1.83-.11a16.7 16.7 0 0 1-1.66-.62c-2.93-1.27-4.84-4.2-4.99-4.4-.14-.19-1.2-1.6-1.2-3.05 0-1.45.76-2.16 1.03-2.46.27-.3.6-.37.8-.37.2 0 .4 0 .57.01.18.01.43-.07.68.52.24.6.83 2.05.9 2.2.07.15.12.32.02.51-.1.19-.15.31-.3.48-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.3.76 1.25 1.63 2.03 1.12 1 2.06 1.31 2.36 1.46.3.15.47.13.65-.08.18-.2.75-.87.95-1.17.2-.3.4-.25.68-.15.27.1 1.72.81 2.02.96.3.15.5.23.57.35.08.13.08.72-.16 1.4z" />
      </svg>
      {label}
    </a>
  );
}
