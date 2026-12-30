"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
interface TimelineItem {
  id: string;
  title: string;
  content: string;
  subItems?: string[];
}

export default function About() {
  const [timelineItems] = useState<TimelineItem[]>([
    {
      id: "1",
      title: "關於教會",
      content:
        "我們是一間座落於東涌的教會，致力服侍區內的鄰舍，與社區一同成長。教會於 2014 年成立，前身為中國基督教播道會同福堂的分堂（東涌堂）；經過多年的紮根與籌備，已於 2026 年 4 月 1 日正式自立為中國基督教播道會雅博堂，展開服侍社區的新里程。\n\n教會陪伴兒童、青少年、家長、成人及長者等不同群體同行，並透過社區服侍與伙伴合作，將祝福帶進東涌。",
    },
    {
      id: "3",
      title: "我們的使命與願景",
      content: "test",
    },
    {
      id: "4",
      title: "核心價值",
      content: "test",
    },
    {
      id: "5",
      title: "教會同工",
      content:
        "堂主任：\n 葉向榮傳道\n傳道同工：\n關曉暉傳道、申融融傳道",
    },
    {
      id: "8",
      title: "來訪我們",
      content: "test",
    },
  ]);

  const [selectedItem, setSelectedItem] = useState<string | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  const contentVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: "easeOut", delay: 0.2 },
    },
  };

  const markerVariants = {
    hidden: { opacity: 0, scale: 0.5 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4, ease: "easeOut" },
    },
  };

  return (
    <main className="site-page py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-extrabold text-center text-[#163632] mb-12 tracking-wide leading-tight">
          關於教會
        </h1>

        <motion.div
          className="relative"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="absolute left-10 w-1.5 bg-gradient-to-b from-amber-400 to-amber-600 h-full rounded-full shadow-lg"></div>
          {timelineItems.map((item, index) => (
            <motion.div
              key={item.id}
              className="relative mb-16 flex items-start"
              variants={cardVariants}
            >
              <div className="flex-shrink-0 w-20 flex justify-center relative">
                <motion.div
                  className="w-12 h-12 bg-amber-500 rounded-full absolute top-3 z-10 border-4 border-white shadow-xl flex items-center justify-center text-white font-serif font-bold text-lg"
                  variants={markerVariants}
                  whileHover={{
                    scale: 1.25,
                    backgroundColor: "#1f6f66",
                    rotate: 10,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {index + 1}
                </motion.div>
              </div>
              <div className="flex-1 pl-8">
                <motion.div
                  className="bg-white/95 backdrop-blur-lg rounded-xl shadow-xl border border-amber-200/30 p-6 sm:p-8 hover:bg-amber-50/90 transition-all duration-300"
                  onClick={() =>
                    setSelectedItem(selectedItem === item.id ? null : item.id)
                  }
                  whileHover={{
                    scale: 1.02,
                    boxShadow: "0 10px 20px rgba(0, 0, 0, 0.1)",
                  }}
                  whileTap={{ scale: 0.98 }}
                  variants={cardVariants}
                >
                  <h2 className="text-xl sm:text-2xl lg:text-3xl font-serif font-semibold text-[#163632] mb-4 tracking-wide">
                    {item.title}
                  </h2>
                  <AnimatePresence>
                    {selectedItem === item.id && (
                      <motion.div
                        className="mt-4"
                        variants={contentVariants}
                        initial="hidden"
                        animate="visible"
                        exit={{
                          opacity: 0,
                          y: 20,
                          transition: { duration: 0.3 },
                        }}
                      >
                        <div>
                            {item.subItems ? (
                              <ul className="list-none space-y-4 text-base font-sans text-gray-700 leading-relaxed">
                                {item.subItems.map((subItem, subIndex) => (
                                  <li
                                    key={subIndex}
                                    className="flex items-start"
                                  >
                                    <span className="text-amber-500 mr-2 text-xl leading-none">
                                      •
                                    </span>
                                    <div>
                                      <strong className="text-amber-700 font-semibold text-lg">
                                        {subItem}
                                      </strong>
                                      <p className="mt-1 text-gray-600 text-base leading-relaxed">
                                        {item.content}
                                      </p>
                                    </div>
                                  </li>
                                ))}
                              </ul>
                            ) : (
                              <p className="whitespace-pre-line text-base sm:text-lg font-sans text-gray-600 leading-relaxed tracking-wide">
                                {item.content}
                              </p>
                            )}
                          </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </main>
  );
}