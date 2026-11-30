
import React from "react";

import {
  BiLogoMongodb,
  BiLogoNodejs,
  BiLogoReact,
  BiLogoTailwindCss,
  BiLogoJavascript,
  BiLogoGithub,
  BiLogoHtml5,
  BiLogoCss3,
  BiLogoPython,
} from "react-icons/bi";

import {
  SiMysql,
  SiPostman,
  SiJupyter,
  SiShadcnui,
  SiVercel,
  SiRender,
  SiRailway,
  SiRazorpay,
  SiSocketdotio,
  SiDocker,
  SiBootstrap,
  SiRedux,
  SiCloudinary,
  SiJsonwebtokens,
  SiLangchain,
  SiExpress,
  SiNginx,
  SiLinux,
  SiGit,
} from "react-icons/si";

import { DiVisualstudio } from "react-icons/di";
import { TbApi, TbBrain, TbServer, TbChartBar } from "react-icons/tb";
import { motion } from "framer-motion";

function Tech() {
  const variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
  };

  const iconClass =
    "text-[50px] hover:-translate-y-2 transition duration-300 cursor-pointer";

  const imgClass =
    "w-[50px] h-[50px] object-contain hover:-translate-y-2 transition duration-300";

  const IconCard = ({ children, title }) => (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      title={title}
      className="flex items-center justify-center"
    >
      {children}
    </motion.div>
  );

  return (
    <div
      id="tech"
      className="flex min-h-[70vh] w-full flex-col items-center justify-center gap-16 px-4 py-10"
    >
      <motion.h1
        variants={variants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-4xl font-light text-white md:text-6xl text-center"
      >
        Technologies
      </motion.h1>

      <div className="flex flex-wrap items-center justify-center gap-10 p-2 max-w-6xl w-full">

        {/* Frontend */}
        <IconCard title="HTML5">
          <BiLogoHtml5 className={`text-orange-600 ${iconClass}`} />
        </IconCard>

        <IconCard title="CSS3">
          <BiLogoCss3 className={`text-blue-600 ${iconClass}`} />
        </IconCard>

        <IconCard title="JavaScript">
          <BiLogoJavascript className={`text-yellow-400 ${iconClass}`} />
        </IconCard>

        <IconCard title="React.js">
          <BiLogoReact className={`text-blue-400 ${iconClass}`} />
        </IconCard>

        <IconCard title="Tailwind CSS">
          <BiLogoTailwindCss className={`text-sky-400 ${iconClass}`} />
        </IconCard>

        <IconCard title="Bootstrap">
          <SiBootstrap className={`text-purple-500 ${iconClass}`} />
        </IconCard>

        <IconCard title="Redux">
          <SiRedux className={`text-purple-400 ${iconClass}`} />
        </IconCard>

        <IconCard title="Shadcn UI">
          <SiShadcnui className={`text-white ${iconClass}`} />
        </IconCard>

        {/* Backend */}
        <IconCard title="Node.js">
          <BiLogoNodejs className={`text-green-500 ${iconClass}`} />
        </IconCard>

        <IconCard title="Express.js">
          <SiExpress className={`text-white ${iconClass}`} />
        </IconCard>

        <IconCard title="REST API">
          <TbApi className={`text-green-400 ${iconClass}`} />
        </IconCard>

        <IconCard title="JWT Authentication">
          <SiJsonwebtokens className={`text-pink-500 ${iconClass}`} />
        </IconCard>

        <IconCard title="Socket.IO">
          <SiSocketdotio className={`text-white ${iconClass}`} />
        </IconCard>

        {/* Generative AI */}
        <IconCard title="Generative AI">
          <TbBrain className={`text-purple-400 ${iconClass}`} />
        </IconCard>

        <IconCard title="LangChain">
          <SiLangchain className={`text-green-400 ${iconClass}`} />
        </IconCard>

        <IconCard title="Groq API">
          <TbApi className={`text-orange-400 ${iconClass}`} />
        </IconCard>

        <IconCard title="LLM">
          <TbBrain className={`text-purple-300 ${iconClass}`} />
        </IconCard>

        {/* Database */}
        <IconCard title="MongoDB">
          <BiLogoMongodb className={`text-green-400 ${iconClass}`} />
        </IconCard>

        <IconCard title="MySQL">
          <SiMysql className={`text-blue-500 ${iconClass}`} />
        </IconCard>

        {/* Programming */}
        <IconCard title="Python">
          <BiLogoPython className={`text-yellow-400 ${iconClass}`} />
        </IconCard>

        {/* Deployment and DevOps */}
        <IconCard title="Vercel">
          <SiVercel className={`text-white ${iconClass}`} />
        </IconCard>

        <IconCard title="Render">
          <SiRender className={`text-[#46E3B7] ${iconClass}`} />
        </IconCard>

        <IconCard title="Railway">
          <SiRailway className={`text-purple-500 ${iconClass}`} />
        </IconCard>

        <IconCard title="Docker">
          <SiDocker className={`text-blue-400 ${iconClass}`} />
        </IconCard>

        <IconCard title="Nginx">
          <SiNginx className={`text-green-500 ${iconClass}`} />
        </IconCard>

        <IconCard title="Linux">
          <SiLinux className={`text-yellow-400 ${iconClass}`} />
        </IconCard>

        <IconCard title="Server Management">
          <TbServer className={`text-green-400 ${iconClass}`} />
        </IconCard>

        {/* Tools */}
        <IconCard title="GitHub">
          <BiLogoGithub className={`text-white ${iconClass}`} />
        </IconCard>

        <IconCard title="Git">
          <SiGit className={`text-orange-500 ${iconClass}`} />
        </IconCard>

        <IconCard title="Postman">
          <SiPostman className={`text-orange-600 ${iconClass}`} />
        </IconCard>

        <IconCard title="VS Code">
          <DiVisualstudio className={`text-blue-500 ${iconClass}`} />
        </IconCard>

        <IconCard title="Cloudinary">
          <SiCloudinary className={`text-blue-400 ${iconClass}`} />
        </IconCard>

        <IconCard title="Razorpay">
          <SiRazorpay className={`text-blue-500 ${iconClass}`} />
        </IconCard>

        <IconCard title="Jupyter Notebook">
          <SiJupyter className={`text-orange-500 ${iconClass}`} />
        </IconCard>

        {/* Data Analytics */}
        <IconCard title="Data Analytics">
          <TbChartBar className={`text-yellow-400 ${iconClass}`} />
        </IconCard>

        <IconCard title="Excel">
          <img
            src="/Images/excel.png"
            alt="Excel"
            className={imgClass}
          />
        </IconCard>

        <IconCard title="Power BI">
          <img
            src="/Images/powerbi.png"
            alt="Power BI"
            className={imgClass}
          />
        </IconCard>

      </div>
    </div>
  );
}

export default Tech;
