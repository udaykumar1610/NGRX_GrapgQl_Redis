

export interface Employee{
    id?:number;
    empName:string;
    designation?:string;
    degree?:string;
    gender?:'Male'|'Female'|'Other'|string;
    dob?:string;
    officename?:string;
    address?:string;
    number:BigInteger;
}