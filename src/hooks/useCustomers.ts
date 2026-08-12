"use client";
import { useMutation,useQuery,useQueryClient } from "@tanstack/react-query";
import { customerApi } from "@/lib/api";
import { CustomerInput } from "@/types/customer";
export const customerQueryKey=["customers"];
export function useCustomers(){return useQuery({queryKey:customerQueryKey,queryFn:customerApi.getAll,staleTime:30_000,refetchOnWindowFocus:false});}
export function useCustomerMutations(){const queryClient=useQueryClient();const invalidate=()=>queryClient.invalidateQueries({queryKey:customerQueryKey});
 const create=useMutation({mutationFn:customerApi.create,onSuccess:invalidate});
 const update=useMutation({mutationFn:({id,payload}:{id:string;payload:CustomerInput})=>customerApi.update(id,payload),onSuccess:invalidate});
 const remove=useMutation({mutationFn:customerApi.remove,onSuccess:invalidate}); return {create,update,remove};}
