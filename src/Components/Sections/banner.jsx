
import React from 'react';
import { motion } from 'framer-motion';

const Banner = () => {
    return (
        <div className='w-full min-h-[880px] h-full bg-[url("/bg.png")] bg-cover bg-center bg-no-repeat flex items-center justify-center relative bg-[#18052d]'>
            <div className="container mx-auto px-4 md:px-0 ">
                <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                    {/* text wrapper  */}
                    <div className='w-full md:max-w-1/2 space-y-6 relative z-20'>
                        <div className='hover:scale-120 transition-transform flex items-center flex-col justify-center'>
                        <motion.h1 initial={{ opacity: 0, y: -50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className='text-5xl md:text-5xl text-white font-josefin font-semibold capitalize mb-2'>
                            Hi, I'm George
                        </motion.h1>
                        </div>

                        <motion.h3 initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} className='text-4xl md:text-7xl font-josefin capitalize font-semibold bg-gradient-to-r from-[#5dffff] to-[#ae0ca7] bg-clip-text text-transparent mb-2'>
                            A Graphic designer & font-end developer.
                        </motion.h3>

                        <motion.p 
                            initial={{ opacity: 0, y: -50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="text-lg md:text-1.5xl text-[#fafafa] font-josefin font-normal leading-8 drop-shadow-[0_0_2px_rgba(0,0,0,0.9)] mb-4"
                        >
                             I create bold brand identities, and eye-catching social media designs; focusing on clean code and efficient designs, ensure seamless interactions that align with both user expectations and business objectives
                        </motion.p>

                        <div className="flex gap-4">
                            <motion.a
                                href="#contact"
                                initial={{opacity: 0, x:-100}}
                                animate={{opacity: 1, x: 0}}
                                transition={{duration: 0.6}}
                                className='bg-gradient-to-r from-[#5dffff] to-[#ae0ca7] py-2 px-6 rounded-3xl text-lg text-white font-josefin font-semibold capitalize cursor-pointer shadow-lg'
                            >
                                Contact Me
                            </motion.a>
                            <motion.a
                                href="#work"
                                initial={{opacity: 0, x:-100}}
                                animate={{opacity: 1, x: 0}}
                                transition={{duration: 0.6}}
                                className='bg-gradient-to-r from-[#5dffff] to-[#ae0ca7] py-2 px-6 rounded-3xl text-lg text-white font-josefin font-semibold capitalize cursor-pointer shadow-lg'
                            >
                                View My Work
                            </motion.a>
                        </div>
                    </div>

                    <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className='relative md:right-10 bottom-0 w-full flex justify-center md:block'>
                        <img 
                            className='md:max-w-[700px] w-full max-w-[280px] min-h-[250px] md:min-h-[650px] h-auto p-1 rounded-full object-cover border-2 border-cyan-300 shadow-lg hover:scale-109 transition-transform duration-300 hover:shadow-cyan-500/25' 
                            src="/SAVE_20230723_194513.jpg" alt="profile photo" 
                        />
                    </motion.div>
                </div>
            </div>
            {/* Responsive styles for mobile */}
            <style>{`
                @media (max-width: 768px) {
                    .text-5xl { font-size: 2rem; }
                    .text-7xl, .text-4xl { font-size: 1.5rem; }
                    .max-w-[700px] { max-width: 350px !important; }
                    .min-h-[650px] { min-height: 300px !important; }
                }
            `}</style>
        </div>
    );
};

export default Banner;