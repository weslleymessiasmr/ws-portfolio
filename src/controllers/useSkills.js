import { useMemo } from "react";
import skills, { skillGroupOrder } from "../models/skills.js";

export function useSkills() {
  return useMemo(
    () =>
      skillGroupOrder
        .map(label => ({
          label,
          items: skills
            .filter(s => s.group === label)
            .map(s => ({ ...s, percent: `${s.level}%` }))
        }))
        .filter(group => group.items.length > 0),
    []
  );
}

export default useSkills;
