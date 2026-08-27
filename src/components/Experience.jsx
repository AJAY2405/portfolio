import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Briefcase,
  Calendar,
  MapPin,
  ExternalLink,
  X,
  Award,
  Code2,
} from "lucide-react";

const Experience = () => {
  const [showCertificate, setShowCertificate] = useState(false);

  return (
    <section
      id="experience"
      className="min-h-screen w-full px-6 py-24 md:px-16 lg:px-24 text-white"
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-gray-500 mb-3">
            Career
          </p>

          <h2 className="text-4xl md:text-5xl font-semibold">
            Experience
          </h2>

          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            My professional journey, internships, and hands-on development
            experience.
          </p>
        </motion.div>

        {/* Experience Card */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          {/* Timeline line */}
          <div className="absolute left-5 top-0 bottom-0 w-px bg-white/10 hidden md:block" />

          <div className="flex gap-6">

            {/* Timeline Icon */}
            <div className="relative z-10 hidden md:flex">
              <div className="w-10 h-10 rounded-full border border-white/20 bg-black flex items-center justify-center">
                <Briefcase size={18} />
              </div>
            </div>

            {/* Card */}
            <div
              className="flex-1 rounded-3xl border border-white/10
              bg-white/[0.03] backdrop-blur-sm
              p-6 md:p-8
              hover:border-white/20
              transition-all duration-300"
            >

              {/* Top Section */}
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-5">

                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="md:hidden w-10 h-10 rounded-xl border border-white/10 flex items-center justify-center">
                      <Briefcase size={18} />
                    </div>

                    <div>
                      <p className="text-sm text-gray-500 uppercase tracking-wider">
                        Internship
                      </p>

                      <h3 className="text-2xl md:text-3xl font-semibold">
                        Full Stack Development Intern
                      </h3>
                    </div>
                  </div>

                  <h4 className="text-lg text-gray-300 font-medium">
                    Repozitory Technologies Pvt. Ltd.
                  </h4>
                </div>

                {/* Certificate Badge */}
                <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/[0.04] w-fit">
                  <Award size={16} />
                  <span className="text-sm text-gray-300">
                    Certified
                  </span>
                </div>
              </div>

              {/* Meta Information */}
              <div className="flex flex-wrap gap-4 mt-6 text-sm text-gray-400">

                <div className="flex items-center gap-2">
                  <Calendar size={16} />
                  <span>15 June 2026 – 15 August 2026</span>
                </div>

                <div className="flex items-center gap-2">
                  <MapPin size={16} />
                  <span>Hisar, Haryana · Onsite</span>
                </div>

              </div>

              {/* Divider */}
              <div className="h-px bg-white/10 my-7" />

              {/* Project */}
              <div>
                {/* <div className="flex items-center gap-2 mb-3">
                  <Code2 size={18} />

                  <h4 className="text-lg font-medium">
                    Project
                  </h4>
                </div> */}

                {/* <h5 className="text-xl font-semibold mb-2">
                  QuickBite – Food Delivery Website
                </h5> */}

                {/* <p className="text-gray-400 leading-relaxed max-w-3xl">
                  Worked on a full-stack food delivery web application,
                  gaining practical exposure to web development,
                  industry practices, teamwork, and professional
                  development environments.
                </p> */}
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-2 mt-6">
                {[
                  "MongoDB",
                  "Express.js",
                  "React",
                  "Node.js",
                  "REST API",
                  "JWT",
                  "Socket.io",
                  "Docker",
                  "vultr VPS",
                  "Geolocation",
                  "PM2",
                  "Nginx",
                  "Webhooks",
                  "SSH",
                  "Razorpay"
                ].map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-full
                    border border-white/10
                    bg-white/[0.03]
                    text-xs text-gray-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Buttons */}
              <div className="flex flex-wrap gap-3 mt-8">

                <button
                  onClick={() => setShowCertificate(true)}
                  className="flex items-center gap-2
                  px-5 py-3 rounded-full
                  bg-white text-black
                  font-medium text-sm
                  hover:bg-gray-200
                  transition-all duration-300"
                >
                  <Award size={16} />
                  View Certificate
                </button>

                <a
                  href="https://food-delivery-website-gules.vercel.app"
                  className="flex items-center gap-2
                  px-5 py-3 rounded-full
                  border border-white/20
                  text-white text-sm
                  hover:bg-white
                  hover:text-black
                  transition-all duration-300"
                >
                  View Project
                  <ExternalLink size={16} />
                </a>

              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Certificate Modal */}
      <AnimatePresence>
        {showCertificate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md
            flex items-center justify-center p-4"
            onClick={() => setShowCertificate(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-5xl h-[85vh]
              bg-[#111] rounded-2xl overflow-hidden
              border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >

              {/* Modal Header */}
              <div className="h-14 px-5 flex items-center justify-between
              border-b border-white/10">

                <div>
                  <h3 className="font-medium">
                    Internship Certificate
                  </h3>
                </div>

                <button
                  onClick={() => setShowCertificate(false)}
                  className="w-9 h-9 rounded-full
                  border border-white/10
                  flex items-center justify-center
                  hover:bg-white hover:text-black
                  transition-all"
                >
                  <X size={18} />
                </button>

              </div>

              {/* Certificate PDF */}
              <iframe
                src="https://res.cloudinary.com/dfxr85udp/image/upload/v1787832786/repo_intern_uh56lo.pdf"
                title="Internship Certificate"
                className="w-full h-[calc(100%-56px)]"
              />

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Experience;