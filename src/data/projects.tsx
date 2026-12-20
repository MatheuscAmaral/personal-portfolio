import centralLogin from "../assets/projects/central-obvia/login.webp";
import centralDashboard from "../assets/projects/central-obvia/dashboard.webp";
import centralFinanceiro from "../assets/projects/central-obvia/financeiro.webp";
import appWelcome from "../assets/projects/obvia-app/welcome.webp";
import appHome from "../assets/projects/obvia-app/home.webp";
import appMenu from "../assets/projects/obvia-app/menu.webp";
import autonomiaKanban from "../assets/projects/autonomia/kanban.webp";
import autonomiaConversation from "../assets/projects/autonomia/conversation.webp";
import autonomiaBranding from "../assets/projects/autonomia/branding.webp";
import autonomiaLogin from "../assets/projects/autonomia/login.webp";
import {
  TbBrandAws,
  TbBrandNodejs,
  TbBrandReact,
  TbBrandReactNative,
  TbBrandTerraform,
  TbBrandTypescript,
  TbBrandWhatsapp,
} from "react-icons/tb";
import { BiLogoPostgresql } from "react-icons/bi";
import { SiAmazoncognito, SiAmazonsqs, SiAwslambda } from "react-icons/si";
import { IProject } from "../interfaces";

const icon = "size-4";

export const projects: IProject[] = [
  {
    id: "central-obvia",
    company: "Obvia",
    category: "web",
    period: "2025",
    roleKey: "project_role_tech_lead",
    titleKey: "project_central_obvia_title",
    taglineKey: "project_central_obvia_tagline",
    descriptionKey: "project_central_obvia_description",
    highlightsKey: "project_central_obvia_highlights",
    featured: true,
    images: [
      { src: centralDashboard, captionKey: "project_central_obvia_image_dashboard" },
      { src: centralFinanceiro, captionKey: "project_central_obvia_image_finance" },
      { src: centralLogin, captionKey: "project_central_obvia_image_login" },
    ],
    technologies: [
      { icon: <TbBrandReact className={icon} />, name: "React" },
      { icon: <TbBrandTypescript className={icon} />, name: "TypeScript" },
      { icon: <TbBrandNodejs className={icon} />, name: "Node.js" },
      { icon: <SiAmazoncognito className={icon} />, name: "Cognito" },
      { icon: <TbBrandAws className={icon} />, name: "AWS" },
    ],
  },
  {
    id: "obvia-app",
    company: "Obvia",
    category: "mobile",
    period: "2025",
    roleKey: "project_role_tech_lead",
    titleKey: "project_obvia_app_title",
    taglineKey: "project_obvia_app_tagline",
    descriptionKey: "project_obvia_app_description",
    highlightsKey: "project_obvia_app_highlights",
    device: "phone",
    images: [
      { src: appHome, captionKey: "project_obvia_app_image_home" },
      { src: appMenu, captionKey: "project_obvia_app_image_menu" },
      { src: appWelcome, captionKey: "project_obvia_app_image_welcome" },
    ],
    technologies: [
      { icon: <TbBrandReactNative className={icon} />, name: "React Native" },
      { icon: <TbBrandTypescript className={icon} />, name: "TypeScript" },
      { icon: <TbBrandNodejs className={icon} />, name: "Node.js" },
      { icon: <TbBrandAws className={icon} />, name: "AWS" },
    ],
  },
  {
    id: "autonomia",
    company: "Autonom.ia",
    category: "web",
    period: "2025 - 2026",
    roleKey: "project_role_fullstack_engineer",
    titleKey: "project_autonomia_title",
    taglineKey: "project_autonomia_tagline",
    descriptionKey: "project_autonomia_description",
    highlightsKey: "project_autonomia_highlights",
    images: [
      { src: autonomiaKanban, captionKey: "project_autonomia_image_kanban" },
      { src: autonomiaConversation, captionKey: "project_autonomia_image_conversation" },
      { src: autonomiaBranding, captionKey: "project_autonomia_image_branding" },
      { src: autonomiaLogin, captionKey: "project_autonomia_image_login" },
    ],
    technologies: [
      { icon: <TbBrandReact className={icon} />, name: "React" },
      { icon: <TbBrandTypescript className={icon} />, name: "TypeScript" },
      { icon: <TbBrandNodejs className={icon} />, name: "Node.js" },
      { icon: <SiAwslambda className={icon} />, name: "Lambda" },
      { icon: <TbBrandAws className={icon} />, name: "AWS" },
    ],
  },
  {
    id: "obvia-notifications",
    company: "Obvia",
    category: "backend",
    period: "2025",
    roleKey: "project_role_tech_lead",
    titleKey: "project_notifications_title",
    taglineKey: "project_notifications_tagline",
    descriptionKey: "project_notifications_description",
    highlightsKey: "project_notifications_highlights",
    visual: "notifications",
    technologies: [
      { icon: <SiAwslambda className={icon} />, name: "Lambda" },
      { icon: <SiAmazonsqs className={icon} />, name: "SQS" },
      { icon: <TbBrandWhatsapp className={icon} />, name: "WhatsApp" },
      { icon: <TbBrandTerraform className={icon} />, name: "Terraform" },
    ],
  },
  {
    id: "obvia-payments",
    company: "Obvia",
    category: "backend",
    period: "2024 - 2025",
    roleKey: "project_role_software_engineer",
    titleKey: "project_payments_title",
    taglineKey: "project_payments_tagline",
    descriptionKey: "project_payments_description",
    highlightsKey: "project_payments_highlights",
    visual: "payments",
    technologies: [
      { icon: <TbBrandNodejs className={icon} />, name: "Node.js" },
      { icon: <BiLogoPostgresql className={icon} />, name: "PostgreSQL" },
      { icon: <SiAmazonsqs className={icon} />, name: "SQS" },
      { icon: <TbBrandAws className={icon} />, name: "AWS" },
    ],
  },
];

export default projects;
