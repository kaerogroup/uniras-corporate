"use client";
import {useEffect} from "react";
type AnalyticsWindow=Window & {dataLayer?:unknown[];gtag?:(...args:unknown[])=>void};
export default function ConversionEvents(){
 useEffect(()=>{
  const handler=(event:MouseEvent)=>{
   if(event.defaultPrevented||event.button!==0||!(event.target instanceof Element))return;
   const anchor=event.target.closest("a[href]");
   if(!(anchor instanceof HTMLAnchorElement))return;
   const url=new URL(anchor.href,location.href);
   const page=location.pathname;
   const isPackage=/^\/(?:bm\/)?website\/?$/.test(page);
   const isWhatsapp=url.hostname==="wa.me"&&url.pathname==="/60123533587";
   const isPackageLink=url.origin===location.origin&&/^\/(?:bm\/)?website\/?$/.test(url.pathname)&&!isPackage;
   if(!isWhatsapp&&!isPackageLink)return;
   const campaign=isPackage||anchor.closest('[aria-labelledby="year-end-sale-title"]')!==null;
   const eventName=isWhatsapp?"whatsapp_click":"view_package_click";
   const placement=anchor.closest("header")?"header":anchor.closest("footer")?"footer":anchor.closest("section")?.id==="contact"?"contact":isPackage?"sales_page":campaign?"campaign_banner":"corporate";
   const params={page_path:page,language:page.startsWith("/bm")?"ms":"en",offer:campaign?"website_early_bird":"general",placement};
   const w=window as AnalyticsWindow;
   // No third-party library is loaded here; forward only to an existing,
   // consent-managed analytics integration if configured separately.
   if(typeof w.gtag==="function")w.gtag("event",eventName,params);
   window.dispatchEvent(new CustomEvent("uniras:conversion",{detail:{event:eventName,...params}}));
  };
  document.addEventListener("click",handler);
  return ()=>document.removeEventListener("click",handler);
 },[]);
 return null;
}
