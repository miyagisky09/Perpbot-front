import { useState } from "react";
import DepositModal from "./deposit_modal";
import { useConnection } from "../../context/connected_context";
import { AnimatePresence } from "motion/react";
import RankModal from "./rank_modal";

const TotalInvestment = () => {
  const { user } = useConnection();
  const [depositModal, setDepositModal] = useState<boolean>(false);
  const [rankModal, setRankModal] = useState<boolean>(false);
  return (
    <>
      <div className="w-full flex flex-col gap-[15px] bg-[#18191D] p-6 rounded-md">
        {/* total investment */}
        <div className="flex justify-between">
          <div className="flex gap-4 items-start sm:items-center">
            <span className="w-[16px] h-[32px] bg-[#B1E5FC] rounded-md"></span>
            <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
              <p className="text-[16px] sm:text-[20px] font-medium">
                Total Investment:{" "}
              </p>
              <p className="text-[25px] sm:text-[30px] font-semibold">
                ${user.investment.toLocaleString()}
              </p>
            </div>
          </div>

          <div
            className={`flex items-center justify-center gap-[7px] px-2 h-[41px] sm:h-[46px] cursor-pointer rounded-xl border ${
              user.rank ? `bg-${user.rank} border-${user.rank}` : "bg-[#272B30] border-[#1B1E25]"
            }`}
            onClick={() => setRankModal(true)}
          >
            <p className="text-[16px] sm:text-[18px] font-semibold">
              {user?.rank ? user.rank : "No Rank"}
            </p>
            <img
              src={`/images/ranks/${user.rank.toLowerCase()}.svg`}
              alt="Gold"
              className={`w-[20px] sm:w-[22px] ${user.rank ? "" : "hidden"}`}
            />
          </div>
        </div>

        {/* detailed amount */}
        <div className="w-full flex flex-col sm:flex-row gap-4">
          {/* Consumed Fee */}
          <div className="w-full flex flex-col gap-3 bg-[#111315] rounded-xl text-white sm:p-6 p-4 pb-2">
            <div className="flex gap-3 items-center">
              <img
                src="/images/dashboard/fee.svg"
                alt="comsumed_fee"
                className="w-[36px]"
              />
              <p>Consumed Fees</p>
            </div>
            <p className="text-[27px] sm:text-[36px] font-medium tracking-wide">
              ${user.consummedFee.toLocaleString()}
            </p>
          </div>

          {/* Remaining Amount */}
          <div className="w-full flex flex-col gap-3 bg-[#111315] rounded-xl text-white sm:p-6 p-4 pb-2">
            <div className="flex gap-3 items-center">
              <img
                src="/images/dashboard/remaining.svg"
                alt="remaining"
                className="w-[36px]"
              />
              <p>Remaining</p>
            </div>
            <p className="text-[27px] sm:text-[36px] font-medium tracking-wide">
              ${(user.investment - user.consummedFee).toLocaleString()}
            </p>
          </div>
        </div>
        {/* deposit button */}
        <button
          onClick={() => setDepositModal(true)}
          className="w-full sm:w-[176px] flex gap-2 items-center justify-center py-3 bg-white text-black shadow-inner rounded-lg "
        >
          <p className="font-bold">Deposit Funds</p>
          <img src="/images/wallet.svg" alt="wallet" />
        </button>
      </div>

      {/* Deposit modal */}
      <AnimatePresence>
        {depositModal && <DepositModal setDepositModal={setDepositModal} />}
      </AnimatePresence>

      {/* Rank modal */}
      <AnimatePresence>
        {rankModal && <RankModal setRankModal={setRankModal} />}
      </AnimatePresence>
    </>
  );
};

export default TotalInvestment;
