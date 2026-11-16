import TransferServicePage, { transferMetadata } from "@/components/TransferServicePage";
import { TRANSFERS } from "@/data/transfers";
const transfer = TRANSFERS[0];
export const metadata = transferMetadata(transfer);
export default function Page() { return <TransferServicePage transfer={transfer} />; }
