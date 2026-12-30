import React from "react";

const ScheduleBlock = ({
  title,
  date,
  time,
}: {
  title: string;
  date: string;
  time: React.ReactNode;
}) => (
  <div className="relative bg-white p-4 sm:p-6 md:p-8 rounded-2xl shadow-md text-[#163632] w-full min-w-[200px] max-w-[90vw] sm:max-w-[30vw] border border-[#c3e7de] overflow-hidden">
    <div className="absolute top-4 left-4 w-6 h-6 bg-[#e3f4ef] rounded-full flex items-center justify-center">
      <svg
        className="w-4 h-4 text-[#1f6f66]"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    </div>
    <h3 className="text-xl sm:text-2xl font-bold text-[#163632] border-b border-[#d7efe8] pb-3 pl-8 font-serif">
      {title}
    </h3>
    <p className="mt-4 text-base sm:text-lg font-serif text-[#1d6b61]">
      {date}
    </p>
    <p className="mt-3 text-base sm:text-lg font-serif text-[#8a5a28]">
      {time}
    </p>
  </div>
);

const Schedule = () => {
  return (
    <section id="timetable" className="bg-[#f7fcfb] py-16 sm:py-20 px-4">
      <div className="text-center w-full max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#163632] mb-8 font-serif tracking-wide">
          崇拜時間表
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mt-6 justify-center">
          <ScheduleBlock
            title="成人崇拜"
            date="週日上午"
            time="10:00 - 11:30"
          />
          <ScheduleBlock
            title="兒童崇拜"
            date="週日上午"
            time="10:00 - 11:30"
          />
          <ScheduleBlock
            title="家庭崇拜及家聚"
            date="每月第二週合堂崇拜"
            time={
              <>
                家庭崇拜：10:00 - 11:30
                <br />
                家聚：11:30 - 13:00
              </>
            }
          />
          <div className="col-span-1 sm:col-span-2 lg:col-span-3 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <ScheduleBlock
              title="少年小組"
              date="週六"
              time="16:00 - 18:00"
            />
            <ScheduleBlock
              title="祈禱會"
              date="每月第三個崇拜後"
              time="11:30 - 13:00"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Schedule;
