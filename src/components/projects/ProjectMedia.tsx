import { useTranslation } from "react-i18next";
import { IProject } from "../../interfaces";
import PhoneGallery from "./PhoneGallery";
import ProjectGallery from "./ProjectGallery";
import ProjectVisual from "./ProjectVisual";

interface ProjectMediaProps {
  project: IProject;
  autoPlay?: boolean;
  fill?: boolean;
}

const ProjectMedia = ({ project, autoPlay = true, fill = false }: ProjectMediaProps) => {
  const { t } = useTranslation();

  if (project.images?.length) {
    return project.device === "phone" ? (
      <PhoneGallery images={project.images} autoPlay={autoPlay} fill={fill} />
    ) : (
      <ProjectGallery images={project.images} title={t(project.titleKey)} autoPlay={autoPlay} fill={fill} />
    );
  }

  return project.visual ? <ProjectVisual variant={project.visual} fill={fill} /> : null;
};

export default ProjectMedia;
