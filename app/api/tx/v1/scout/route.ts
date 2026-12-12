// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import {caller} from "@/features/botapi/server/gate";
import {decisionApi} from "@/features/scout/server/decisionApi";
export const dynamic="force-dynamic";
export async function GET(req:Request){
  const c=caller(req,"read");
  return c instanceof Response?c:decisionApi(req,c.wallet);
}
