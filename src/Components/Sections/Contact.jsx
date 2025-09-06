import React from 'react';
import { FaWhatsapp } from "react-icons/fa";
import { FaMailBulk } from 'react-icons/fa';
import { IoLocationSharp } from 'react-icons/io5';
import { motion } from 'framer-motion';
import { FaTwitter } from 'react-icons/fa';

import emailjs from '@emailjs/browser';
import { useState } from 'react';





const Contact = () => {




    const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [popup, setPopup] = useState({
    show: false,
    message: "",
    type: ""
  });

  const showPopup = (message, type) => {
    setPopup({ show: true, message, type });
    setTimeout(() => {
      setPopup({ show: false, message: "", type: "" });
    }, 3000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    emailjs.sendForm(
      process.env.REACT_APP_SERVICE_ID || import.meta.env.VITE_SERVICE_ID,
      process.env.REACT_APP_TEMPLATE_ID || import.meta.env.VITE_TEMPLATE_ID,
      e.target,
      process.env.REACT_APP_PUBLIC_KEY || import.meta.env.VITE_PUBLIC_KEY
    )
    .then((result) => {
      showPopup("Message sent successfully!", "success");
      setFormData({ name: "", email: "", message: "" });
      e.target.reset();
    })
    .catch(() => showPopup("Oops! Something went wrong. Please try again.", "error"));
  };


    return (
        <div className='w-full py-[60px] bg-[#18052d] flex items-center justify-center'>
            <div className="container mx-auto px-4 md:px-0">


                {/* contact header wrapper  */}
                <div className='flex items-center justify-center flex-col gap-6 mb-10'>
                    <motion.h3 initial={{ opacity: 0, y: -100 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className='text-5xl font-josefin capitalize font-semibold bg-gradient-to-r from-[#5dffff] to-[#ae0ca7] bg-clip-text text-transparent'>
                        Contact Me
                    </motion.h3>

                </div>

                <div className="md:flex justify-between gap-10 space-y-10 md:space-y-0">
                    {/* text wrapper  */}
                    <motion.div initial={{ opacity: 0, x: -100 }}
                        whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.9 }} className='md:w-1/2 w-full space-y-6'>
                        <h3 className='text-4xl text-[#5dffff] font-josefin font-semibold capitalize'>leave me a message</h3>
                        <p className='text-lg text-[#fafafa] font-josefin font-normal leading-7'>I’d love to hear from you! Whether you’re interested in collaborating, need a fresh design for your brand, or just want to say hello, feel free to reach out. Fill out the form or connect with me through my email and socials — I’ll get back to you as soon as possible..</p>

                        {/* contacts box  */}
                        <div className="flex flex-col gap-4">
                            <div className="flex items-center gap-3">
                                <button className='bg-gradient-to-r from-[#5dffff] to-[#ae0ca7] w-[45px] h-[45px] flex items-center justify-center rounded-xl text-lg text-white font-josefin font-semibold capitalize'><FaWhatsapp /></button>
                                <p className='text-base text-[#fafafa] font-josefin font-normal'>send a DM {" "}
                                    <a 
                                        href="https://wa.me/2349029542943" 
                                        target="_blank" 
                                        rel="noopener noreferrer"
                                        className="text-green-400 hover:text-green-300 transition-colors underline"
                                    >
                                        whatsapp
                                    </a>
                                </p>
                            </div>

                          <div>
                           <a href="https://twitter.com/messages/compose?recipient_id=linuson_1" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3">
                              <button className='bg-gradient-to-r from-[#5dffff] to-[#ae0ca7] w-[45px] h-[45px] flex items-center justify-center rounded-xl text-lg text-white font-josefin font-semibold capitalize'><FaTwitter /></button>
                              <p className='text-base text-[#90eDef] font-josefin font-normal'>@linuson_1</p>
                          </a>
                          </div>

                            <div className="flex items-center gap-3">
                                <a href="mailto:linuson.g.linuson@gmail.com" className="flex items-center gap-4">
                                    <button className='bg-gradient-to-r from-[#5dffff] to-[#ae0ca7] w-[45px] h-[45px] flex items-center justify-center rounded-xl text-lg text-white font-josefin font-semibold capitalize'><FaMailBulk /></button>
                                    <p className='text-base text-[#008ECC] font-josefin font-normal'>linuson.g.linuson@gmail.com</p>
                                </a>
                            </div>

                          
                        </div>
                    </motion.div>

                    {/* contact wrapper  */}
                    <motion.form initial={{opacity: 0, y: 300}} whileInView={{opacity: 1, y: 0}} transition={{duration: 0.6}} className='md:w-1/2 w-full flex flex-col gap-6 p-6 shadow-xl shadow-[#fafafa] rounded-3xl'>
                        <div className='flex flex-col gap-2 w-full'>
                            <label htmlFor="name" className='text-base text-white font-josefin font-medium capitalize'></label>
                            <input className=' w-full h-[48px] border border-[#fafafa] bg-none pl-3 rounded-3xl placeholder-white text-white font-josefin font-medium' 
                            type="text" 
                            placeholder='Your Name...' 
                            value={formData.name}
                            id='name'
                            onChange={(e) =>
                                setFormData({ ...formData, name: e.target.value })
                                }
                            />

                        </div>


                        <div className='flex flex-col gap-2 w-full'>
                            <label htmlFor="email" className='text-base text-white font-josefin font-medium capitalize'></label>
                            <input className=' w-full h-[48px] placeholder-white text-white font-josefin font-medium border border-[#fafafa] bg-none pl-3 rounded-3xl' 
                            type="text" 
                            placeholder='example@email.com' 
                            value={formData.email}
                            id='email' 
                            onChange={(e) =>
                                setFormData({ ...formData, email: e.target.value })
                                }
                            />
                        </div>
                        <div className='flex flex-col gap-2 w-full'>
                            <label htmlFor="message" className='text-base text-white font-josefin font-medium capitalize'></label>
                            <textarea className='w-full min-h-[100px] pt-3 h-full border border-[#fafafa] bg-none pl-3 rounded-3xl placeholder-white text-white font-josefin font-medium' 
                            placeholder='How can I help?' 
                            value={formData.message}
                            id='message'
                            onChange={(e) =>
                                setFormData({ ...formData, message: e.target.value })
                                }
                            />
                        </div>

                        <div className='flex flex-col gap-2 w-full'>
                            <button type="submit" className="w-full bg-blue-500 text-white py-3 px-6 rounded font-medium transition relative overflow-hidden hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(59,130,246,0.4)]">
                                Submit
                            </button>
                        </div>

                    </motion.form>
                </div>

                {popup.show && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/50">
          <div className={`bg-white rounded-lg p-6 shadow-lg max-w-sm w-full mx-4 transform transition-all duration-300 ${popup.show ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}>
            <div className="text-center">
              {popup.type === "success" ? (
                <div className="text-green-500 mb-3">
                  <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
              ) : (
                <div className="text-red-500 mb-3">
                  <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                  </svg>
                </div>
              )}
              <p className={`text-lg font-medium ${popup.type === "success" ? "text-green-700" : "text-red-700"}`}>
                {popup.message}
              </p>
            </div>
          </div>
        </div>
      )}
            </div>
        </div>
    );
};

export default Contact;