// import React from 'react';

// function Contact() {
//   return (
    
//     <div id="contacts" className='flex min-h-[70vh] w-full items-center justify-center  duration-300 hover:scale-105 '>

  
//       <form
//         action="https://formsubmit.co/rahul372602@gmail.com"
//         method="POST"
//         className='flex flex-col items-center justify-center gap-5 p-10 w-full max-w-[500px] bg-black rounded-xl shadow-xl shadow-white-700'
//       >
//         <h1 className='text-2xl text-white font-bold'>Contact Me</h1>

//         <input
//           type="text"
//           name="name"
//           placeholder="Your Name"
//           required
//           className='w-full rounded-lg p-3 bg-white text-black'
//         />
//         <input
//           type="email"
//           name="email"
//           placeholder="Your Email"
//           required
//           className='w-full rounded-lg p-3 bg-white text-black'
//         />
//         <textarea
//           name="message"
//           placeholder="Your Message"
//           required
//           rows="5"
//           className='w-full rounded-lg p-3 bg-white text-black'
//         ></textarea>

//         <button
//           type="submit"
//           className='rounded-lg border border-white-600 bg-white-500 px-5 py-3 text-lg font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-white-600'
//         >
//           Send Message
//         </button>
//       </form>
//     </div>
    
//   );
// }

// export default Contact;


import React, { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    message: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    if (error) setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Require at least one of email or mobile
    if (!formData.mobile.trim() && !formData.email.trim()) {
      setError("Please provide either your Email or Mobile Number.");
      return;
    }

    const whatsappNumber = "918528672824";

    const whatsappMessage = `
Hello Ajay,

Name: ${formData.name}
${formData.mobile ? `Mobile: ${formData.mobile}\n` : ""}${
      formData.email ? `Email: ${formData.email}\n` : ""
    }
Description:
${formData.message}
    `;

    const encodedMessage = encodeURIComponent(whatsappMessage);

    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodedMessage}`,
      "_blank"
    );
  };

  return (
    <div
      id="contacts"
      className="flex min-h-[70vh] w-full items-center justify-center px-6"
    >
      <form
        onSubmit={handleSubmit}
        className="flex flex-col items-center justify-center gap-5
        p-8 md:p-10 w-full max-w-[500px]
        bg-black rounded-2xl
        border border-white/10
        shadow-xl shadow-white/5
        transition-all duration-300 hover:scale-[1.02]"
      >
        <h1 className="text-3xl text-white font-bold">
          Contact Me
        </h1>

        <p className="text-gray-400 text-center mb-2">
          Have a question or want to work together?
          Send me a message.
        </p>

        {/* Name */}
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Your Name"
          required
          className="w-full rounded-lg p-3 bg-white text-black outline-none"
        />

        {/* Email */}
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Your Email "
          className="w-full rounded-lg p-3 bg-white text-black outline-none"
        />

        {/* <p className="text-gray-500 text-sm -mt-3">or</p> */}

        {/* Mobile */}
        {/* <input
          type="tel"
          name="mobile"
          value={formData.mobile}
          onChange={handleChange}
          placeholder="Mobile Number (optional if Email provided)"
          pattern="[0-9]{10}"
          title="Please enter a valid 10-digit mobile number"
          className="w-full rounded-lg p-3 bg-white text-black outline-none"
        /> */}

        {/* Description */}
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Write your message or description..."
          required
          rows="5"
          className="w-full rounded-lg p-3 bg-white text-black outline-none resize-none"
        />

        {error && (
          <p className="text-red-500 text-sm w-full text-left -mt-2">
            {error}
          </p>
        )}

        {/* Send to WhatsApp */}
        <button
          type="submit"
          className="w-full rounded-lg
          bg-white text-black
          px-5 py-3 text-lg font-bold
          shadow-lg
          transition-all duration-300
          hover:-translate-y-1
          hover:bg-gray-200"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}

export default Contact;