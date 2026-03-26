import React from "react";

type Props = {
  className?: string;
  children: React.ReactNode;
};

const PageBackground = ({ children, className }: Props) => {
  return (
    <main
      className={`flex w-full min-h-screen font-btn items-center justify-center flex-col px-4 max-md:bg-contain py-[120px] relative ${className}`}
      style={{ overflow: "hidden" }}
    >
      <div className=' h-fill-available w-full absolute top-0 left-0 -z-10 hidden md:block bg-[url(/images/bg_xl.png)] bg-cover bg-center bg-no-repeat' />
      <div className=' h-fill-available w-full absolute top-0 left-0 -z-10 hidden md:hidden sm:block bg-[url(/images/bg_md.png)] bg-cover bg-center bg-no-repeat' />
      <div className=' h-fill-available w-full absolute top-0 left-0 -z-10 block sm:hidden bg-[url(/images/bg_sm.png)] bg-cover bg-top bg-no-repeat' />
      {children}
    </main>
  );
};

export default PageBackground;
