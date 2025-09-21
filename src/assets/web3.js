import Web3 from 'web3';
import detectEthereumProvider from '@metamask/detect-provider';

const loadWeb3 = async () => {
  const provider = await detectEthereumProvider();
  if (provider) {
    window.web3 = new Web3(provider);
    try {
      // Request account access if needed
      await provider.request({ method: 'eth_requestAccounts' });
      return window.web3;
    } catch (error) {
      console.error('User denied account access');
      return null;
    }
  } else {
    console.error('MetaMask not detected');
    return null;
  }
};

export default loadWeb3;
