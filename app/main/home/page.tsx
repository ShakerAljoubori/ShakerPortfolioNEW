import React from "react";
import { FaLinkedinIn } from "react-icons/fa";
import { TbBrandGithubFilled } from "react-icons/tb";
import Image from "next/image";

export default function page() {
  return (
    <div className="flex items-center my-30 justify-between mx-60">
      <section className="text-white w-150">
        <div className="flex items-center gap-x-3">
          <a href="https://www.linkedin.com/in/smaljoubori/" target="_blank">
            <div className="w-10 h-10 p my-3 border-2 text-[#a84248] rounded-3xl flex justify-center items-center hover:scale-125 duration-250">
              <FaLinkedinIn className="w-7 h-7 text-white hover:scale-105 duration-250" />
            </div>
          </a>
          <a href="https://github.com/ShakerAljoubori" target="_blank">
            <div className="w-10 h-10 p my-3 border-2 text-[#a84248] rounded-3xl flex justify-center items-center hover:scale-125 duration-250">
              <TbBrandGithubFilled className="w-7 h-7 text-white hover:scale-105 duration-250" />
            </div>
          </a>
        </div>
        <h1 className="text-[40px] font-bold mb-6">I am Shaker Aljoubori</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Saepe
          numquam exercitationem at laudantium repellendus facilis blanditiis
          officiis maxime amet eum sequi rerum praesentium perspiciatis quae
          asperiores, neque nam totam dolorum.
        </p>

        <div className="mt-20 bg-[#ff4b57] w-fit p-3 px-5 hover:bg-[#a84248] ease-in duration-250 hover:scale-125 rounded-3xl">
          <a href="/portfolio">
            <p>My Portfolio</p>
          </a>
        </div>
      </section>

      <div className="mr-50">
        <Image src="/assets/photo.png" alt="Cat" width={400} height={400} />
      </div>
    </div>
  );
}
