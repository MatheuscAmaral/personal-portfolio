import { ReactNode } from "react";

export interface ISkill {
  icon: ReactNode;
  name?: string;
  nameKey?: string;
}

export interface ISkillGroup {
  labelKey?: string;
  skills: ISkill[];
}

export interface ISkillArea {
  id: string;
  icon: ReactNode;
  titleKey: string;
  descriptionKey: string;
  span?: "wide" | "full";
  groups: ISkillGroup[];
}
