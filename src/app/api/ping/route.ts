import { oziConfig } from "@/lib/ozi";

export async function GET() {
  return Response.json({ status: "ok", name: oziConfig.name });
}

export async function POST() {
  return Response.json({ status: "ok", name: oziConfig.name });
}
