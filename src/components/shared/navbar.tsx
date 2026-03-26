import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useConnection } from "../../context/connected_context";
import truncateMiddle from "../../utils/truncate_text";
import { useAccount } from "wagmi";

const NavBar = () => {
  const { isConnected, address } = useAccount();
  const { setUser, user } = useConnection();
  const [copied, setCopied] = useState<boolean>(false);

  const navigate = useNavigate();

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(address || "");

    setCopied(true);

    setTimeout(() => setCopied(false), 1500);
  };

  const logout = () => {
    setUser(null);
    navigate("/");
  };

  return (
    <nav className="w-full h-[84px] fixed top-0 left-0 flex items-center justify-center px-4 z-40 backdrop-blur-lg bg-[#1A1D1F] text-white font-main tracking-wide">
      <div className="w-full flex items-center justify-between xl:max-w-[1258px]">
        <div className="flex items-center gap-[12px]">
          <Link to={"/"}>
            <img src="/images/logo.png" alt="Perpbot" className="w-[48px]" />
          </Link>
          <div className="justify-center flex flex-col text-[15px] font-medium">
            <p>PERPBOT</p>
            <p onClick={copyToClipboard}>
              {copied ? "Copied!" : truncateMiddle(address || "", 13, 4)}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <p className="text-[18px] text-[#8494A4]">EN</p>
          <button
            onClick={logout}
            className="flex gap-2 items-center justify-center p-3 bg-white text-black shadow-inner rounded-lg "
          >
            <p className="hidden sm:block font-bold">Log out</p>
            <img src="/images/logout.svg" alt="logout" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
