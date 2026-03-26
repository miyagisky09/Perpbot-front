import { motion } from "motion/react";
import { useConnection } from "../../context/connected_context";
import { useCallback, useEffect, useState } from "react";
import { getBalance } from "../../utils";
import { erc20Abi, parseUnits } from "viem";
import { useWaitForTransactionReceipt, useWriteContract } from "wagmi";
import { USDT_contract } from "../../config";
import { toast } from "react-toastify";
import { useLoadingContext } from "../../context/LoadingContext";
import { deposit } from "../../apis/backendAPI";

interface Props {
  setDepositModal: (value: boolean) => void;
}

const DepositModal = ({ setDepositModal }: Props) => {
  const { user, setUser } = useConnection();
  const [amount, setAmount] = useState<string>("");
  const [balance, setBalance] = useState<number>(0);

  const { data: hash, isPending, writeContractAsync } = useWriteContract();
  const { isLoading: isConfirming, isSuccess: isConfirmed } =
    useWaitForTransactionReceipt({ hash });

  const { setLoading } = useLoadingContext();

  const changeAmount = (value: any) => {
    if (value === "") {
      setAmount("");
      return;
    }
    setAmount(value);
  };

  const initCallBack = useCallback(async () => {
    const balance = await getBalance(user.walletAddress);
    setBalance(balance);
  }, []);

  useEffect(() => {
    initCallBack();
  }, [initCallBack]);

  const handleSubmit = async () => {
    if (!amount) {
      return;
    }

    setLoading(true);
    // const toAddress = "0xadf";
    // const to = toAddress as `0x${string}`;
    // const amountInUnits = parseUnits(amount, 6);

    // await writeContractAsync({
    //   address: USDT_contract,
    //   abi: erc20Abi,
    //   functionName: "transfer",
    //   args: [to, amountInUnits],
    // });

    // console.log("Tx hash:", hash);

    if (isConfirmed) {
      // save transaction in database also
    }
    const usdtBalance = await getBalance(user.walletAddress);
    const response = await deposit(user.id, parseFloat(amount), usdtBalance);
    if (response.user) {
      console.log(response.user);
      setUser(response.user);
      setBalance(response.user.usdtBalance.toFixed(3));
    }

    toast.success("Successfully Deposited!");

    setLoading(false);
  };
  return (
    <motion.div
      className="w-full min-h-[100vh] flex items-center p-6 justify-center fixed top-0 left-0 backdrop-blur-md z-50"
      key="deposit_modal"
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 20, opacity: 0 }}
    >
      <div className="w-full sm:w-[426px] sm:px-6 px-5 py-8 bg-[#23262F] rounded-2xl mb-4">
        <div className="w-full flex justify-between items-center">
          <p className="font-bold text-[18px] sm:text-[22px]">Deposit USDT</p>
          <span
            onClick={() => setDepositModal(false)}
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
          <div className="flex flex-col gap-3">
            <p className="text-[14px] font-bold text-[#B1B5C3]">COIN</p>
            <div className="flex items-center gap-3 border-2 border-[#353945] bg-[#23262F] rounded-xl px-3 py-2">
              <img
                src="/images/dashboard/usdt.svg"
                alt="usdt"
                className="w-[25px]"
              />
              <p className="font-medium">
                USDT <span className="text-[#777E90]">Ethereum</span>
              </p>
            </div>
          </div>

          {/* main part */}
          <div className="flex flex-col gap-4">
            {/* amount part */}
            <div className="flex flex-col gap-3">
              <p className="text-[14px] font-bold text-[#B1B5C3]">AMOUNT</p>
              <div className="relative">
                <input
                  type="number"
                  name="amount"
                  value={amount}
                  onChange={(e: any) => changeAmount(e.target.value)}
                  placeholder="0.00"
                  className="w-full pr-9 p-4 bg-[#1C1E26] border-2 border-[#353945] font-semibold text-[#ccc] placeholder:text-[#777E90] text-[15px] rounded-xl outline-none"
                />
                <div
                  className="absolute inset-y-0 right-0 flex items-center pr-3"
                  onClick={() => {
                    changeAmount(balance);
                  }}
                >
                  <p className="font-medium text-[14px] text-white flex items-center">
                    MAX
                  </p>
                </div>
              </div>
              <p className="text-[11px] text-[#777E90]">
                Balance: ${balance.toLocaleString()} USDT
              </p>
            </div>

            {/* recommend amount */}
            <div className="grid grid-cols-4 gap-2 text-[14px] font-bold text-[#FCFCFD]">
              <button
                className="flex items-center justify-center rounded-xl border-2 border-[#353945] h-[40px] transition ease-in-out hover:bg-[#353945]"
                onClick={() => changeAmount(1000)}
              >
                $1.0k
              </button>
              <button
                className="flex items-center justify-center rounded-xl border-2 border-[#353945] h-[40px] transition ease-in-out hover:bg-[#353945]"
                onClick={() => changeAmount(2500)}
              >
                $2.5k
              </button>
              <button
                className="flex items-center justify-center rounded-xl border-2 border-[#353945] h-[40px] transition ease-in-out hover:bg-[#353945]"
                onClick={() => changeAmount(5000)}
              >
                $5.0k
              </button>
              <button
                className="flex items-center justify-center rounded-xl border-2 border-[#353945] h-[40px] transition ease-in-out hover:bg-[#353945]"
                onClick={() => changeAmount(10000)}
              >
                $10.0k
              </button>
            </div>

            {/* fee part */}
            <div className="flex flex-col gap-4 bg-[#1C1E26] p-4 text-[16px] font-medium text-[#E6E8EC] rounded-xl">
              <div className="flex justify-between items-center">
                <p className="text-[14px]">Deposit Fee:</p>
                <p className="text-[#95DF7B]">$0.00</p>
              </div>
              <div className="w-full h-[2px] bg-[#272B30]" />
              <div className="flex justify-between items-center">
                <p className="text-[14px]">Network Fee (GAS): </p>
                <p className="text-[#FCFCFD]">0.00001 ETH</p>
              </div>
              <div className="flex justify-between items-center">
                <p className="text-[14px]">You'll deposit: </p>
                <p className="text-[#FCFCFD]">
                  ${Number(amount).toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          {/* button part */}
          <button
            className="flex gap-2 w-full items-center justify-center h-[48px] bg-white rounded-xl"
            onClick={handleSubmit}
          >
            <p className="text-black font-bold text-[15px]">Confirm Deposit</p>
            <img src="/images/wallet.svg" alt="wallet" />
          </button>

          <div className="text-[13px] text-center">
            Transaction will be confirmed on the blockchain
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default DepositModal;
