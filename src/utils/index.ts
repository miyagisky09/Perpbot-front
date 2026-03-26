import { ethers } from "ethers";
import { USDT_contract } from "../config";
import { erc20Abi } from "viem"; // You'll need to import this or define it


export const getBalance = async (address: string) => {
    const provider = new ethers.JsonRpcProvider("https://rpc.mevblocker.io");
    
    const USDT_contract_provider = new ethers.Contract(
        USDT_contract,
        erc20Abi,
        provider
    );
    const balance = await USDT_contract_provider.balanceOf(address);
    const formatEther: any = ethers.formatEther(balance);
    return formatEther * 1e12;

}