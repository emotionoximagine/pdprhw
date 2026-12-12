// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { collateralAssets } from "@/features/perps/server/collateral-assets";
export const dynamic = "force-dynamic";
export async function GET() {
  try { return Response.json({ assets: (await collateralAssets()).filter(a => a.active) }, { headers: { "cache-control": "public, max-age=10" } }); }
  catch { return Response.json({ error: "Phoenix collateral is temporarily unavailable." }, { status: 503 }); }
}
