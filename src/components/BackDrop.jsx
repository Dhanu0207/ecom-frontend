import React from 'react'

const BackDrop = ({ data }) => {
  return (
    <div
      className={`
        fixed
        left-0
        w-screen
        h-screen
        z-20

        bg-black/30
        backdrop-blur-sm

        transition-all
        duration-300

        ${data ? "top-[70px]" : "top-0"}
      `}
    />
  );
};

export default BackDrop;