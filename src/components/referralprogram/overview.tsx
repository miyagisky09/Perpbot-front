import { IoArrowUp } from "react-icons/io5";
import { useConnection } from "../../context/connected_context";

const ReferralOverview = () => {
  const { user } = useConnection();

  return (
    <div className="w-full bg-[#18191D] rounded-xl p-[12px] max-sm:px-2 grid md:grid-cols-3 grid-cols-1 md:divide-x max-md:divide-y divide-[#272B30] mt-6 max-sm:mt-5">
      {/* Team members */}
      <div className="flex justify-between md:gap-6 gap:none  pt-4 pl-2 pr-4 pb-2">
        <div className="flex sm:flex-row flex-col gap-4 items-start p-3">
          <img
            src="/images/referral/member.svg"
            alt="member"
            className="w-[40px]"
          />
          <div className="flex flex-col gap-2">
            <div className="flex gap-1 items-center">
              <p className="md:text-[20px] text-[15px] text-[#6F767E] font-semibold leading-none">
                Team Members
              </p>
              <img src="/images/info.svg" alt="info" className="w-[16px]" />
            </div>
            <p className="md:text-[40px] text-[25px] font-semibold">{user.teamMembers}</p>
          </div>
        </div>
        <div className="bg-[#272B30] flex justify-center gap-1 items-center text-[#83BF6E] font-bold rounded-lg w-[63px] h-[24px]">
          <IoArrowUp size={16} />
          <p className="text-[12px]">37.8%</p>
        </div>
      </div>

      {/* team investment */}
      <div className="flex justify-between gap-6 pt-4 pl-2 pr-4 pb-2">
        <div className="flex sm:flex-row flex-col gap-4 items-start p-3">
          <img
            src="/images/referral/investment.svg"
            alt="member"
            className="w-[40px]"
          />
          <div className="flex flex-col gap-2">
            <div className="flex gap-1 items-center">
              <p className="md:text-[20px] text-[15px] text-[#6F767E] font-semibold leading-none">
                Team Investment
              </p>
              <img src="/images/info.svg" alt="info" className="w-[16px]" />
            </div>
            <p className="md:text-[40px] text-[25px] font-semibold">${user.teamInvestment}</p>
          </div>
        </div>
        <div className="bg-[#272B30] flex justify-center gap-1 items-center text-[#83BF6E] font-bold rounded-lg w-[63px] h-[24px]">
          <IoArrowUp size={16} />
          <p className="text-[12px]">37.8%</p>
        </div>
      </div>

      {/* Total Earned */}
      <div className="flex justify-between gap-6 pt-4 pl-2 pr-4 pb-2">
        <div className="flex sm:flex-row flex-col gap-4 items-start p-3">
          <img
            src="/images/referral/earned.svg"
            alt="member"
            className="w-[40px]"
          />
          <div className="flex flex-col gap-2">
            <div className="flex gap-1 items-center">
              <p className="md:text-[20px] text-[15px] text-[#6F767E] font-semibold leading-none">
                Total Earned
              </p>
              <img src="/images/info.svg" alt="info" className="w-[16px]" />
            </div>
            <p className="md:text-[40px] text-[25px] font-semibold">${user.teamEarned}</p>
          </div>
        </div>

        <div className="bg-[#272B30] flex justify-center gap-1 items-center text-[#83BF6E] font-bold rounded-lg w-[63px] h-[24px]">
          <IoArrowUp size={16} />
          <p className="text-[12px]">37.8%</p>
        </div>
      </div>
    </div>
  );
};

export default ReferralOverview;
