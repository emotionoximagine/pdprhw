// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { indexer } from "@/features/perps/server/indexer";
import { json } from "@/features/perps/server/util";
export const dynamic = "force-dynamic";
export async function GET() { return json(indexer().summary()); }
