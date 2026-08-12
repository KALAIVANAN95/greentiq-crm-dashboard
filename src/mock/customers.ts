import { Customer } from "@/types/customer";
const companies=["Acme Corp","Globex","Stark Industries","Innovatech","Northwind Labs"];
const first=["Alice","Bob","Charlie","Diana","Ethan","Grace","John","Olivia","Ryan","Sophia"];
export const customers:Customer[]=Array.from({length:60},(_,i)=>{
 const name=`${first[i%first.length]} ${["Green","Ross","Davis","Baker","Chen","Wilson"][i%6]}`;
 const company=companies[i%companies.length];
 const date=new Date(2026,7,(i%11)+1).toISOString().slice(0,10);
 return {id:`cus-${i+1}`,name,email:`${name.toLowerCase().replace(/ /g,".")}${i}@example.com`,phone:`+1 (555) ${String(100+i).padStart(3,"0")}-${String(1000+i).slice(-4)}`,company,status:i%4===0?"Inactive":"Active",lastContactDate:date,notes:i%3===0?"Follow-up required after the latest customer meeting.":"Regular customer interaction.",createdAt:new Date(2026,5,(i%28)+1).toISOString()};
});
