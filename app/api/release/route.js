import { NextResponse } from "next/server";
import { parkingLot } from "@/lib/parkingLot";

export async function POST(request) {
  const body = await request.json();
  const result = parkingLot.releaseSlot(body);

  if (result.error) return NextResponse.json(result, { status: 400 });
  return NextResponse.json(result);
}
