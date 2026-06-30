import type { CardBrand } from "@/lib/payment-demo";

export function VisaSecureLogo({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 38"
      className={className}
      aria-label="Verified by Visa"
      role="img"
    >
      <text
        x="0"
        y="26"
        fill="#1A1F71"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="22"
        fontWeight="700"
        letterSpacing="-0.5"
      >
        VISA
      </text>
      <text
        x="0"
        y="36"
        fill="#5A6278"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="8"
        fontWeight="400"
      >
        Verified by Visa
      </text>
    </svg>
  );
}

export function MastercardSecureLogo({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 140 38"
      className={className}
      aria-label="Mastercard Identity Check"
      role="img"
    >
      <circle cx="18" cy="19" r="14" fill="#EB001B" />
      <circle cx="32" cy="19" r="14" fill="#F79E1B" fillOpacity="0.95" />
      <text
        x="54"
        y="16"
        fill="#FFFFFF"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="9"
        fontWeight="600"
      >
        Identity Check
      </text>
      <text
        x="54"
        y="28"
        fill="#CCCCCC"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="7"
      >
        SecureCode
      </text>
    </svg>
  );
}

export function AmexSafeKeyLogo({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 130 38"
      className={className}
      aria-label="American Express SafeKey"
      role="img"
    >
      <rect x="0" y="6" width="36" height="24" rx="3" fill="#FFFFFF" />
      <text
        x="4"
        y="22"
        fill="#006FCF"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="10"
        fontWeight="700"
      >
        AMEX
      </text>
      <text
        x="44"
        y="22"
        fill="#FFFFFF"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="16"
        fontWeight="600"
      >
        SafeKey
      </text>
    </svg>
  );
}

export function ThreeDSBrandLogo({
  brand,
  darkHeader = false,
}: {
  brand: CardBrand;
  darkHeader?: boolean;
}) {
  const height = "h-9";

  switch (brand) {
    case "visa":
      return <VisaSecureLogo className={`${height} w-auto`} />;
    case "mastercard":
      return <MastercardSecureLogo className={`${height} w-auto`} />;
    case "amex":
      return <AmexSafeKeyLogo className={`${height} w-auto`} />;
    default:
      return (
        <span
          className={`text-sm font-semibold ${darkHeader ? "text-white" : "text-[#1a1f71]"}`}
        >
          3D Secure
        </span>
      );
  }
}

export function CardBrandBadge({ brand }: { brand: CardBrand }) {
  switch (brand) {
    case "visa":
      return (
        <span className="rounded bg-[#1a1f71] px-2 py-0.5 text-[10px] font-bold tracking-wide text-white">
          VISA
        </span>
      );
    case "mastercard":
      return (
        <span className="inline-flex items-center gap-1 rounded bg-[#2d2d2d] px-2 py-0.5 text-[10px] font-medium text-white">
          <span className="inline-block h-2 w-2 rounded-full bg-[#eb001b]" />
          <span className="inline-block h-2 w-2 rounded-full bg-[#f79e1b]" />
        </span>
      );
    case "amex":
      return (
        <span className="rounded bg-[#006fcf] px-2 py-0.5 text-[10px] font-bold text-white">
          AMEX
        </span>
      );
    default:
      return null;
  }
}
