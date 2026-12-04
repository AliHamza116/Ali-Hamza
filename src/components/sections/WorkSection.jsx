"use client";

import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { BsArrowUpRight, BsGithub } from "react-icons/bs";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import Link from "next/link";
import Image from "next/image";
import WorkSliderBtns from "@/components/WorkSliderBtns";

const projects = [
  {
    num: "01",
    title: "TrustDash : AI Badges & Summary",
    category: "AI-Powered SaaS",
    description:
      "A production AI-powered SaaS application developed with Kineteck Solutions. It analyzes customer reviews, generates AI-driven summaries, and creates trust badges, summaries, and announcements to help online businesses improve customer confidence.",
    stack: [
      { name: "Html 5" },
      { name: "CSS" },
      { name: "React.js" },
      { name: "Polaris" },
      { name: "Node.js" },
      { name: "Express" },
      { name: "GraphQL" },
      { name: "PostgreSQL" },
    ],
    image: "/assets/work/thumb1.jpg",
    live: "https://apps.shopify.com/trustdash?search_id=0f1d09d5-72af-44f0-b01f-a8e5cc055a4a&surface_detail=trustdash&surface_inter_position=1&surface_intra_position=1&surface_type=search",
  },
  {
    num: "02",
    title: "PackDash",
    category: "SaaS Application",
    description:
      "A production SaaS app built at Kineteck Solutions. PackDash helps Shopify merchants build customer trust by recording packing videos for every order, with AI-powered video analysis that assists users with smart insights, and automatically sending them via email with OTP verification reducing false claims and improving delivery transparency.",
    stack: [
      { name: "React.js" },
      { name: "Polaris" },
      { name: "Node.js" },
      { name: "Express" },
      { name: "GraphQL" },
      { name: "PostgreSQL" },
    ],
    image: "/assets/work/thumb2.jpg",
  },
  {
    num: "03",
    title: "SmartStockAI",
    category: "Inventory Management System",
    description:
      "SmartStock AI, is our Final Year Project (FYP), an AI-powered inventory management system built with the MERN Stack and AI Models. It combines real-time market intelligence with inventory analytics to recommend which products businesses should invest in.",
    stack: [
      { name: "React.js" },
      { name: "MUI" },
      { name: "Framer Motion" },
      { name: "Node.js" },
      { name: "Express" },
      { name: "Mongodb" },
      { name: "Gemini AI" },
      { name: "Tavily" },
    ],
    image: "/assets/work/thumb3.jpg",
    live: "https://smartstockai-fyp.vercel.app/",
  },
  {
    num: "04",
    title: "Travel App",
    category: "Travel App",
    description:
      "A fully responsive and visually appealing travel App built with Next.js and Tailwind CSS, focusing on intuitive UI/UX and smooth navigation.",
    stack: [
      { name: "Html 5" },
      { name: "Tailwind.css" },
      { name: "Next.js 15" },
    ],
    image: "/assets/work/thumb4.jpg",
    live: "https://travel-app-phi.vercel.app/",
    github: "https://github.com/AliHamza116/travel_app.git",
  },
  {
    num: "05",
    title: "Marketing app",
    category: "Zeta Marketing Theme",
    description:
      "A responsive, dark-themed marketing web application built with React.js and Tailwind CSS during my time at Three Arrows Company.",
    stack: [{ name: "Html 5" }, { name: "Tailwind.css" }, { name: "React.js" }],
    image: "/assets/work/thumb5.jpg",
    live: "https://zeta-dark.vercel.app/",
    github: "https://github.com/AliHamza116/Zeta.git",
  },
];

const WorkSection = () => {
  const [project, setProject] = useState(projects[0]);

  const handleSlideChange = (swiper) => {
    const currentIndex = swiper.activeIndex;
    setProject(projects[currentIndex]);
  };

  return (
    <div className="container mx-auto">
      {/* ── MOBILE layout: single unified swiper ── */}
      <div className="xl:hidden">
        <Swiper
          spaceBetween={30}
          slidesPerView={1}
          className="mb-12"
          onSlideChange={handleSlideChange}
        >
          {projects.map((p, index) => (
            <SwiperSlide key={index} className="w-full">
              {/* image */}
              <div className="h-[300px] relative flex justify-center bg-pink-50/20 mb-6">
                <div className="absolute inset-0 bg-black/10 z-10" />
                <div className="relative w-full h-full">
                  <Image
                    src={p.image}
                    fill
                    sizes="100vw"
                    className="object-contain"
                    alt={p.title}
                  />
                </div>
              </div>
              {/* description */}
              <div className="flex flex-col gap-4">
                <div className="text-8xl leading-none font-extrabold text-transparent text-outline">{p.num}</div>
                <div className="flex items-center gap-4">
                  <h2 className="text-[32px] font-bold leading-none text-white capitalize">{p.title}</h2>
                  {p.live && (
                    <Link href={p.live} target="_blank" rel="noopener noreferrer">
                      <TooltipProvider delayDuration={100}>
                        <Tooltip>
                          <TooltipTrigger className="w-[44px] h-[44px] rounded-full bg-white/5 flex justify-center items-center group shrink-0">
                            <BsArrowUpRight className="text-white text-xl group-hover:text-accent" />
                          </TooltipTrigger>
                          <TooltipContent><p>Live Project</p></TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </Link>
                  )}
                  {p.github && (
                    <Link href={p.github} target="_blank" rel="noopener noreferrer">
                      <TooltipProvider delayDuration={100}>
                        <Tooltip>
                          <TooltipTrigger className="w-[44px] h-[44px] rounded-full bg-white/5 flex justify-center items-center group shrink-0">
                            <BsGithub className="text-white text-xl group-hover:text-accent" />
                          </TooltipTrigger>
                          <TooltipContent><p>Github repository</p></TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </Link>
                  )}
                </div>
                <h3 className="text-[18px] font-semibold text-accent/80 capitalize">{p.category}</h3>
                <p className="text-white/60">{p.description}</p>
                <ul className="flex gap-4 flex-wrap">
                  {p.stack.map((item, i) => (
                    <li key={i} className="text-lg text-accent">
                      {item.name}{i !== p.stack.length - 1 && ","}
                    </li>
                  ))}
                </ul>
                <div className="border border-white/20" />
              </div>
            </SwiperSlide>
          ))}
          <WorkSliderBtns
            containerStyles="flex gap-2 absolute right-0 top-[134px] z-20 w-full justify-between"
            btnsStyles="bg-accent hover:bg-accent-hover text-primary text-[22px] w-[44px] h-[44px] flex justify-center items-center transition-all"
          />
        </Swiper>
      </div>

      {/* ── DESKTOP layout: original two-column ── */}
      <div className="hidden xl:flex xl:flex-row xl:gap-[30px]">
        <div className="xl:w-[50%] xl:h-[460px] flex flex-col xl:justify-between">
          <div className="flex flex-col gap-[30px] h-[50%]">
            <div className="text-8xl leading-none font-extrabold text-transparent text-outline">{project.num}</div>
            <div className="flex items-center gap-4">
              <h2 className="text-[42px] font-bold leading-none text-white group-hover:text-accent transition-all duration-500 capitalize">{project.title}</h2>
              {project.live && (
                <Link href={project.live} target="_blank" rel="noopener noreferrer">
                  <TooltipProvider delayDuration={100}>
                    <Tooltip>
                      <TooltipTrigger className="w-[50px] h-[50px] rounded-full bg-white/5 flex justify-center items-center group shrink-0">
                        <BsArrowUpRight className="text-white text-2xl group-hover:text-accent" />
                      </TooltipTrigger>
                      <TooltipContent><p>Live Project</p></TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </Link>
              )}
              {project.github && (
                <Link href={project.github} target="_blank" rel="noopener noreferrer">
                  <TooltipProvider delayDuration={100}>
                    <Tooltip>
                      <TooltipTrigger className="w-[50px] h-[50px] rounded-full bg-white/5 flex justify-center items-center group shrink-0">
                        <BsGithub className="text-white text-2xl group-hover:text-accent" />
                      </TooltipTrigger>
                      <TooltipContent><p>Github repository</p></TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </Link>
              )}
            </div>
            <h3 className="text-[20px] font-semibold text-accent/80 capitalize -mt-4">{project.category}</h3>
            <p className="text-white/60">{project.description}</p>
            <ul className="flex gap-4 flex-wrap">
              {project.stack.map((item, index) => (
                <React.Fragment key={index}>
                  <li className="text-xl text-accent inline">
                    {item.name}{index !== project.stack.length - 1 && ","}
                  </li>
                </React.Fragment>
              ))}
            </ul>
            <div className="border border-white/20" />
          </div>
        </div>
        <div className="xl:w-[50%]">
          <Swiper
            spaceBetween={30}
            slidesPerView={1}
            className="xl:h-[520px] mb-12"
            onSlideChange={handleSlideChange}
          >
            {projects.map((p, index) => (
              <SwiperSlide key={index} className="w-full">
                <div className="h-[460px] relative group flex justify-center bg-pink-50/20">
                  <div className="absolute top-0 bottom-0 w-full h-full bg-black/10 z-10" />
                  <div className="relative w-full h-full">
                    <Image
                      src={p.image}
                      fill
                      sizes="50vw"
                      className="object-contain"
                      alt={p.title}
                    />
                  </div>
                </div>
              </SwiperSlide>
            ))}
            <WorkSliderBtns
              containerStyles="flex gap-2 absolute right-0 bottom-0 z-20 xl:w-max xl:justify-none"
              btnsStyles="bg-accent hover:bg-accent-hover text-primary text-[22px] w-[44px] h-[44px] flex justify-center items-center transition-all"
            />
          </Swiper>
        </div>
      </div>
    </div>
  );
};

export default WorkSection;
