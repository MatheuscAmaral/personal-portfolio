import { ReactNode } from "react";

export type ProjectCategory = "web" | "mobile" | "backend";

export type ProjectVisual = "notifications" | "payments";

export interface IProjectImage {
  src: string;
  captionKey: string;
}

export interface IProjectTechnology {
  icon: ReactNode;
  name: string;
}

export interface IProject {
  id: string;
  company: string;
  category: ProjectCategory;
  period: string;
  roleKey: string;
  titleKey: string;
  taglineKey: string;
  descriptionKey: string;
  highlightsKey: string;
  images?: IProjectImage[];
  device?: "browser" | "phone";
  visual?: ProjectVisual;
  featured?: boolean;
  technologies: IProjectTechnology[];
}
