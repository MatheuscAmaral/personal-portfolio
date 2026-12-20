import { TbCalculator, TbRobot, TbRocket, TbSchool, TbShoppingCart } from "react-icons/tb";
import { IJourneyEntry } from "../interfaces";

export const journey: IJourneyEntry[] = [
  {
    id: "obvia",
    kind: "experience",
    organization: "Obvia Contabilidade Digital",
    icon: <TbCalculator />,
    accent: "#6366f1",
    location: "Contagem, MG",
    modeKey: "journey_mode_hybrid",
    roles: [
      {
        titleKey: "journey_role_tech_lead",
        typeKey: "journey_type_fulltime",
        start: "2025-08",
        descriptionKey: "journey_desc_obvia_lead",
        detailsKey: "journey_details_obvia_lead",
      },
      {
        titleKey: "journey_role_mid",
        typeKey: "journey_type_temporary",
        start: "2025-02",
        end: "2025-08",
        descriptionKey: "journey_desc_obvia_mid",
        detailsKey: "journey_details_obvia_mid",
      },
      {
        titleKey: "journey_role_junior",
        typeKey: "journey_type_temporary",
        start: "2024-11",
        end: "2025-02",
        descriptionKey: "journey_desc_obvia_junior",
        detailsKey: "journey_details_obvia_junior",
      },
    ],
    skills: ["journey_skill_leadership", "journey_skill_architecture", "React", "React Native", "Node.js", "TypeScript", "PostgreSQL", "AWS", "Terraform", "journey_skill_ai"],
  },
  {
    id: "autonomia",
    kind: "experience",
    organization: "Autonom.ia",
    icon: <TbRobot />,
    accent: "#0ea5e9",
    location: "Belo Horizonte, MG",
    modeKey: "journey_mode_remote",
    roles: [
      {
        titleKey: "journey_role_fullstack_engineer",
        typeKey: "journey_type_freelance",
        start: "2025-11",
        end: "2026-02",
        descriptionKey: "journey_desc_autonomia",
        detailsKey: "journey_details_autonomia",
      },
    ],
    skills: ["AWS", "AWS Lambda", "React", "TypeScript", "Node.js", "journey_skill_ai"],
  },
  {
    id: "aglets",
    kind: "experience",
    organization: "Aglets Soluções",
    icon: <TbShoppingCart />,
    accent: "#f97316",
    location: "Contagem, MG",
    modeKey: "journey_mode_hybrid",
    roles: [
      {
        titleKey: "journey_role_fullstack_developer",
        typeKey: "journey_type_fulltime",
        start: "2023-09",
        end: "2024-04",
        descriptionKey: "journey_desc_aglets_dev",
        detailsKey: "journey_details_aglets_dev",
      },
      {
        titleKey: "journey_role_support_intern",
        typeKey: "journey_type_internship",
        start: "2023-06",
        end: "2023-09",
        descriptionKey: "journey_desc_aglets_intern",
        detailsKey: "journey_details_aglets_intern",
      },
    ],
    skills: ["JavaScript", "Vue.js", "PHP", "Laravel", "PostgreSQL", "Git", "journey_skill_teamwork"],
  },
  {
    id: "puc",
    kind: "education",
    organization: "PUC Minas",
    icon: <TbSchool />,
    accent: "#3b82f6",
    location: "Belo Horizonte, MG",
    roles: [
      {
        titleKey: "journey_role_information_systems",
        typeKey: "journey_type_bachelor",
        start: "2023-02",
        end: "2028-12",
        descriptionKey: "journey_desc_puc",
        detailsKey: "journey_details_puc",
      },
    ],
    skills: ["journey_skill_software_engineering", "journey_skill_soa", "journey_skill_system_design", "journey_skill_databases", "journey_skill_ai"],
  },
  {
    id: "rocketseat",
    kind: "education",
    organization: "Rocketseat",
    icon: <TbRocket />,
    accent: "#8b5cf6",
    location: "Online",
    roles: [
      {
        titleKey: "journey_role_fullstack_program",
        typeKey: "journey_type_program",
        start: "2023-07",
        end: "2026-08",
        descriptionKey: "journey_desc_rocketseat",
        detailsKey: "journey_details_rocketseat",
      },
    ],
    skills: ["React", "Next.js", "React Native", "Node.js", "TypeScript", "Git"],
  },
];

export default journey;
