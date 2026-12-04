"use client";
import React from "react";
import CountUp from "react-countup";

const stats = [
  {
    num: 1.5,
    suffix: "+",
    decimals: 1,
    text: "Years Of Experience",
  },
  {
    num: 14,
    text: "Projects completed",
  },
  {
    num: 18,
    text: "Technologies mastered",
  },
  {
    num: 999,
    text: "Code commits",
  },
];

const Stats = () => {
  return (
    <section className="pt-4 pb-24 xl:pt-0 xl:pb-0">
      <div className="container mx-auto">
        <div className="flex flex-wrap gap-6 max-w-[80vw] mx-auto xl-max-w-none">
          {stats.map((item, index) => {
            return (
              <div
                className="flex-1 flex gap-4 items-center justify-center xl:justify-start"
                key={index}
              >
                <CountUp
                  end={item.num}
                  suffix={item.suffix || ""}
                  decimals={item.decimals || 0}
                  duration={5}
                  delay={3}
                  className="text-4xl xl:text-6xl font-extrabold"
                />
                <p
                  className={`${
                    item.text.length < 15 ? "max-w-[100px]" : "max-w-[150px]"
                  } leading-snug text-white/80`}
                >
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Stats;
