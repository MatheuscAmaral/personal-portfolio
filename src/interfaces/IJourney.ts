import { ReactNode } from "react";

export type JourneyKind = "experience" | "education";

export interface IJourneyRole {
  titleKey: string;
  typeKey: string;
  start: string;
  end?: string;
  descriptionKey: string;
  detailsKey?: string;
}

export interface IJourneyDetails {
  paragraphs: string[];
  heading?: string;
  items?: string[];
  outro?: string;
}

export interface IJourneyEntry {
  id: string;
  kind: JourneyKind;
  organization: string;
  icon: ReactNode;
  accent: string;
  location: string;
  modeKey?: string;
  roles: IJourneyRole[];
  skills: string[];
}
