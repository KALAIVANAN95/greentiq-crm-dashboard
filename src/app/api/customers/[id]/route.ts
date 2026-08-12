import { NextRequest, NextResponse } from "next/server";
import { customers } from "@/mock/customers";
import { CustomerInput } from "@/types/customer";
export const dynamic="force-dynamic";
export async function PUT(request:NextRequest,{params}:{params:Promise<{id:string}>}){
 const {id}=await params; const index=customers.findIndex(c=>c.id===id); if(index<0)return NextResponse.json({message:"Customer not found"},{status:404});
 const body=(await request.json()) as CustomerInput; customers[index]={...customers[index],...body}; return NextResponse.json(customers[index]);
}
export async function DELETE(_request:NextRequest,{params}:{params:Promise<{id:string}>}){
 const {id}=await params; const index=customers.findIndex(c=>c.id===id); if(index<0)return NextResponse.json({message:"Customer not found"},{status:404});
 const [deleted]=customers.splice(index,1); return NextResponse.json(deleted);
}
