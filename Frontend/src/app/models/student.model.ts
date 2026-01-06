export interface Student{
    id?:number;
    name:string;
    email:string;
    phoneNumber:BigInteger;
    address?:string;
    collegeName:string;
    gender?:'Male'|'Female'|'Other'|string;
    degree?:string;
    branch?:string;
    createdAt?:Date;
    updatedAt?:Date;

}