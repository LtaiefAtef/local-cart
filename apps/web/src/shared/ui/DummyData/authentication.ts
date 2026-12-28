
export interface User {
    id : number;
    fullname: string;
    email: string;
    role: "admin" | "customer" | "shopowner" | "delivery"
    password: string;
}

export const Admin : User = {
    id : 4312313,
    fullname: "Nour Mahfoudh",
    email:"nawara.ltaief@gmail.com",
    role: "admin",
    password: "nawara"
}
export const Customer : User = { 
    id : 122931,
    fullname: "Atef Ltaief",
    email: "atef.ltaief@gmail.com",
    role: "customer",
    password: "atef"
}

export const ShopOwner : User = {
    id: 99999,
    fullname: "Noah Ltaief",
    email: "noah.ltaief@gmail.com",
    role: "shopowner",
    password: "noah"
}

export const DeliveryDriver : User = {
    id : 3333123,
    fullname: "Eline Ltaief",
    email: "eline.ltaief@gmail.com",
    role: "delivery",
    password: "eline"
}

export const Users : User[] = [ Admin, Customer, ShopOwner, DeliveryDriver ]    