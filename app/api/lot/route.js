import { NextResponse } from "next/server";
import { parkingLot } from "@/lib/parkingLot";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(parkingLot.getStatus());
}
