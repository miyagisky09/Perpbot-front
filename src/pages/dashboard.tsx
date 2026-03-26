import TotalInvestment from "../components/dashboard/investment";
import ProjectPoints from "../components/dashboard/points";
import ReferralLink from "../components/dashboard/referralLink";
import PageBackground from "../components/shared/page_background";
import { AnimatePresence, motion } from "motion/react";

const Dashboard = () => {
  return (
    <PageBackground className="p-6 !justify-start text-[#FCFCFD]">
      <AnimatePresence>
        <motion.div
          className="w-full h-full"
          key="referral-program"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 30, opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="w-full flex flex-col gap-5">
            <TotalInvestment />
            <ProjectPoints />
            <ReferralLink />
          </div>
        </motion.div>
      </AnimatePresence>
    </PageBackground>
  );
};

export default Dashboard;
