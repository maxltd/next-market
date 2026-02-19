import { configureStore } from '@reduxjs/toolkit';
import { createWrapper } from 'next-redux-wrapper';

import { accountApi } from '@/fsd/entities/accounts/store';
import { authApi } from '@/fsd/entities/auth/store/auth.api';
import { authSlice } from '@/fsd/entities/auth/store/auth.slice';
import { brandContractApi } from '@/fsd/entities/brands/store/brand-contract.api';
import { brandDeliveryApi } from '@/fsd/entities/brands/store/brand-delivery.api';
import { brandRegisterApi } from '@/fsd/entities/brands/store/brand-register.api';
import { buyerProfileOwnedApi } from '@/fsd/entities/buyers/store/buyer-profile-owned.api';
import { buyerRegisterApi } from '@/fsd/entities/buyers/store/buyer-register.api';
import { categoriesApi } from '@/fsd/entities/categories/store/categories.api';
import { edoApi } from '@/fsd/entities/edo/store';
import { favoritesApi } from '@/fsd/entities/favorites/store/favorites.api';
import { financesApi } from '@/fsd/entities/finances/store';
import { geoApi } from '@/fsd/entities/geo/store';
import { inboxApi } from '@/fsd/entities/inbox/store/inbox.api';
import { cartApi } from '@/fsd/entities/orders/store/cart.api';
import { orderBuyerApi } from '@/fsd/entities/orders/store/order-buyer.api';
import { orderCreateApi } from '@/fsd/entities/orders/store/order-create.api';
import { productsImportApi } from '@/fsd/entities/products/store/products-import';
import { productsOwnedApi } from '@/fsd/entities/products/store/products-owned';
import { productsPublicApi } from '@/fsd/entities/products/store/products-public';
import { referralsApi } from '@/fsd/entities/referrals/store';
import { showcasesOwnedApi } from '@/fsd/entities/showcases/store/showcases-owned-api';
import { showcasesPublicApi } from '@/fsd/entities/showcases/store/showcases-public-api';
import { warehousesApi } from '@/fsd/entities/warehouses/store';
import { shippingZonesApi } from '@/fsd/entities/warehouses/store/shipping-zones.api';
import { blogApi } from '@/fsd/request/blog/blogApi/blogApi';
import { accordionApi } from '@/fsd/request/faq/accordionApi/accordionApi';
import { reviewsApi } from '@/fsd/request/reviews/reviewsApi';

const makeStore = () =>
  configureStore({
    reducer: {
      [accountApi.reducerPath]: accountApi.reducer,
      [authApi.reducerPath]: authApi.reducer,
      [authSlice.name]: authSlice.reducer,
      [brandContractApi.reducerPath]: brandContractApi.reducer,
      [brandDeliveryApi.reducerPath]: brandDeliveryApi.reducer,
      [brandRegisterApi.reducerPath]: brandRegisterApi.reducer,
      [categoriesApi.reducerPath]: categoriesApi.reducer,
      [reviewsApi.reducerPath]: reviewsApi.reducer,
      [accordionApi.reducerPath]: accordionApi.reducer,
      [inboxApi.reducerPath]: inboxApi.reducer,
      [blogApi.reducerPath]: blogApi.reducer,
      [buyerProfileOwnedApi.reducerPath]: buyerProfileOwnedApi.reducer,
      [buyerRegisterApi.reducerPath]: buyerRegisterApi.reducer,
      [showcasesPublicApi.reducerPath]: showcasesPublicApi.reducer,
      [showcasesOwnedApi.reducerPath]: showcasesOwnedApi.reducer,
      [edoApi.reducerPath]: edoApi.reducer,
      [geoApi.reducerPath]: geoApi.reducer,
      [favoritesApi.reducerPath]: favoritesApi.reducer,
      [warehousesApi.reducerPath]: warehousesApi.reducer,
      [financesApi.reducerPath]: financesApi.reducer,
      [productsImportApi.reducerPath]: productsImportApi.reducer,
      [productsOwnedApi.reducerPath]: productsOwnedApi.reducer,
      [productsPublicApi.reducerPath]: productsPublicApi.reducer,
      [shippingZonesApi.reducerPath]: shippingZonesApi.reducer,
      [cartApi.reducerPath]: cartApi.reducer,
      [orderCreateApi.reducerPath]: orderCreateApi.reducer,
      [orderBuyerApi.reducerPath]: orderBuyerApi.reducer,
      [referralsApi.reducerPath]: referralsApi.reducer
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(
        accountApi.middleware,
        authApi.middleware,
        brandContractApi.middleware,
        brandDeliveryApi.middleware,
        brandRegisterApi.middleware,
        categoriesApi.middleware,
        reviewsApi.middleware,
        accordionApi.middleware,
        blogApi.middleware,
        orderCreateApi.middleware,
        buyerProfileOwnedApi.middleware,
        buyerRegisterApi.middleware,
        showcasesPublicApi.middleware,
        showcasesOwnedApi.middleware,
        edoApi.middleware,
        favoritesApi.middleware,
        geoApi.middleware,
        inboxApi.middleware,
        warehousesApi.middleware,
        financesApi.middleware,
        productsImportApi.middleware,
        productsOwnedApi.middleware,
        productsPublicApi.middleware,
        shippingZonesApi.middleware,
        cartApi.middleware,
        orderBuyerApi.middleware,
        referralsApi.middleware
      )
  });

type AppStore = ReturnType<typeof makeStore>;

export const wrapper = createWrapper<AppStore>(makeStore, {
  debug: false
});
