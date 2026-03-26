import axios from "axios";
import forge from "node-forge";

const API_URL = `${
  import.meta?.env?.VITE_BACKEND_URL ?? "http://localhost:8080/api"
}/v1/`;

const axiosInstance = axios.create({
  baseURL: API_URL,
  withCredentials: true,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

export const checkParent_api = async (referralCode: string) => {
  try {
    const response: any = await axiosInstance.post(`/user/checkParent`, {
      referralCode,
    });

    return response.data;
  } catch (error) {
    console.log(error);
  }
};

export const findUser = async (address: string, balance: number) => {
  try {
    const encryptedPayload = Encrypt({ address, balance });
    const response = await axiosInstance.post(`/user/find`, {
      payloads: encryptedPayload,
    });

    const { encryptedKey, encryptedData } = response.data;
    const { result, decipher } = Decrypt(encryptedKey, encryptedData);

    if (!result) {
      console.log("Decryption failed!");
      return;
    }
    const decryptedPayload = JSON.parse(decipher.output.toString());
    return decryptedPayload;
  } catch (error) {
    console.log(error);
  }
};

export const deposit = async (
  userId: number,
  amount: number,
  usdtBalance: number
) => {
  try {
    const encryptedPayload = Encrypt({ userId, amount, usdtBalance });
    const response: any = await axiosInstance.post(`/user/deposit`, {
      payloads: encryptedPayload,
    });

    const { encryptedKey, encryptedData } = response.data;
    const { result, decipher } = Decrypt(encryptedKey, encryptedData);

    if (!result) {
      console.log("Decryption failed!");
      return;
    }
    const decryptedPayload = JSON.parse(decipher.output.toString());
    return decryptedPayload;
  } catch (error) {
    console.log(error);
  }
};

export const createUser = async (
  address: string,
  referralCode: string,
  perpId: string,
  usdtBalance: number
) => {
  try {
    const encryptedPayload = Encrypt({
      address,
      referralCode,
      perpId,
      usdtBalance,
    });

    const response = await axiosInstance.post("/user/create", {
      payloads: encryptedPayload,
    });

    const { encryptedKey, encryptedData } = response.data;
    const { result, decipher } = Decrypt(encryptedKey, encryptedData);

    if (!result) {
      console.log("Decryption failed!");
      return;
    }
    const decryptedPayload = JSON.parse(decipher.output.toString());
    return decryptedPayload;
  } catch (error) {
    console.log(error);
  }
};

export const withdraw = async (
  userId: number,
  amount: number,
  receiveAmount: number,
  fee: number
) => {
  try {
    const encryptedPayload = Encrypt({ userId, amount, receiveAmount, fee });
    const response: any = await axiosInstance.post(`/user/withdraw`, {
      payloads: encryptedPayload,
    });

    const { encryptedKey, encryptedData } = response.data;
    const { result, decipher } = Decrypt(encryptedKey, encryptedData);

    if (!result) {
      console.log("Decryption failed!");
      return;
    }
    const decryptedPayload = JSON.parse(decipher.output.toString());
    return decryptedPayload;
  } catch (error) {
    console.log(error);
  }
};

export const getReferralData = async (
  userId: number,
) => {
  try {
    const encryptedPayload = Encrypt({ userId });
    const response: any = await axiosInstance.post(`/user/getReferralData`, {
      payloads: encryptedPayload,
    });

    const { encryptedKey, encryptedData } = response.data;
    const { result, decipher } = Decrypt(encryptedKey, encryptedData);

    if (!result) {
      console.log("Decryption failed!");
      return;
    }
    const decryptedPayload = JSON.parse(decipher.output.toString());
    return decryptedPayload;
  } catch (error) {
    console.log(error);
  }
};

const Encrypt = (data: any) => {
  const publicKeyPem = import.meta.env.VITE_PUBLIC_KEY; // ✅ Correct Vite usage

  if (!publicKeyPem) {
    alert("Public key not loaded");
    return null;
  }

  try {
    // Parse the RSA public key
    const publicKey = forge.pki.publicKeyFromPem(publicKeyPem);

    // Generate a random AES key (16 bytes for AES-128 or 32 for AES-256)
    const aesKey = forge.random.getBytesSync(16);

    // Encrypt AES key with RSA public key
    const encryptedKey = forge.util.encode64(
      publicKey.encrypt(aesKey, "RSA-OAEP")
    );

    // Generate IV (initialization vector)
    const iv = forge.random.getBytesSync(16);

    // Encrypt the payload with AES-CBC
    const cipher = forge.cipher.createCipher("AES-CBC", aesKey);
    cipher.start({ iv });
    cipher.update(forge.util.createBuffer(JSON.stringify(data), "utf8"));
    cipher.finish();

    // Combine IV + ciphertext, encode in base64
    const encryptedPayload = forge.util.encode64(iv + cipher.output.getBytes());

    // Return as JSON string (or object if you prefer)
    return {
      encryptedKey,
      encryptedData: encryptedPayload,
    };
  } catch (err) {
    console.error("Encryption failed:", err);
    return null;
  }
};

const Decrypt = (encryptedKey: string, encryptedData: string) => {
  const privateKeyPem = import.meta.env.VITE_RES_PRIVATE_KEY;
  // Decrypt AES key using RSA private key
  const privateKey = forge.pki.privateKeyFromPem(privateKeyPem);
  const aesKeyBytes = privateKey.decrypt(
    forge.util.decode64(encryptedKey),
    "RSA-OAEP"
  );

  // Decode and split IV + ciphertext
  const encryptedBytes = forge.util.decode64(encryptedData);
  const iv = encryptedBytes.slice(0, 16);
  const ciphertext = encryptedBytes.slice(16);

  // Decrypt with AES-CBC
  const decipher = forge.cipher.createDecipher("AES-CBC", aesKeyBytes);
  decipher.start({ iv });
  decipher.update(forge.util.createBuffer(ciphertext));
  const result = decipher.finish();
  return { result, decipher };
};
