import type { CardBrand } from "@/lib/payment-demo";

export type ThreeDSTheme = {
  pageBg: string;
  cardBg: string;
  headerBg: string;
  headerBorder: string;
  title: string;
  subtitle: string;
  otpLabel: string;
  otpHint: string;
  buttonClass: string;
  footerText: string;
  cancelClass: string;
  inputFocusClass: string;
  merchantLabel: string;
};

export function getThreeDSTheme(brand: CardBrand): ThreeDSTheme {
  switch (brand) {
    case "visa":
      return {
        pageBg: "bg-[#eceef2]",
        cardBg: "bg-white",
        headerBg: "bg-white",
        headerBorder: "border-b border-[#d9dde5]",
        title: "Verified by Visa",
        subtitle:
          "Pour votre sécurité, veuillez confirmer cette transaction en saisissant le code reçu par SMS.",
        otpLabel: "Mot de passe à usage unique (OTP)",
        otpHint:
          "Un SMS contenant un code à 6 chiffres vient d'être envoyé au numéro enregistré auprès de votre banque.",
        buttonClass:
          "bg-[#1a1f71] hover:bg-[#141854] text-white",
        footerText:
          "Verified by Visa protège votre carte contre les utilisations non autorisées.",
        cancelClass: "text-[#1a1f71] hover:text-[#141854]",
        inputFocusClass: "focus:border-[#1a1f71] focus:ring-[#1a1f71]/20",
        merchantLabel: "Commerçant",
      };
    case "mastercard":
      return {
        pageBg: "bg-[#f4f4f4]",
        cardBg: "bg-white",
        headerBg: "bg-[#2d2d2d]",
        headerBorder: "border-b border-[#222]",
        title: "Mastercard Identity Check",
        subtitle:
          "Authentification requise. Saisissez le code SecureCode envoyé par votre banque.",
        otpLabel: "Code SecureCode",
        otpHint:
          "Votre banque vous a envoyé un code de vérification par SMS ou via votre application mobile.",
        buttonClass:
          "bg-[#f79e1b] hover:bg-[#e08d12] text-[#1a1a1a]",
        footerText:
          "Mastercard Identity Check renforce la sécurité de vos paiements en ligne.",
        cancelClass: "text-[#eb001b] hover:text-[#c40017]",
        inputFocusClass: "focus:border-[#eb001b] focus:ring-[#eb001b]/20",
        merchantLabel: "Marchand",
      };
    case "amex":
      return {
        pageBg: "bg-[#eef2f6]",
        cardBg: "bg-white",
        headerBg: "bg-[#006fcf]",
        headerBorder: "border-b border-[#005bab]",
        title: "SafeKey",
        subtitle:
          "American Express SafeKey — confirmez votre identité pour finaliser l'achat.",
        otpLabel: "Code de vérification SafeKey",
        otpHint:
          "Consultez le SMS ou la notification Amex contenant votre code à 6 chiffres.",
        buttonClass:
          "bg-[#006fcf] hover:bg-[#005bab] text-white",
        footerText:
          "SafeKey est le service de sécurisation des paiements American Express.",
        cancelClass: "text-[#006fcf] hover:text-[#005bab]",
        inputFocusClass: "focus:border-[#006fcf] focus:ring-[#006fcf]/20",
        merchantLabel: "Commerçant",
      };
    default:
      return {
        pageBg: "bg-[#eceef2]",
        cardBg: "bg-white",
        headerBg: "bg-white",
        headerBorder: "border-b border-[#d9dde5]",
        title: "Authentification 3D Secure",
        subtitle:
          "Veuillez saisir le code de vérification envoyé par votre banque.",
        otpLabel: "Code de vérification",
        otpHint: "Code à 6 chiffres reçu par SMS.",
        buttonClass: "bg-[#1a1f71] hover:bg-[#141854] text-white",
        footerText: "Paiement sécurisé par authentification forte.",
        cancelClass: "text-[#1a1f71] hover:text-[#141854]",
        inputFocusClass: "focus:border-[#1a1f71] focus:ring-[#1a1f71]/20",
        merchantLabel: "Commerçant",
      };
  }
}
