import { useAccount } from "wagmi";
import truncateMiddle from "../../utils/truncate_text";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import QRCode from "react-qr-code";
import { useNavigate } from "react-router-dom";
import { useConnection } from "../../context/connected_context";

const ReferralLink = () => {
  const navigate = useNavigate();

  const { user } = useConnection();
  const referralLink = `${window.location.origin}?ref=${user.referralCode}`;

  const [copied, setCopied] = useState<boolean>(false);
  const [showQRcode, setShowQRcode] = useState<boolean>(false);

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(referralLink);

    setCopied(true);

    setTimeout(() => setCopied(false), 1500);
  };

  const goToReferralPage = () => {
    navigate("/referral-program");
  };

  return (
    <>
      <div className="bg-linear-degree p-6 rounded-md flex flex-col gap-4">
        {/* Referral title */}
        <div className="flex gap-4 items-center">
          <span className="w-[16px] h-[32px] bg-[#B1E5FC] rounded-md"></span>
          <p className="text-[16px] sm:text-[20px] font-medium">
            Your Referral Link
          </p>
        </div>

        {/* referral link url */}
        <div className="flex rounded-lg w-full h-[48px]">
          <input
            type="text"
            readOnly
            value={
              copied ? "Copied!" : truncateMiddle(referralLink || "", 25, 3)
            }
            className="w-full px-2 py-3 font-semibold text-[13px] bg-[#111315] rounded-s-xl outline-none border border-[#78C2EF]/[.29] border-e-0"
          />
          <button
            onClick={copyToClipboard}
            type="button"
            className="rounded-e-xl bg-[#272B30] border border-[#78C2EF]/[.29] border-s-0 w-[48px] flex items-center justify-center"
          >
            <img src="/images/dashboard/copy.svg" alt="copy" />
          </button>
        </div>

        {/* buttons */}
        <div className="flex flex-row max-sm:flex-col font-outfit font-semibold text-[16px] gap-2">
          <button
            onClick={() => setShowQRcode(true)}
            className="border border-[#78C2EF] text-[#78C2EF] rounded-xl flex items-center justify-center w-full md:w-[350px] h-[46px] gap-2"
          >
            Show QR code
            <img src="/images/dashboard/qrcode.svg" alt="qrcode" />
          </button>
          <button
            onClick={goToReferralPage}
            className="bg-white text-black rounded-xl flex items-center justify-center w-full md:w-[350px] h-[46px] gap-2"
          >
            View Referral Program
            <img src="/images/dashboard/handMoney.svg" alt="hand money" />
          </button>
        </div>
      </div>

      {/* QR code modal */}
      <AnimatePresence>
        {showQRcode && (
          <motion.div
            className="w-full min-h-[100vh] flex items-center p-6 justify-center fixed top-0 left-0 backdrop-blur-md z-50"
            key="mydov"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
          >
            <div className="w-full md:w-[448px] sm:w-[335px] px-6 py-8 bg-[#23262F] rounded-2xl">
              <div className="w-full flex justify-between items-center">
                <p className="font-bold text-[18px] sm:text-[20px]">
                  Scan QR code
                </p>
                <span
                  onClick={() => setShowQRcode(false)}
                  className="cursor-pointer"
                >
                  <img src="/images/dashboard/close.svg" alt="close" />
                </span>
              </div>

              <div className="flex justify-center mt-5">
                <QRCode
                  size={276}
                  style={{ width: "276px" }}
                  value={referralLink}
                  fgColor="white"
                  bgColor="transparent"
                  viewBox={`0 0 256 256`}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ReferralLink;
