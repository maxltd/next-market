export enum ECategoryReferencedType {
  business = 'business',
  favorite = 'favorite'
}

export interface ICategory {
  id: string;
  parent_id: string | null;
  title: string;
  slug: string;
  path: string;
  image: string | null;
  icon: string | null;
}
