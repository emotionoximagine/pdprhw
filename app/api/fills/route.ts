// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { indexer, pk } from "@/features/perps/server/indexer";
import { json } from "@/features/perps/server/util";
export const dynamic = "force-dynamic";
export async function GET(req: Request) {
  const u = pk(new URL(req.url).searchParams.get("user") || ""); if (!u) return json({ error: "user required" }, 400);
  return json(indexer().fillsFor(u));
}
