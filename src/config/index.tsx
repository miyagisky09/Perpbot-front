import { createConfig, http } from "wagmi";
import { mainnet } from "wagmi/chains";
import { injected, metaMask, safe, walletConnect } from "wagmi/connectors";

export const CustomConfig = createConfig({
  chains: [mainnet],
  connectors: [
    walletConnect({ projectId: "a28ade7e3fd9653b6d84bc72a8e4f32c" }),
    injected(),
  ],
  transports: {
    [mainnet.id]: http(),
  },
});

export const USDT_contract = "0xdAC17F958D2ee523a2206206994597C13D831ec7";