import { useState } from "react";
import {
  IoCreateOutline,
  IoPencil,
  IoSettingsOutline,
  IoCalendarNumberSharp,
} from "react-icons/io5";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import { HiOutlineSearch } from "react-icons/hi";
import { HiOutlineInbox } from "react-icons/hi2";
import { CiHome, CiCircleQuestion } from "react-icons/ci";
import { SlCalender } from "react-icons/sl";
import { BiPlus } from "react-icons/bi";
import { LuLayoutTemplate } from "react-icons/lu";
import { FaRegTrashCan } from "react-icons/fa6";
import { BsPersonAdd } from "react-icons/bs";
import { SiMinutemailer } from "react-icons/si";
import { TbWorld } from "react-icons/tb";
import { GrAttachment } from "react-icons/gr";

import notionGif from "./assets/notion_ai (1).png";

export default function App() {
  const [activeItem, setActiveItem] = useState("Home");
  const [showPrivate, setShowPrivate] = useState(true);
  const [showShared, setShowShared] = useState(true);

  const getItemClass = (item) =>
    `flex items-center gap-3 cursor-pointer rounded-lg px-3 py-1.5 transition-colors duration-200 ${activeItem === item
      ? "text-white/80 bg-[#2a2a2a]"
      : "text-[#9b9b9b] hover:bg-[#2a2a2a] hover:text-white"
    }`;

  return (
    <section className="min-h-screen bg-[#1a1a1a] flex">
      {/* Sidebar */}
      <aside className="bg-[#1f1f1f] w-64 h-screen border-r border-gray-800 fixed top-0 left-0 text-[#9b9b9b] flex flex-col">
        {/* Sidebar Top */}
        <div className="flex items-center justify-between px-4 mt-3">
          <div className="flex items-center gap-2 font-semibold">
            <span className="rounded-sm pl-1 pr-1 bg-[#2a2a2a] text-[#9b9b9b]">M</span>
            <span className="truncate text-white/80">Madhesh Karthik</span>
          </div>
          <div className="flex items-center gap-2">
            <MdOutlineKeyboardArrowDown className="text-xl" />
            <IoCreateOutline className="text-xl" />
          </div>
        </div>

        {/* Top Navigation */}
        <div className="flex flex-col mt-2 px-3 text-md font-medium">
          <div className={getItemClass("Search")} onClick={() => setActiveItem("Search")}>
            <HiOutlineSearch className="text-xl" />
            <span>Search</span>
          </div>
          <div className={getItemClass("Home")} onClick={() => setActiveItem("Home")}>
            <CiHome className="text-xl" />
            <span>Home</span>
          </div>
          <div className={getItemClass("Inbox")} onClick={() => setActiveItem("Inbox")}>
            <HiOutlineInbox className="text-xl" />
            <span>Inbox</span>
          </div>
        </div>

        {/* Scrollable Middle Section */}
        <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-white/30 scrollbar-track-white/10 px-3 mt-4 pb-24">
          {/* Private Section */}
          <div className="flex flex-col text-base font-medium">
            <h4
              className="text-sm font-medium text-[#b0b0b0] mb-2 px-3 cursor-pointer"
              onClick={() => setShowPrivate(!showPrivate)}
            >
              Private
            </h4>
            {showPrivate && (
              <>
                <div className={getItemClass("Student Planner")} onClick={() => setActiveItem("Student Planner")}>
                  <SlCalender className="text-xl" />
                  <span>Student Planner</span>
                </div>
                <div className={getItemClass("Class Notes")} onClick={() => setActiveItem("Class Notes")}>
                  <IoPencil className="text-xl" />
                  <span>Class Notes</span>
                </div>
                <div className={getItemClass("Add New Page")} onClick={() => setActiveItem("Add New Page")}>
                  <BiPlus className="text-xl" />
                  <span>Add New</span>
                </div>
              </>
            )}
          </div>

          {/* Shared Section */}
          <div className="flex flex-col mt-6 gap-2">
            <h4
              className="text-sm font-semibold text-[#b0b0b0] px-3 cursor-pointer"
              onClick={() => setShowShared(!showShared)}
            >
              Shared
            </h4>
            {showShared && (
              <div
                className={getItemClass("Start collaborating")}
                onClick={() => setActiveItem("Start collaborating")}
              >
                <BiPlus className="text-xl font-medium" />
                <span className="font-medium">Start collaborating</span>
              </div>
            )}
          </div>

          {/* Other Items */}
          <div className="flex flex-col mt-6 gap-3">
            <div className="flex flex-row gap-2 items-center cursor-pointer text-base font-medium pl-4">
              <IoSettingsOutline />
              <span>Settings</span>
            </div>
            <div className="flex flex-row gap-2 items-center cursor-pointer text-base font-medium pl-4">
              <LuLayoutTemplate />
              <span>Templates</span>
            </div>
            <div className="flex flex-row gap-2 items-center cursor-pointer text-base font-medium pl-4">
              <FaRegTrashCan />
              <span>Trash</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-3 pb-4">
          <div className="flex flex-row items-center gap-2 pl-2 mb-5 font-medium text-base">
            <BsPersonAdd className="text-2xl" />
            <span>Invite Members</span>
          </div>
          <div className="flex flex-row items-center justify-between px-2 text-xl">
            <div className="flex items-center gap-4">
              <IoCalendarNumberSharp />
              <SiMinutemailer />
            </div>
            <CiCircleQuestion className="text-2xl" />
          </div>
        </div>
      </aside>

      {/* Main Section */}


      <main className="ml-[550px] bg-[#1a1a1a] mt-28">

        {/* Header */}

        <div className="flex items-center justify-center">

          <img src={notionGif} alt="Notion AI" className="h-12 mr-3" />

          <h1 className="text-white/90 text-[1.6875rem] font-semibold">How can I help you today?</h1>

        </div>



        {/* Input & Controls */}

        <div className="bg-[#1f1f1f] border border-white/10 rounded-2xl p-12 ml-22 mt-10 w-[850px] grid gap-4">

          <input
            type="text"
            placeholder="Ask or find anything from your workspace..."
            className="w-full bg-transparent text-white text-lg placeholder:text-white/40 border-none outline-none"
          />



          <div className="grid grid-cols-2 items-center">
            {/* Ask / Research / Build */}
            <div className="flex items-center bg-[#1a1a1a] rounded-lg overflow-hidden w-fit">

              {/* Ask + Arrow Dropdown */}
              <div className="flex items-center">
                <button className="flex items-center bg-[#1f1f1f] border-4 border-[#1a1a1a] text-white/90 text-sm px-3 py-1.5 font-medium">
                  Ask
                </button>
                <MdOutlineKeyboardArrowDown className="ml-2 bg-[#1f1f1f] border-4 border-[#1a1a1a] text-4xl text-white/70" />
              </div>

              {/* Additional Buttons */}
              <button className="text-white/40 text-sm px-4 py-1.5 hover:text-white transition">
                Research
              </button>
              <button className="text-white/40 text-sm px-4 py-1.5 hover:text-white transition">
                Build
              </button>
            </div>
        

          {/* Source Controls */}
          <div className="grid grid-cols-[auto_auto_auto] items-center justify-end gap-3">
            <TbWorld className="text-xl text-white/40" />
            <div className="flex items-center gap-1">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/4/45/Notion_app_logo.png"
                alt="Notion"
                className="h-4 w-4 rounded-sm"
              />
              <p className="text-white/40 text-sm">All sources</p>
              <MdOutlineKeyboardArrowDown className="text-white/40" />
            </div>
            <GrAttachment className="text-white/40 text-sm" />
          </div>
        </div>
      </div>
    </main>
    </section >
  );
}