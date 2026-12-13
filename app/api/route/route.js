import { NextResponse } from "next/server";
import { parkingLot } from "@/lib/parkingLot";

export const dynamic = "force-dynamic";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const slot = searchParams.get("slot");

  const route = parkingLot.getRoute(slot);
  if (!route) return NextResponse.json({ error: "Invalid slot" }, { status: 404 });

  return NextResponse.json(route);
}
