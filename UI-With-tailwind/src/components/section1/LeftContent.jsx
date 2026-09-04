import React from "react";

const LeftContent = () => {
  return (
    <div className="flex flex-col justify-between w-1/4 h-full bg-white text-black">

      <div className="w-full min-w-0 p-4">
        <h3 className="text-5xl font-bold leading-tight whitespace-nowrap leading-[1.1]">
          Prospective <br />
          <span >Customer</span> <br />
          Segmentation
        </h3>

        <h5 className="mt-6 text-lg font-normal leading-relaxed">
          Ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
          aliquip ex ea commodo consequat.
        </h5>
      </div>

      <div className="p-4 text-4xl">
        <i className="ri-arrow-right-up-line"></i>
      </div>

    </div>
  );
};

export default LeftContent;