import type {MetadataRoute} from "next";
export const dynamic="force-static";
export default function sitemap():MetadataRoute.Sitemap{
 const base="https://www.uniras.my";
 return [["/","/bm"],["/vendor","/bm/vendor"],["/website","/bm/website"]].flatMap(([en,bm])=>[en,bm].map(route=>({url:base+route,alternates:{languages:{"en-MY":base+en,"ms-MY":base+bm}}})));
}
