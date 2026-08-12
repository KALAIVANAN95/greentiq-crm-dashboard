"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Customer,CustomerInput } from "@/types/customer";
import { Button } from "@/components/ui/button";import { Input } from "@/components/ui/input";import { Textarea } from "@/components/ui/textarea";import { Label } from "@/components/ui/label";import { Form,FormControl,FormField,FormItem,FormLabel,FormMessage } from "@/components/ui/form";
const schema=z.object({name:z.string().trim().min(2,"Name must be at least 2 characters"),email:z.string().trim().email("Enter a valid email address"),phone:z.string().trim().regex(/^[+0-9()\-\s]{8,20}$/,"Enter a valid phone number"),company:z.string().trim().min(1,"Company is required"),status:z.enum(["Active","Inactive"]),lastContactDate:z.string().min(1,"Last contact date is required"),notes:z.string().max(500,"Maximum 500 characters").optional().default("")});
type Values=z.infer<typeof schema>;
export function CustomerForm({customer,loading,onSubmit,onCancel}:{customer?:Customer|null;loading?:boolean;onSubmit:(values:CustomerInput)=>void;onCancel:()=>void}){
 const form=useForm<Values>({resolver:zodResolver(schema),defaultValues:customer?{name:customer.name,email:customer.email,phone:customer.phone,company:customer.company,status:customer.status,lastContactDate:customer.lastContactDate,notes:customer.notes}:{name:"",email:"",phone:"",company:"",status:"Active",lastContactDate:new Date().toISOString().slice(0,10),notes:""}});
 return <Form {...form}><form onSubmit={form.handleSubmit(v=>onSubmit(v))} className="space-y-4">
  <div className="grid gap-4 sm:grid-cols-2">
   {(["name","email","phone","company"] as const).map(name=><FormField key={name} control={form.control} name={name} render={({field})=><FormItem><FormLabel>{name[0].toUpperCase()+name.slice(1)} *</FormLabel><FormControl><Input {...field} placeholder={`Enter ${name}`}/></FormControl><FormMessage name={name}/></FormItem>}/>)}
  </div>
  <div className="grid gap-4 sm:grid-cols-2">
   <FormField control={form.control} name="status" render={({field})=><FormItem><FormLabel>Status</FormLabel><FormControl><select {...field} className="h-10 w-full rounded-md border bg-background px-3 text-sm"><option value="Active">Active</option><option value="Inactive">Inactive</option></select></FormControl><FormMessage name="status"/></FormItem>}/>
   <FormField control={form.control} name="lastContactDate" render={({field})=><FormItem><FormLabel>Last Contact Date *</FormLabel><FormControl><Input type="date" {...field}/></FormControl><FormMessage name="lastContactDate"/></FormItem>}/>
  </div>
  <FormField control={form.control} name="notes" render={({field})=><FormItem><FormLabel>Notes</FormLabel><FormControl><Textarea {...field} placeholder="Meeting notes and follow-up items..."/></FormControl><FormMessage name="notes"/></FormItem>}/>
  <div className="flex justify-end gap-2 pt-2"><Button type="button" variant="outline" onClick={onCancel}>Cancel</Button><Button type="submit" disabled={loading}>{loading?"Saving...":customer?"Save Changes":"Add Customer"}</Button></div>
 </form></Form>
}
