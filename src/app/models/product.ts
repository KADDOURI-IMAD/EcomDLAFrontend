export interface Product { id:number; title:string; description:string; category:string; price:number; discountPercentage:number; rating:number; stock:number; thumbnail:string; images:string[]; }
export interface ProductResponse { products: Product[]; total: number; skip: number; limit: number; }
export interface CartItem { productId:number; title:string; price:number; quantity:number; thumbnail:string; }
export interface Order { id:number; customerName:string; email:string; address:string; total:number; status:string; createdAt:string; items:CartItem[]; }
