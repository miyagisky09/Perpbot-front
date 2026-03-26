import { useNavigate, useSearchParams } from "react-router-dom";
import PageBackground from "../components/shared/page_background";
import { useCallback, useEffect } from "react";
import { checkParent_api, findUser } from "../apis/backendAPI";
import { useConnection } from "../context/connected_context";
import { useAccount, useConnect } from "wagmi";
import { getBalance } from "../utils";
import { useLoadingContext } from "../context/LoadingContext";

const Home = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { setUser, setReferralCode } = useConnection();

  const { setLoading } = useLoadingContext();

  const { connectors, connectAsync } = useConnect();
  const { isConnected, address } = useAccount();

  const init = useCallback(async () => {
    const refparams = searchParams.get("ref") || "";
    if (refparams != "") {
      setReferralCode(refparams);
    }
  }, []);

  useEffect(() => {
    init();
  }, [init]);

  const connectWallet = async () => {
    try {
      // Connect to the selected wallet connector
      let connectedAddress: any;
      if (isConnected) {
        connectedAddress = address || "";
      } else {
        const connectRes = await connectAsync({
          connector: connectors[0],
        });
        connectedAddress = connectRes.accounts[0];
      }

      setLoading(true);
      const balance = await getBalance(connectedAddress);
      const userData: any = await findUser(connectedAddress, balance);

      if (userData?.user) {
        setUser(userData.user);
        navigate("/dashboard");
        setLoading(false);
        return;
      } else {
        setUser(null);
        navigate("/create_wallet");
        setLoading(false);
        return;
      }
    } catch (error) {
      console.error("Error connecting wallet:", error);
      setLoading(false);
    }
  };

  return (
    <PageBackground className="justify-center gap-1">
      <div className="flex flex-col items-center gap-[14px]">
        <div className="log w-[48px]">
          <img src="/images/logo.png" alt="logo" className="w-full" />
        </div>
        <p className="font-main text-[#FFFFFF] text-[35px] font-semibold z-10 ">
          PerpBot
        </p>
        <p className="font-main text-[#FFFFFF] text-[14px] font-medium z-10 ">
          Automated Perpetual Trading Platform
        </p>
      </div>

      <div
        className="bg-gradient-to-t from-[#F5F5F7] to-[#AAAAAA] text-black flex gap-[12px] items-center justify-center rounded-xl w-[296px] h-[48px] z-10 my-[30px]"
        onClick={connectWallet}
      >
        <button className="flex items-center justify-center text-[16px] font-bold">
          Connect Wallet
        </button>
        <div className="w-[23px]">
          <img src="/images/wallet.svg" alt="wallet" />
        </div>
      </div>

      <p className="text-[14px] font-medium text-[#616467] text-center">
        By connecting, you agree to our Terms of
        <br className="sm:hidden block" /> Service and Privacy Policy
      </p>
    </PageBackground>
  );
};

export default Home;
