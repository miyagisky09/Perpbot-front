import { motion } from "motion/react";
import { useConnection } from "../../context/connected_context";
import { useCallback, useEffect, useState } from "react";
import { getBalance } from "../../utils";
import { toast } from "react-toastify";
import { useLoadingContext } from "../../context/LoadingContext";
import { deposit, withdraw } from "../../apis/backendAPI";
import truncateMiddle from "../../utils/truncate_text";

interface Props {
  setWithdrawModal: (value: boolean) => void;
  setTransactions: (value: any[]) => void;
  initialAmount: any;
}

const WithdrawModal = ({
  setWithdrawModal,
  setTransactions,
  initialAmount,
}: Props) => {
  const { user, setUser } = useConnection();
  const [balance, setBalance] = useState<number>(0);
  const { setLoading } = useLoadingContext();
  const max: any = user.earning;

  const [data, setData] = useState({
    amount: initialAmount,
    fee: "",
    receiveAmount: 0,
  });

  useEffect(() => {
    if (initialAmount > 0) {
      const feeData = Number(initialAmount) * 0.05 + 20;
      const receiveData_number = Number(initialAmount) - feeData;
      setData({
        ...data,
        amount: initialAmount,
        fee: feeData.toFixed(2),
        receiveAmount: Number(receiveData_number.toFixed(2)),
      });
    }
  }, []);

  const changeAmount = (value: string) => {
    let amount = value;
    // Allow empty input
    if (Number(value) === 0) {
      setData({ ...data, amount: "", fee: "", receiveAmount: 0 });
      return;
    }
    if (Number(value) > max) {
      amount = max;
    }

    const feeData = Number(amount) * 0.05 + 20;
    const receiveData_number = Number(amount) - feeData;
    setData({
      ...data,
      amount,
      fee: feeData.toFixed(2),
      receiveAmount: Number(receiveData_number.toFixed(2)),
    });
  };

  const handleSubmit = async () => {
    if (Number(data.amount) < 50) {
      toast.info("Withdrawal amount should be more than 50");
      return;
    }
    if (Number(data.amount) > max) {
      toast.info("Withdrawal amount should be less than Max balance");
      return;
    }

    setLoading(true);
    const response = await withdraw(
      user.id,
      data.amount,
      data.receiveAmount,
      parseFloat(data.fee)
    );
    if (response.user) {
      console.log(response.user);
      setUser(response.user);
      setTransactions(response.user.transactions);
      setBalance(response.user.usdtBalance.toFixed(3));
    }

    toast.success("Request Sent Successfully!");

    setLoading(false);
  };

  return (
    <motion.div
      className="w-full min-h-[100vh] flex items-center p-6 justify-center fixed top-0 left-0 backdrop-blur-md z-50"
      key="withdraw_modal"
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 20, opacity: 0 }}
    >
      <div className="w-full sm:w-[426px] sm:px-6 px-5 py-8 bg-[#23262F] rounded-2xl mb-4">
        <div className="w-full flex justify-between items-center">
          <p className="font-bold text-[18px] sm:text-[22px]">
            Withdraw Balance
          </p>
          <span
            onClick={() => setWithdrawModal(false)}
            className="cursor-pointer"
          >
            <img src="/images/dashboard/close.svg" alt="close" />
          </span>
        </div>

        <div className="flex flex-col justify-center mt-5 gap-5">
          <div className="w-full flex gap-[6px] p-[9px] bg-[#E2E2E2]/[.1] rounded-xl items-center">
            <img src="/images/dashboard/deposit-info.svg" alt="info" />
            <p className="text-[12px]">Network: Ethereum (ERC20)</p>
          </div>

          {/* coin part */}
          <div className="flex flex-col gap-2">
            <p className="text-[13px] font-semibold text-[#B1B5C3]">ADDRESS</p>
            <div className="flex items-center gap-3 border-2 border-[#353945] bg-[#23262F] rounded-xl px-3 py-2">
              <img
                src="/images/dashboard/usdt.svg"
                alt="usdt"
                className="w-[25px]"
              />
              <p className="font-medium text-[14px] text-[#B1B5C3]">
                {truncateMiddle(user.walletAddress, 25, 8)}
              </p>
            </div>
          </div>

          {/* main part */}
          <div className="flex flex-col gap-4">
            {/* amount part */}
            <div className="flex flex-col gap-2">
              <p className="text-[13px] font-semibold text-[#B1B5C3]">AMOUNT</p>
              <div className="relative">
                <input
                  type="number"
                  name="amount"
                  value={data.amount}
                  onChange={(e: any) => changeAmount(e.target.value)}
                  placeholder="0.00"
                  className="w-full pr-9 p-4 bg-[#1C1E26] border-2 border-[#353945] font-semibold text-[#ccc] placeholder:text-[#777E90] text-[15px] rounded-xl outline-none"
                />
                <div
                  className="absolute inset-y-0 right-0 flex items-center pr-3 cursor-pointer"
                  onClick={() => {
                    changeAmount(max);
                  }}
                >
                  <p className="font-medium text-[14px] text-white flex items-center">
                    MAX
                  </p>
                </div>
              </div>
              <p className="text-[11px] text-[#777E90]">
                Perpbot Balance: ${max.toLocaleString()} USDT
              </p>
            </div>

            {/* fee part */}
            <div className="flex flex-col gap-4 bg-[#1C1E26] p-4 text-[15px] font-medium text-[#E6E8EC] rounded-xl">
              <div className="flex justify-between items-center">
                <p className="text-[13px]">Amount to Withdraw:</p>
                <p className="text-[#FCFCFD]">
                  ${data.amount.toLocaleString()}
                </p>
              </div>
              <div className="flex justify-between items-center">
                <p className="text-[13px]">Withdrawal Fee: </p>
                <p className="text-[#FCFCFD]">${data.fee}</p>
              </div>
              <div className="w-full h-[2px] bg-[#272B30]" />
              <div className="flex justify-between items-center">
                <p className="text-[13px]">You'll get: </p>
                <p className="text-[#95DF7B]">
                  ${Number(data.receiveAmount).toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          {/* button part */}
          <button
            className="flex gap-2 w-full items-center justify-center h-[48px] bg-white rounded-xl"
            onClick={handleSubmit}
          >
            <p className="text-black font-bold text-[15px]">Confirm Request</p>
            <img src="/images/wallet.svg" alt="wallet" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default WithdrawModal;
