import { motion } from "motion/react";
import { useConnection } from "../../context/connected_context";
import { useCallback, useEffect, useState } from "react";
import { RankClass } from "../../config/data";
import { LinearProgress } from "@mui/material";

interface Props {
  setRankModal: (value: boolean) => void;
}

const RankModal = ({ setRankModal }: Props) => {
  const { user, setUser } = useConnection();

  return (
    <motion.div
      className="w-full min-h-[100vh] flex items-center p-6 justify-center fixed top-0 left-0 backdrop-blur-md z-50"
      key="rank_modal"
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 20, opacity: 0 }}
    >
      <div className="w-full sm:w-[524px] sm:px-6 sm:py-8 p-4 bg-[#23262F] rounded-2xl mb-4">
        <div className="w-full flex justify-between items-center">
          <p className="font-bold text-[18px] sm:text-[22px]">Rank System</p>
          <span onClick={() => setRankModal(false)} className="cursor-pointer">
            <img src="/images/dashboard/close.svg" alt="close" />
          </span>
        </div>

        {/* current investment */}
        <div className="flex p-4 justify-between border border-[#353945] bg-[#141517] rounded-xl mt-3">
          <div className="w-full flex flex-col gap-3">
            <p className="text-[16px] font-medium">Your Current Investment</p>
            <div className="flex justify-between items-center">
              <p className="text-[28px] font-semibold">
                ${(user.investment)?.toLocaleString()}
              </p>
              <p className="font-bold text-white text-[13px] py-2 px-3 bg-[#232734] rounded-lg">
                Current Rank:{" "}
                <span className={`font-medium text-${user.rank}`}>{user.rank || "No Rank"}</span>
              </p>
            </div>
          </div>
        </div>

        {/* rank */}
        <div className="flex flex-col gap-[9px] mt-5 max-h-[50vh] overflow-y-scroll pr-1">
          {Object.keys(RankClass).map((key) => {
            const item = RankClass[key];
            const isRank = user.rank == key;
            const rankBg = `bg-${key}`;
            const borderBg = `border-${key}`;
            return (
              <div
                className={`flex flex-col border rounded-xl p-4 ${
                  isRank
                    ? `${rankBg} ${borderBg}`
                    : "bg-[#1B1E25] border-[#1B1E25]"
                }`}
              >
                <div className="flex justify-between items-center">
                  <div className="flex gap-2 items-center">
                    <img
                      src={`/images/ranks/${key.toLowerCase()}${
                        isRank ? "" : "-white"
                      }.svg`}
                      alt="silver-white"
                      className="w-[25px]"
                    />
                    <p className={`font-medium text-[16px] ${isRank ? "text-white" : `text-${key}`}`}>
                      {key}
                    </p>
                  </div>
                  <div className={`flex items-center ${isRank ? `badge-${key}` : "bg-[#232734]"} rounded-md px-[10px] py-2 gap-[5px]`}>
                    <p className={`text-[12px] font-bold text-${key}`}>
                      ${item.amount.toLocaleString()}+
                    </p>
                    <p className="text-[11px] font-medium">Investment</p>
                  </div>
                </div>
                {/* show when not reach to rank */}
                <div
                  className={`flex flex-col gap-2 mt-3 ${
                    user.investment >= item.amount ? "hidden" : ""
                  }`}
                >
                  <div className="flex justify-between text-[15px]">
                    <p>Progress</p>
                    <p>
                      {Math.floor((user.investment * 100) / item.amount || 0)}%
                    </p>
                  </div>
                  <LinearProgress
                    variant="determinate"
                    value={(user.investment * 100) / item.amount}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};

export default RankModal;
