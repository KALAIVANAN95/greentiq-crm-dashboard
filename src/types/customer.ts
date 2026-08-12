export type CustomerStatus = "Active" | "Inactive";
export interface Customer { id:string; name:string; email:string; phone:string; company:string; status:CustomerStatus; lastContactDate:string; notes:string; createdAt:string; }
export type CustomerInput = Omit<Customer,"id"|"createdAt">;
export interface CustomerFilters { statuses:CustomerStatus[]; companies:string[]; fromDate:string; toDate:string; phone:string; email:string; }
export interface SavedFilter { id:string; name:string; filters:CustomerFilters; }
export const EMPTY_FILTERS:CustomerFilters={statuses:[],companies:[],fromDate:"",toDate:"",phone:"",email:""};
