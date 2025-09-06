import React, { useState } from "react";
import { motion } from "framer-motion";

const RecentWork = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const openFullscreen = (src) => {
    setSelectedImage(src);
  };

  const closeFullscreen = () => {
    setSelectedImage(null);
  };

  return (
    <div className="w-full py-[60px] bg-[#18052d] flex items-center justify-center">
      <div className="container mx-auto px-4 md:px-0 ">
        {/* recent work header wrapper  */}
        <div className="flex items-center justify-center flex-col gap-6 mb-10">
          <motion.h3
            initial={{ opacity: 0, y: -100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl font-josefin capitalize font-semibold bg-gradient-to-r from-[#5dffff] to-[#ae0ca7] bg-clip-text text-transparent"
          >
            recent work
          </motion.h3>

          <motion.p
            initial={{ opacity: 0, y: -100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-xl text-[#fafafa] font-josefin font-normal"
          >
            A collection of some projects I've worked on.
          </motion.p>
        </div>

        <div className="flex flex-col items-center justify-center gap-10">
          {/* 1. Special Days */}
          <div className="md:flex items-center justify-between gap-8 space-y-8 md:space-y-0">
            <motion.div
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9 }}
              className="md:w-1/2 w-full space-y-6"
            >
              <h4 className="text-base text-[#5dffff] font-josefin font-semibold capitalize">
                featured project
              </h4>
              <h2 className="text-3xl text-white font-josefin font-bold capitalize mt-4">
                Special Days
              </h2>
              <div className="mt-6 p-4 bg-gradient-to-r from-[#dc00d3] to-[#5dffff] rounded-lg text-base text-[#fafafa] font-josefin font-normal">
                <p>Festive Vibes All Year Round: Celebrating Life's Special Moments</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9 }}
              className="md:w-1/2 w-full max-h-[341px] h-full shadow-lg shadow-[#000000] rounded-lg cursor-pointer"
              onClick={() => openFullscreen("/events.svg")}
            >
              <img
                className="w-full max-h-[341px] h-full object-cover rounded-lg"
                src="/events.svg"
                alt="events photo grid"
              />
            </motion.div>
          </div>

          {/* 2. Logistics & Delivery */}
          <div className="md:flex items-center justify-between gap-8 space-y-8 md:space-y-0">
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9 }}
              className="md:w-1/2 w-full max-h-[341px] h-full shadow-lg shadow-[#000000] rounded-lg cursor-pointer"
              onClick={() => openFullscreen("/logistics.svg")}
            >
              <img
                className="w-full max-h-[341px] h-full object-cover rounded-lg"
                src="/logistics.svg"
                alt="Logistics photo grid"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9 }}
              className="md:w-1/2 w-full space-y-6"
            >
              <h4 className="text-base text-[#5dffff] font-josefin font-semibold capitalize">
                featured project
              </h4>
              <h2 className="text-3xl text-white font-josefin font-bold capitalize mt-4">
                Logistics & Delivery
              </h2>
              <div className="mt-6 p-4 bg-gradient-to-r from-[#dc00d3] to-[#5dffff] rounded-lg text-base text-[#fafafa] font-josefin font-normal">
                <p>Route to Success: Navigating the World of Logistics</p>
              </div>
            </motion.div>
          </div>

          {/* 3. Food & Restaurant */}
          <div className="md:flex items-center justify-between gap-8 space-y-8 md:space-y-0">
            <motion.div
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9 }}
              className="md:w-1/2 w-full space-y-6"
            >
              <h4 className="text-base text-[#5dffff] font-josefin font-semibold capitalize">
                featured project
              </h4>
              <h2 className="text-3xl text-white font-josefin font-bold capitalize mt-4">
                Food & Restaurant
              </h2>
              <div className="mt-6 p-4 bg-gradient-to-r from-[#dc00d3] to-[#5dffff] rounded-lg text-base text-[#fafafa] font-josefin font-normal">
                <p>Flavors that Unite: A Pinch of Passion, A Dash of Creativity</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9 }}
              className="md:w-1/2 w-full max-h-[341px] h-full shadow-lg shadow-[#000000] rounded-lg cursor-pointer"
              onClick={() => openFullscreen("/restaurant.svg")}
            >
              <img
                className="w-full max-h-[341px] h-full object-cover rounded-lg"
                src="/restaurant.svg"
                alt="Restaurant Photo grid"
              />
            </motion.div>
          </div>

          {/* 4. Real Estate Designs */}
          <div className="md:flex items-center justify-between gap-8 space-y-8 md:space-y-0">
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9 }}
              className="md:w-1/2 w-full max-h-[341px] h-full shadow-lg shadow-[#000000] rounded-lg cursor-pointer"
              onClick={() => openFullscreen("/estate.svg")}
            >
              <img
                className="w-full max-h-[341px] h-full object-cover rounded-lg"
                src="/estate.svg"
                alt="Real Estate Photo Grid"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9 }}
              className="md:w-1/2 w-full space-y-6"
            >
              <h4 className="text-base text-[#5dffff] font-josefin font-semibold capitalize">
                featured project
              </h4>
              <h2 className="text-3xl text-white font-josefin font-bold capitalize mt-4">
                Real Estate Designs
              </h2>
              <div className="mt-6 p-4 bg-gradient-to-r from-[#dc00d3] to-[#5dffff] rounded-lg text-base text-[#fafafa] font-josefin font-normal">
                <p>Home is Where the Heart Is: Capturing the Essence of Real Estate</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Fullscreen Overlay */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50">
          <button
            onClick={closeFullscreen}
            className="absolute top-6 right-6 text-white text-3xl font-bold"
          >
            ✕
          </button>
          <img
            src={selectedImage}
            alt="fullscreen view"
            className="max-w-[90%] max-h-[90%] object-contain rounded-lg shadow-lg"
          />
        </div>
      )}
    </div>
  );
};

export default RecentWork;
