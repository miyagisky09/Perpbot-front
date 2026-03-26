import { useEffect, useState } from "react";
import { useConnection } from "../context/connected_context";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useLoadingContext } from "../context/LoadingContext";
import { checkParent_api, createUser } from "../apis/backendAPI";
import PageBackground from "../components/shared/page_background";
import truncateMiddle from "../utils/truncate_text";
import { useAccount } from "wagmi";
import { getBalance } from "../utils";

const CreateWallet = ({}: {}) => {
  const { referralCode, setUser, user, setReferralCode } = useConnection();
  const { isConnected, address } = useAccount();

  const { setLoading } = useLoadingContext();
  const navigate = useNavigate();

  const [perpId, setPerpId] = useState<string>("");

  const onChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { value, name } = event.target;

    if (name == "perpId") {
      if (value.length > 12) {
        return;
      }
      if (/[A-Za-z0-9_-]+$/.test(value) || !value) {
        setPerpId(value);
        return;
      }
    } else {
      if (value.length > 6) {
        return;
      }
      if (/[A-Z0-9]+$/.test(value) || !value) {
        setReferralCode(value);
        return;
      }
    }
  };

  const handleSubmit = async () => {
    if (perpId.length < 3 || perpId.length > 12) {
      toast.info("User ID length should be between 3 and 12");
      return;
    }

    if (referralCode.length != 6) {
      toast.info("Enter Referral Code correctly!");
      return;
    }
    try {
      setLoading(true);
      // check referral code is correct
      const checkData = await checkParent_api(referralCode);
      if (!checkData?.flag) {
        toast.info("Referral Code is not correct");
        setLoading(false);
        return;
      }

      const walletAddress = address || "";
      if (walletAddress) {
        const balance = await getBalance(walletAddress);
        // create mk wallet in db
        const rdata: any = await createUser(
          walletAddress,
          referralCode,
          perpId,
          balance
        );
        if (rdata?.user) {
          setUser(rdata.user);
          navigate("/dashboard");
        } else {
          setUser(null);
          toast.info(rdata.message);
        }
        setLoading(false);
      } else {
        console.log("error");
      }
    } catch (error) {
      console.log("Error connecting wallet:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (user && isConnected) {
      navigate("/deposit-withdraw");
    }
  }, []);

  return (
    <PageBackground className="text-white">
      <div className="flex flex-col gap-[6px] justify-center items-center font-btn ">
        <div className="w-[48px] mb-[14px]">
          <img src="/images/logo.png" alt="logo" />
        </div>
        <h1 className="font-semibold text-[25px] md:text-[30px] lg:text-[35px]">
          Create Account
        </h1>
        <p className="text-[14px] font-normal text-center">
          Set up your PerpBot account
        </p>
      </div>

      <div className="w-full md:w-[456px] flex flex-col gap-[12px] items-start w-full font-btn mt-[30px]">
        <div className="w-full flex flex-col gap-[9px]">
          <p className="font-semibold text-[16px] max-md:text-[16px] font-btn">
            Connected Wallet
          </p>
          <div className="relative text-[#6F767E]">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <img src="/images/wallet-left.svg" alt="referral left" />
            </div>
            <input
              disabled
              type="text"
              name="walletAddress"
              value={truncateMiddle(address || "", 19, 8)}
              className="w-full pl-9 p-4 bg-black font-semibold text-[15px] placeholder:text-[#6F767EC2] text-[#6F767E] rounded-xl outline-none"
            />
          </div>
        </div>

        <div className="w-full flex flex-col gap-[9px]">
          <div className="flex gap-2">
            <p className="font-semibold text-[16px] max-md:text-[16px] required">
              User ID
            </p>
            <span className="text-red-500">*</span>
          </div>
          <div className="relative text-[#6F767E]">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <img src="/images/userid-left.svg" alt="referral left" />
            </div>
            <input
              type="text"
              name="perpId"
              value={perpId}
              onChange={onChange}
              pattern="[a-zA-Z0-9]*"
              placeholder="Enter your user ID"
              className="w-full pl-9 p-4 bg-black font-semibold text-[15px] placeholder:text-[#6F767EC2] text-[#CCC] rounded-xl outline-none"
            />
          </div>
        </div>

        <div className="w-full flex flex-col gap-[9px]">
          <div className="flex gap-2">
            <p className="font-semibold text-[16px] max-md:text-[16px] font-btn">
              Referral Code
            </p>
            <span className="text-red-500">*</span>
          </div>

          <div className="relative text-[#CCC]">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <img src="/images/referral-left.svg" alt="referral left" />
            </div>
            <input
              type="text"
              name="referralCode"
              value={referralCode}
              onChange={onChange}
              placeholder="Your Referral Code"
              className="w-full pl-9 p-4 bg-black font-semibold placeholder:text-[#6F767EC2] text-[15px] rounded-xl outline-none"
            />
          </div>
        </div>

        <div
          className="bg-gradient-to-t from-[#F5F5F7] to-[#AAAAAA] text-black flex gap-[12px] items-center justify-center rounded-xl w-full h-[48px] z-10 my-[30px]"
          onClick={handleSubmit}
        >
          <button className="flex items-center justify-center text-[16px] font-bold">
            Create Account
          </button>
          <div className="w-[23px]">
            <img src="/images/wallet.svg" alt="wallet" />
          </div>
        </div>
      </div>
    </PageBackground>
  );
};

export default CreateWallet;
