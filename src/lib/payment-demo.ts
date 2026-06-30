export type CardBrand = "visa" | "mastercard" | "amex" | "unknown";

export type CardBrandChoice = CardBrand | "auto";

export type DemoCard = {
  label: string;
  number: string;
  expiry: string;
  cvc: string;
  brand: CardBrand;
  vbv: boolean;
  otp?: string;
};

/** Cartes de démonstration — aucun vrai paiement n'est effectué. */
export const DEMO_TEST_CARDS: DemoCard[] = [
  {
    label: "Visa — sans 3D Secure",
    number: "4242 4242 4242 4242",
    expiry: "12/30",
    cvc: "123",
    brand: "visa",
    vbv: false,
  },
  {
    label: "Visa — VBV (3D Secure)",
    number: "4000 0027 6000 3184",
    expiry: "12/30",
    cvc: "123",
    brand: "visa",
    vbv: true,
    otp: "123456",
  },
  {
    label: "Mastercard — sans 3D Secure",
    number: "5555 5555 5555 4444",
    expiry: "12/30",
    cvc: "123",
    brand: "mastercard",
    vbv: false,
  },
  {
    label: "Mastercard — SecureCode (3D Secure)",
    number: "5200 8282 8282 8210",
    expiry: "12/30",
    cvc: "123",
    brand: "mastercard",
    vbv: true,
    otp: "123456",
  },
  {
    label: "American Express — sans 3D Secure",
    number: "3782 822463 10005",
    expiry: "12/30",
    cvc: "1234",
    brand: "amex",
    vbv: false,
  },
  {
    label: "American Express — SafeKey (3D Secure)",
    number: "3714 496353 98431",
    expiry: "12/30",
    cvc: "1234",
    brand: "amex",
    vbv: true,
    otp: "123456",
  },
];

export const DEMO_OTP_CODE = "123456";

const BRAND_LABELS: Record<CardBrand, string> = {
  visa: "Visa",
  mastercard: "Mastercard",
  amex: "American Express",
  unknown: "Carte",
};

const VBV_PROGRAM_LABELS: Record<CardBrand, string> = {
  visa: "Verified by Visa",
  mastercard: "Mastercard SecureCode",
  amex: "American Express SafeKey",
  unknown: "Authentification 3D Secure",
};

export function normalizeCardNumber(value: string): string {
  return value.replace(/\D/g, "");
}

export function formatCardNumber(value: string, brand?: CardBrand): string {
  const digits = normalizeCardNumber(value);
  const maxLen = brand === "amex" ? 15 : 16;
  const trimmed = digits.slice(0, maxLen);

  if (brand === "amex") {
    return trimmed
      .replace(/^(\d{4})(\d{0,6})(\d{0,5}).*/, (_, a, b, c) =>
        [a, b, c].filter(Boolean).join(" "),
      )
      .trim();
  }

  return trimmed.replace(/(.{4})/g, "$1 ").trim();
}

export function detectCardBrand(number: string): CardBrand {
  const n = normalizeCardNumber(number);
  if (/^4/.test(n)) return "visa";
  if (/^5[1-5]/.test(n) || /^2[2-7]/.test(n)) return "mastercard";
  if (/^3[47]/.test(n)) return "amex";
  return "unknown";
}

export function resolveCardBrand(
  number: string,
  choice: CardBrandChoice,
): CardBrand {
  if (choice !== "auto") return choice;
  return detectCardBrand(number);
}

export function getBrandLabel(brand: CardBrand): string {
  return BRAND_LABELS[brand];
}

export function getVbvProgramLabel(brand: CardBrand): string {
  return VBV_PROGRAM_LABELS[brand];
}

export function findDemoCard(number: string): DemoCard | undefined {
  const n = normalizeCardNumber(number);
  return DEMO_TEST_CARDS.find(
    (card) => normalizeCardNumber(card.number) === n,
  );
}

/** Détermine si la carte nécessite une authentification VBV / 3D Secure (démo). */
export function requiresVbvAuthentication(number: string): boolean {
  const demo = findDemoCard(number);
  if (demo) return demo.vbv;

  const n = normalizeCardNumber(number);
  if (n === "4000002760003184") return true;
  if (n === "5200828282828210") return true;
  if (n === "371449635398431") return true;

  return false;
}

export function validateExpiry(value: string): boolean {
  const match = value.match(/^(\d{2})\/(\d{2})$/);
  if (!match) return false;
  const month = Number(match[1]);
  const year = 2000 + Number(match[2]);
  if (month < 1 || month > 12) return false;
  const now = new Date();
  const expiry = new Date(year, month, 0, 23, 59, 59);
  return expiry >= now;
}

export function validateCvc(value: string, brand: CardBrand): boolean {
  const len = brand === "amex" ? 4 : 3;
  return new RegExp(`^\\d{${len}}$`).test(value);
}

export function validateCardNumber(number: string, brand: CardBrand): boolean {
  const n = normalizeCardNumber(number);
  const expectedLen = brand === "amex" ? 15 : 16;
  if (n.length !== expectedLen) return false;

  if (findDemoCard(number)) return true;

  let sum = 0;
  let alt = false;
  for (let i = n.length - 1; i >= 0; i--) {
    let digit = Number(n[i]);
    if (alt) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    alt = !alt;
  }
  return sum % 10 === 0;
}

export function maskCardNumber(number: string): string {
  const n = normalizeCardNumber(number);
  if (n.length < 4) return "••••";
  return `•••• •••• •••• ${n.slice(-4)}`;
}

export type PendingCheckout = {
  shipping: {
    email: string;
    fullName: string;
    address: string;
    city: string;
    postalCode: string;
    country: string;
  };
  items: { id: string; quantity: number }[];
  cardBrand: CardBrand;
  cardLast4: string;
  amountCents: number;
  currency: string;
};

export const PENDING_CHECKOUT_KEY = "eshop_pending_checkout";

export function savePendingCheckout(data: PendingCheckout): void {
  sessionStorage.setItem(PENDING_CHECKOUT_KEY, JSON.stringify(data));
}

export function loadPendingCheckout(): PendingCheckout | null {
  if (typeof window === "undefined") return null;
  const raw = sessionStorage.getItem(PENDING_CHECKOUT_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as PendingCheckout;
  } catch {
    return null;
  }
}

export function clearPendingCheckout(): void {
  sessionStorage.removeItem(PENDING_CHECKOUT_KEY);
}
