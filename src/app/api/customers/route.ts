import { NextRequest, NextResponse } from "next/server";
import { customers } from "@/mock/customers";
import { CustomerInput } from "@/types/customer";
export const dynamic="force-dynamic";
export async function GET(){return NextResponse.json(customers);}
export async function POST(request:NextRequest){
 const body=(await request.json()) as CustomerInput;
 const customer={...body,id:`cus-${Date.now()}`,createdAt:new Date().toISOString()};
 customers.unshift(customer); return NextResponse.json(customer,{status:201});
}
