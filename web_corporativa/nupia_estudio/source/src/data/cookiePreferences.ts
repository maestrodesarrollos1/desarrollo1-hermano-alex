import { createContext, useContext } from "react";

export type CookieChoice = "accepted" | "rejected" | null;
export const CONSENT_KEY = "nupia-consent-v1";
export const CONSENT_MAX_AGE = 180 * 24 * 60 * 60 * 1000;
export const CookieContext = createContext<{
  choice: CookieChoice;
  choose: (choice: Exclude<CookieChoice, null>) => void;
  openPreferences: () => void;
}>({ choice: null, choose: () => {}, openPreferences: () => {} });
export const useCookiePreferences = () => useContext(CookieContext);
