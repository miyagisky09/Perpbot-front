import { Slider } from "@mui/material";
import { useState } from "react";
import { useConnection } from "../../context/connected_context";
import { toast } from "react-toastify";
import { AnimatePresence } from "motion/react";
import WithdrawModal from "./withdraw_modal";

interface Props {
  setTransactions: (value: any[]) => void;
}
const ReferralEarning = ({ setTransactions }: Props) => {
  const { user } = useConnection();
  const maxAmount = user?.earning;

  const [amount, setAmount] = useState<any>("");
  const [withdrawModal, setWithdrawModal] = useState<boolean>(false);

  const handleSliderChange = (e: any) => {
    const { name, value } = e.target;

    console.log(name, value);
    setAmount(value);
  };

  return (
    <>
      <div className="w-full bg-[#18191D] rounded-xl p-[22px]">
        <div className="flex gap-2 sm:gap-4 items-center">
          <span className="w-[16px] h-[32px] bg-[#B1E5FC] rounded-md"></span>
          <p className="text-[18px] sm:text-[20px] font-semibold">
            Referral Earning
          </p>
        </div>

        <div className="flex flex-col gap-[15px]">
          <div className="flex justify-between mt-4 font-poppins">
            <p className="text-[14px] sm:text-[16px] font-medium text-[#B1B5C3]">
              Available Balance
            </p>
            <div className="flex gap-[10px]">
              <img src="/images/referral/wallet-white.svg" alt="wallet white" />
              <p className="text-[14px] sm:text-[18px] font-semibold text-[#E6E8EC] tracking-wide">
                ${maxAmount.toLocaleString()}
              </p>
            </div>
          </div>
          <div className="w-full h-[1px] bg-[#272B30]" />

          <div className="flex flex-col gap-[13px] font-poppins">
            <p className="text-[#E6E8EC] text-[14px] font-semibold tracking-wider">
              Withdrawal Amount (USDT)
            </p>
            <div className="relative text-[14px] sm:text-[16px] font-medium">
              <input
                value={amount}
                type="number"
                name="amount"
                placeholder="Amount"
                onChange={(e: any) => setAmount(e.target.value)}
                className="w-full pr-9 p-4 bg-[#111315] border-2 border-[#23262F] text-[#ccc] placeholder:text-[#777E90] rounded-xl outline-none"
              />
              <div
                className="absolute inset-y-0 right-[6px] flex items-center pr-3"
                onClick={() => setAmount(maxAmount)}
              >
                <p className="text-[#777E90] flex items-center pl-[10px] border-l border-[#2E323D]">
                  Max
                </p>
              </div>
            </div>
          </div>

          <Slider
            aria-label="Custom marks"
            defaultValue={1}
            value={Number(amount)}
            step={Math.floor(maxAmount / 4) + 1}
            valueLabelDisplay="auto"
            onChange={handleSliderChange}
            name="cycle"
            marks
            max={maxAmount}
            sx={{
              color: "#353945",
              "& .MuiSlider-thumb": {
                bgcolor: "#F4F5F6!important",
                border: "4px solid #777E90",
              },
              "& .MuiSlider-mark": {
                height: "6px",
                width: "2px",
                background: "#777E90",
              },
            }}
          />

          <button
            className="w-full sm:w-[180px] h-[40px] rounded-lg text-black text-[14px] font-bold bg-[#FCFCFC] font-sans"
            onClick={() => setWithdrawModal(true)}
          >
            Request Withdrawal
          </button>
        </div>
      </div>

      {/* withdraw modal popup */}
      <AnimatePresence>
        {withdrawModal && (
          <WithdrawModal
            setWithdrawModal={setWithdrawModal}
            initialAmount={amount}
            setTransactions={setTransactions}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default ReferralEarning;
