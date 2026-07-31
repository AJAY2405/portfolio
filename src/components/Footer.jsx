import React from 'react'
import { BsLinkedin } from 'react-icons/bs'
import { SiLeetcode, SiGeeksforgeeks } from 'react-icons/si'

const Footer = () => {
  return (
    <footer className="w-full bg-transparent text-white py-6 px-6 md:px-16 border-t border-gray-800">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <a
          href="#home"
          className="text-xs md:text-sm font-light tracking-wide text-gray-300 hover:text-white transition"
        >
          © {new Date().getFullYear()} AJAY SAHANI
        </a>

        <ul className="flex items-center gap-4 text-gray-400">
          <a href="https://www.linkedin.com/in/ajay-sahani2411/" target="_blank" rel="noreferrer">
            <li className="text-sm hover:text-white hover:scale-110 transition">
              <BsLinkedin />
            </li>
          </a>

          <a href="https://leetcode.com/u/Ajay-Sahnai/" target="_blank" rel="noreferrer">
            <li className="text-sm hover:text-white hover:scale-110 transition">
              <SiLeetcode />
            </li>
          </a>

          <a href="https://www.geeksforgeeks.org/profile/ajaysahani?tab=activity" target="_blank" rel="noreferrer">
            <li className="text-sm hover:text-white hover:scale-110 transition">
              <SiGeeksforgeeks />
            </li>
          </a>
        </ul>
      </div>
    </footer>
  )
}

export default Footer