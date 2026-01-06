import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { GqlProductService } from '../../services/gql-product.service';
import * as GqlProductActions from './gqlProduct.actions';
import { catchError, map, mergeMap, of, tap } from 'rxjs';

@Injectable()
export class GqlProductEffects {
  private actionS$ = inject(Actions);
  private gqlProductService = inject(GqlProductService);



load$=createEffect(()=>
this.actionS$.pipe(
    ofType(GqlProductActions.loadGqlProduct),
    mergeMap(()=>
        this.gqlProductService.getAllProducts().pipe(
            map(gqlProducts=>GqlProductActions.loadGqlProductSuccess({gqlProducts})),
            catchError(error=>of(GqlProductActions.loadGqlProductFailure({error})))
        )

)
)
);


create$=createEffect(()=>
this.actionS$.pipe(
    ofType(GqlProductActions.createGqlProduct),
    mergeMap(({gqlProduct})=>
        this.gqlProductService.createProduct(gqlProduct).pipe(
            map(product=>GqlProductActions.createGqlProductSuccess({gqlProduct:product})),
            catchError(error=>of(GqlProductActions.createGqlProductFailure({error})))
        )
    )
))

update$=createEffect(()=>
this.actionS$.pipe(
    ofType(GqlProductActions.updateGqlProduct),
    // tap(({ gqlProduct }) => console.log("update effect",gqlProduct)),
    mergeMap(({id,gqlProduct})=>
    this.gqlProductService.updateProduct(id,gqlProduct).pipe(
        map(product=>GqlProductActions.updateGqlProductSuccess({gqlProduct:product})),
        catchError(error=>of(GqlProductActions.updateGqlProductFailure({error})))
    )
    )
))


// update$ = createEffect(() =>
//   this.actionS$.pipe(
//     ofType(GqlProductActions.updateGqlProduct),

//     mergeMap(({ id, gqlProduct }) => {
//       console.log('update effect payload:',id, gqlProduct); 

//       return this.gqlProductService.updateProduct(id, gqlProduct).pipe(
//         map(product =>
//           GqlProductActions.updateGqlProductSuccess({ gqlProduct: product })
//         ),
//         catchError(error =>
//           of(GqlProductActions.updateGqlProductFailure({ error }))
//         )
//       );
//     })
//   )
// );

   
delete$=createEffect(()=>
this.actionS$.pipe(
    ofType(GqlProductActions.deleteGqlProduct),
    mergeMap(({id})=>
    this.gqlProductService.deleteProduct(id).pipe(
        map(ok=>{
            if(!ok){
                throw new Error('Delete failed');
            }
            return GqlProductActions.deleteGqlProductSuccess({ id });
        }),
        catchError(error=>of(GqlProductActions.deleteGqlProductFailure({error})))
    ))
)
);
}
