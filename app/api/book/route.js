import { NextResponse } from "next/server";
import { parkingLot } from "@/lib/parkingLot";

export async function POST(request) {
  const body = await request.json();
  const result = parkingLot.bookSlot(body);

  if (result.error) return NextResponse.json(result, { status: 400 });
  return NextResponse.json(result);
}
