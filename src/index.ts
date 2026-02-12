import { fetchAddressHistory } from "./data_fetcher";
import { scoreAddress } from "./scorer";

async function runDemo(address: string) {
  const hist = await fetchAddressHistory(address);
  const score = scoreAddress(hist);
  console.log(`Address: ${address}, Score: ${score}`);
}

runDemo("0x0000000000000000000000000000000000000000");
