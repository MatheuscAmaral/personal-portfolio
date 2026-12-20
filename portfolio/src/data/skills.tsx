import {
  TbActivityHeartbeat,
  TbArrowsShuffle,
  TbBolt,
  TbBox,
  TbBrain,
  TbBrandAdonisJs,
  TbBrandAws,
  TbBrandDocker,
  TbBrandFirebase,
  TbBrandFramerMotion,
  TbBrandGithub,
  TbBrandJavascript,
  TbBrandLaravel,
  TbBrandMysql,
  TbBrandNextjs,
  TbBrandNodejs,
  TbBrandPhp,
  TbBrandPrisma,
  TbBrandReact,
  TbBrandReactNative,
  TbBrandTailwind,
  TbBrandTerraform,
  TbBrandTypescript,
  TbBrandVercel,
  TbCloud,
  TbCode,
  TbCoin,
  TbCompass,
  TbGauge,
  TbHierarchy3,
  TbInfinity,
  TbLayoutGrid,
  TbListCheck,
  TbMessages,
  TbPuzzle,
  TbRepeat,
  TbRobot,
  TbRoute,
  TbSettingsAutomation,
  TbSparkles,
  TbTopologyRing,
  TbTopologyStar3,
  TbUsers,
} from "react-icons/tb";
import { BiLogoPostgresql } from "react-icons/bi";
import {
  SiAmazonapigateway,
  SiAmazoncognito,
  SiAmazonec2,
  SiAmazonecs,
  SiAmazons3,
  SiAmazonsqs,
  SiAwsfargate,
  SiAwslambda,
  SiExpress,
  SiFastify,
} from "react-icons/si";
import { LiaGit } from "react-icons/lia";
import { ISkill, ISkillArea } from "../interfaces";

const icon = "size-4";

export const skillAreas: ISkillArea[] = [
  {
    id: "engineering",
    icon: <TbCode />,
    titleKey: "skill_area_engineering_title",
    descriptionKey: "skill_area_engineering_description",
    span: "wide",
    groups: [
      {
        labelKey: "skill_group_frontend",
        skills: [
          { icon: <TbBrandReact className={icon} />, name: "React" },
          { icon: <TbBrandNextjs className={icon} />, name: "Next.js" },
          { icon: <TbBrandReactNative className={icon} />, name: "React Native" },
          { icon: <TbBrandTailwind className={icon} />, name: "Tailwind" },
          { icon: <TbBrandFramerMotion className={icon} />, name: "Framer Motion" },
        ],
      },
      {
        labelKey: "skill_group_backend",
        skills: [
          { icon: <TbBrandNodejs className={icon} />, name: "Node.js" },
          { icon: <TbBrandTypescript className={icon} />, name: "TypeScript" },
          { icon: <TbBrandJavascript className={icon} />, name: "JavaScript" },
          { icon: <SiFastify className={icon} />, name: "Fastify" },
          { icon: <SiExpress className={icon} />, name: "Express" },
          { icon: <TbBrandAdonisJs className={icon} />, name: "AdonisJS" },
          { icon: <TbBrandPhp className={icon} />, name: "PHP" },
          { icon: <TbBrandLaravel className={icon} />, name: "Laravel" },
        ],
      },
      {
        labelKey: "skill_group_data",
        skills: [
          { icon: <BiLogoPostgresql className={icon} />, name: "PostgreSQL" },
          { icon: <TbBrandMysql className={icon} />, name: "MySQL" },
          { icon: <TbBrandPrisma className={icon} />, name: "Prisma" },
          { icon: <TbBrandFirebase className={icon} />, name: "Firebase" },
        ],
      },
    ],
  },
  {
    id: "architecture",
    icon: <TbHierarchy3 />,
    titleKey: "skill_area_architecture_title",
    descriptionKey: "skill_area_architecture_description",
    groups: [
      {
        skills: [
          { icon: <TbHierarchy3 className={icon} />, name: "System Design" },
          { icon: <TbTopologyStar3 className={icon} />, nameKey: "skill_distributed_systems" },
          { icon: <TbBox className={icon} />, nameKey: "skill_microservices" },
          { icon: <TbBolt className={icon} />, nameKey: "skill_event_driven" },
          { icon: <TbMessages className={icon} />, nameKey: "skill_messaging" },
          { icon: <TbArrowsShuffle className={icon} />, nameKey: "skill_async_processing" },
          { icon: <TbPuzzle className={icon} />, name: "SOLID" },
          { icon: <TbLayoutGrid className={icon} />, name: "Design Patterns" },
        ],
      },
    ],
  },
  {
    id: "ai",
    icon: <TbSparkles />,
    titleKey: "skill_area_ai_title",
    descriptionKey: "skill_area_ai_description",
    groups: [
      {
        skills: [
          { icon: <TbRobot className={icon} />, nameKey: "skill_ai_agents" },
          { icon: <TbBrain className={icon} />, nameKey: "skill_llm_integrations" },
          { icon: <TbSettingsAutomation className={icon} />, nameKey: "skill_process_automation" },
          { icon: <TbTopologyRing className={icon} />, name: "n8n" },
          { icon: <TbRepeat className={icon} />, name: "RPA" },
        ],
      },
    ],
  },
  {
    id: "cloud",
    icon: <TbCloud />,
    titleKey: "skill_area_cloud_title",
    descriptionKey: "skill_area_cloud_description",
    span: "wide",
    groups: [
      {
        labelKey: "skill_group_aws",
        skills: [
          { icon: <TbBrandAws className={icon} />, name: "AWS" },
          { icon: <SiAwslambda className={icon} />, name: "Lambda" },
          { icon: <SiAmazonecs className={icon} />, name: "ECS" },
          { icon: <SiAwsfargate className={icon} />, name: "Fargate" },
          { icon: <SiAmazonec2 className={icon} />, name: "EC2" },
          { icon: <SiAmazonsqs className={icon} />, name: "SQS" },
          { icon: <SiAmazons3 className={icon} />, name: "S3" },
          { icon: <SiAmazoncognito className={icon} />, name: "Cognito" },
          { icon: <SiAmazonapigateway className={icon} />, name: "API Gateway" },
        ],
      },
      {
        labelKey: "skill_group_devops",
        skills: [
          { icon: <TbBrandDocker className={icon} />, name: "Docker" },
          { icon: <TbBrandTerraform className={icon} />, name: "Terraform" },
          { icon: <TbInfinity className={icon} />, name: "CI/CD" },
          { icon: <TbActivityHeartbeat className={icon} />, nameKey: "skill_observability" },
          { icon: <LiaGit className={icon} />, name: "Git" },
          { icon: <TbBrandGithub className={icon} />, name: "GitHub" },
          { icon: <TbBrandVercel className={icon} />, name: "Vercel" },
        ],
      },
    ],
  },
  {
    id: "leadership",
    icon: <TbUsers />,
    titleKey: "skill_area_leadership_title",
    descriptionKey: "skill_area_leadership_description",
    span: "full",
    groups: [
      {
        skills: [
          { icon: <TbCompass className={icon} />, nameKey: "skill_technical_direction" },
          { icon: <TbUsers className={icon} />, nameKey: "skill_team_management" },
          { icon: <TbRoute className={icon} />, nameKey: "skill_tech_planning" },
          { icon: <TbListCheck className={icon} />, nameKey: "skill_prioritization" },
          { icon: <TbCoin className={icon} />, name: "FinOps" },
          { icon: <TbGauge className={icon} />, nameKey: "skill_resource_optimization" },
        ],
      },
    ],
  },
];

const marquee = "size-5";

export const marqueeSkills: ISkill[][] = [
  [
    { icon: <TbBrandReact className={marquee} />, name: "React" },
    { icon: <TbBrandNextjs className={marquee} />, name: "Next.js" },
    { icon: <TbBrandReactNative className={marquee} />, name: "React Native" },
    { icon: <TbBrandTypescript className={marquee} />, name: "TypeScript" },
    { icon: <TbBrandNodejs className={marquee} />, name: "Node.js" },
    { icon: <BiLogoPostgresql className={marquee} />, name: "PostgreSQL" },
    { icon: <TbBrandTailwind className={marquee} />, name: "Tailwind" },
    { icon: <TbBrandPrisma className={marquee} />, name: "Prisma" },
  ],
  [
    { icon: <TbBrandAws className={marquee} />, name: "AWS" },
    { icon: <SiAwslambda className={marquee} />, name: "Lambda" },
    { icon: <SiAmazonecs className={marquee} />, name: "ECS" },
    { icon: <SiAmazonsqs className={marquee} />, name: "SQS" },
    { icon: <TbBrandDocker className={marquee} />, name: "Docker" },
    { icon: <TbBrandTerraform className={marquee} />, name: "Terraform" },
    { icon: <TbRobot className={marquee} />, nameKey: "skill_ai_agents" },
    { icon: <TbTopologyRing className={marquee} />, name: "n8n" },
  ],
];

export default skillAreas;
