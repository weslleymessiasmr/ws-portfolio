import { useMemo } from "react";
import profileData from "../models/profileData.js";

export function useProfile() {
  return useMemo(
    () => ({
      ...profileData,
      year: new Date().getFullYear(),
      mailto: `mailto:${profileData.social.email}`,
      socialLinks: [
        { label: "E-mail", value: profileData.social.email, href: `mailto:${profileData.social.email}`, glyph: "@" },
        { label: "LinkedIn", value: profileData.social.linkedin.replace(/^https?:\/\/[^/]+/, ""), href: profileData.social.linkedin, glyph: "in" },
        { label: "GitHub", value: profileData.social.github.replace(/^https?:\/\/[^/]+/, ""), href: profileData.social.github, glyph: "{ }" }
      ]
    }),
    []
  );
}

export default useProfile;
