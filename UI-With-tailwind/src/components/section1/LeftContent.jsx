import React from "react";
import Text from "./Text";
import img from "./img";

const LeftContent = () => {
  return (
    <div className="flex flex-col justify-between w-1/4 h-full bg-white text-black">
      <Text />
      <img />
    </div>
  );
};

export default LeftContent;