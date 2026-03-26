import { motion, AnimatePresence } from "motion/react";
import PageBackground from "../components/shared/page_background";
import ReferralOverview from "../components/referralprogram/overview";
import { useNavigate } from "react-router-dom";
import ReferralEarning from "../components/referralprogram/referralEarning";
import TransactionHistory from "../components/referralprogram/transactoinHistory";
import TeamStructure from "../components/referralprogram/teamStructure";
import { useCallback, useEffect, useState } from "react";
import { useConnection } from "../context/connected_context";
import { getReferralData } from "../apis/backendAPI";
import { useLoadingContext } from "../context/LoadingContext";

const ReferralProgram = () => {
  const navigate = useNavigate();
  const { user } = useConnection();

  const { setLoading } = useLoadingContext();

  const [transactions, setTransactions] = useState<any[]>([]);
  const [teamStructure, setTeamStructure] = useState<any>({});

  const goToDashboard = () => {
    navigate("/dashboard");
  };

  const init = useCallback(async () => {
    setLoading(true);
    const data = await getReferralData(user.id);
    if (data?.transactions) {
      setTransactions(data.transactions);
    }
    if (data?.teamStructure) {
      setTeamStructure(data.teamStructure);
    }

    setLoading(false);
  }, []);
  useEffect(() => {
    window.scrollTo(0, 0);
    init();
  }, []);

  return (
    <PageBackground className="p-6 !justify-start text-[#FCFCFC]">
      <AnimatePresence>
        <motion.div
          className="w-full h-full"
          key="referral-program"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 30, opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="w-full flex justify-between items-center">
            <div className="flex gap-2 sm:gap-4 items-center">
              <button onClick={goToDashboard}>
                <img src="/images/back.svg" alt="back" />
              </button>
              <span className="w-[16px] h-[32px] bg-[#B1E5FC] rounded-md"></span>
              <p className="text-[16px] md:text-[35px] sm:text-[25px] font-semibold">
                Your Referral Rank
              </p>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 border border-[#FAFAFA] rounded-full">
              <p className="text-[#74A1E2] sm:text-[20px] text-[14px] font-semibold">
                LV: <span className="text-white">{user?.level}</span>
              </p>
              <img
                src={`/images/levels/level_${user?.level}.svg`}
                alt="level3"
                className={`w-[24px] ${user?.level == 0 ? "hidden" : ""}`}
              />
            </div>
          </div>

          <div className="w-full flex flex-col gap-[25px]">
            <ReferralOverview />
            <div className="flex flex-col md:flex-row gap-[23px]">
              <ReferralEarning setTransactions={setTransactions} />
              <TransactionHistory transactions={transactions} />
            </div>
            <TeamStructure teamData={teamStructure} />
          </div>
        </motion.div>
      </AnimatePresence>
    </PageBackground>
  );
};

export default ReferralProgram;
