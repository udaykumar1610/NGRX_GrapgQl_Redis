import { counterState } from "./counter/counter.reducer";
import { GqlProductState } from "./gqlProducts/gqlProduct.reducer";
import { productState } from "./products/product.reducer";
import { StudentState } from "./students/student.reducer";


export interface Appsate{
    counter:counterState,
    products:productState,
    students:StudentState,
    gqlProducts:GqlProductState
} 