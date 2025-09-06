import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <div className='w-full md:min-h-[1043px] py-[60px] h-full flex items-center justify-center bg-[#18052d]'>
            <div className="container mx-auto px-4 md:px-0">
                <div className="flex items-center flex-col justify-center">
                    {/* about header wrapper  */}
                    <div className='flex items-center justify-center flex-col gap-6 mb-10'>
                        <motion.h3 initial={{ opacity: 0, y: -100 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className='text-5xl font-josefin capitalize font-semibold bg-gradient-to-r from-[#5dffff] to-[#ae0ca7] bg-clip-text text-transparent'>
                            about
                        </motion.h3>

                        <motion.p initial={{ opacity: 0, y: -100 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className='text-xl text-[#fafafa] font-josefin font-normal leading-7 max-w-[800px] w-full'>
                            I'm a passionate graphic designer and web developer who loves turning ideas into visuals that connect.
              My journey in design and development has equipped me with a unique skill set that blends creativity with technical expertise, which is why my work balances creativity with functionality,
              making sure every project is not only beautiful but also purposeful.
                        </motion.p>
                    </div>

                    {/* about skills wrapper */}

                    <motion.dev initial={{ opacity: 0, y: 200 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }} className='max-w-[895px] w-full md:min-h-[657px] h-full'>
                        
                        <img className='w-full h-full object-cover' src="/create_portfolio_lead.webp" alt="portfolio web image" />
                    </motion.dev>
                </div>
            </div>
        </div>
    );
};

export default About;