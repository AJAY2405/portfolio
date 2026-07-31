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
} from "react-icons/bi";
import {
  SiMysql,
  SiPython,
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
} from "react-icons/si";
import { DiVisualstudio } from "react-icons/di";
import { TbApi } from "react-icons/tb";
import { motion } from "framer-motion";

function Tech() {
  const variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
  };

  const IconCard = ({ children }) => (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      transition={{ duration: 0.5 }}
    >
      {children}
    </motion.div>
  );

  const iconClass = "text-[50px] hover:-translate-y-2 transition";
  const imgClass = "w-[50px] h-[50px] object-contain hover:-translate-y-2 transition";

  return (
    <div
      id="tech"
      className="flex min-h-[70vh] w-full flex-col items-center justify-center gap-16 px-4 py-10"
    >
      <motion.h1
        variants={variants}
        initial="hidden"
        whileInView="visible"
        transition={{ duration: 0.5 }}
        className="text-4xl font-light text-white md:text-6xl text-center"
      >
        Technologies
      </motion.h1>

      <div className="flex flex-wrap items-center justify-center gap-10 p-2 max-w-6xl w-full">
        {/* Tech Icons All Together */}
        <IconCard><BiLogoHtml5 className={`text-orange-600 ${iconClass}`} /></IconCard>
        <IconCard><BiLogoCss3 className={`text-blue-600 ${iconClass}`} /></IconCard>
        <IconCard><BiLogoJavascript className={`text-yellow-400 ${iconClass}`} /></IconCard>
        <IconCard><BiLogoReact className={`text-blue-400 ${iconClass}`} /></IconCard>
        <IconCard><BiLogoTailwindCss className={`text-sky-400 ${iconClass}`} /></IconCard>
        <IconCard><BiLogoNodejs className={`text-green-500 ${iconClass}`} /></IconCard>
        <IconCard><SiPython className={`text-yellow-400 ${iconClass}`} /></IconCard>
        <IconCard><BiLogoMongodb className={`text-green-400 ${iconClass}`} /></IconCard>
        <IconCard><SiMysql className={`text-blue-500 ${iconClass}`} /></IconCard>
        <IconCard><SiShadcnui className={`text-white ${iconClass}`} /></IconCard>
        <IconCard><SiVercel className={`text-white ${iconClass}`} /></IconCard>
        <IconCard><SiRender className={`text-[#46E3B7] ${iconClass}`} /></IconCard>
        <IconCard><SiRailway className={`text-purple-500 ${iconClass}`} /></IconCard>
        <IconCard><SiRazorpay className={`text-blue-500 ${iconClass}`} /></IconCard>
        <IconCard><SiSocketdotio className={`text-white ${iconClass}`} /></IconCard>
        <IconCard><SiDocker className={`text-blue-400 ${iconClass}`} /></IconCard>
        <IconCard><DiVisualstudio className={`text-blue-500 ${iconClass}`} /></IconCard>
        <IconCard><SiBootstrap className={`text-purple-500 ${iconClass}`} /></IconCard>
        <IconCard><SiRedux className={`text-purple-400 ${iconClass}`} /></IconCard>
        <IconCard><SiCloudinary className={`text-blue-400 ${iconClass}`} /></IconCard>
        <IconCard><SiJsonwebtokens className={`text-pink-500 ${iconClass}`} /></IconCard>
        {/* <IconCard><TbApi className={`text-green-400 ${iconClass}`} /></IconCard> */}
        <br />

        <IconCard>
          <img src="/Images/excel.png" alt="Excel" className={imgClass} />
        </IconCard>
        <IconCard>
          <img src="/Images/powerbi.png" alt="Power BI" className={imgClass} />
        </IconCard>
        <IconCard><SiJupyter className={`text-orange-500 ${iconClass}`} /></IconCard>
        <IconCard><BiLogoGithub className={`text-white ${iconClass}`} /></IconCard>
        <IconCard><SiPostman className={`text-orange-600 ${iconClass}`} /></IconCard>
      </div>
    </div>
  );
}

export default Tech;