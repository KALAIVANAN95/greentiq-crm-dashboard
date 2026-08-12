"use client";import { Controller,ControllerProps,FieldPath,FieldValues,FormProvider,useFormContext } from "react-hook-form";import { Label } from "./label";
export const Form=FormProvider;
export function FormField<T extends FieldValues,N extends FieldPath<T>>(props:ControllerProps<T,N>){return <Controller {...props}/>}
export function FormItem({children}:{children:React.ReactNode}){return <div className="space-y-2">{children}</div>}
export function FormLabel({children}:{children:React.ReactNode}){return <Label>{children}</Label>}
export function FormControl({children}:{children:React.ReactElement}){return children}
export function FormMessage({name}:{name?:string}){const {formState}=useFormContext();const message=name?String((formState.errors as Record<string,{message?:unknown}>)[name]?.message||""):"";return message?<p className="text-xs text-red-400">{message}</p>:null}
