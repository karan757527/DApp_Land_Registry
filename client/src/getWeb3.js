import Web3 from "web3";

/**
 * Initializes Web3 instance and connects to Ethereum provider.
 * @returns {Promise<Web3>}
 */
const getWeb3 = () =>
  new Promise(async (resolve, reject) => {
    window.addEventListener("load", async () => {
      let web3;

      if (window.ethereum) {
        web3 = new Web3(window.ethereum);
        try {
          // Request account access using modern API
          await window.ethereum.request({ method: 'eth_requestAccounts' });

          console.log("✅ Modern dapp browser detected. Connected to MetaMask.");
        } catch (error) {
          console.error("❌ User denied account access", error);
          reject(error);
          return;
        }
      } else if (window.web3) {
        // Legacy dapp browsers
        web3 = new Web3(window.web3.currentProvider);
        console.log("✅ Legacy web3 detected.");
      } else {
        // Fallback to localhost if no injected provider
        const provider = new Web3.providers.HttpProvider("http://127.0.0.1:7545");
        web3 = new Web3(provider);
        console.log("⚠️ No web3 instance injected, using Local Ganache.");
      }

      try {
        const network = await web3.eth.net.getNetworkType();
        const accounts = await web3.eth.getAccounts();
        console.log("🌐 Connected to network:", network);
        console.log("👤 Available accounts:", accounts);

        resolve(web3);
      } catch (err) {
        console.error("❌ Error while initializing web3:", err);
        reject(err);
      }
    });
  });

export default getWeb3;
