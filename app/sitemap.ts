import type {MetadataRoute} from "next";
import {serviceSlugs} from "./services/catalog";
export const dynamic="force-static";
export default function sitemap():MetadataRoute.Sitemap{
 const base="https://www.uniras.my";
 return [["/","/bm"],["/vendor","/bm/vendor"],["/website","/bm/website"],...serviceSlugs.map(s=>["/services/"+s,"/bm/services/"+s])].flatMap(([en,bm])=>[en,bm].map(route=>({url:base+route,alternates:{languages:{"en-MY":base+en,"ms-MY":base+bm}}})));
}
