import {UiIcon} from "../ui-icon";
import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {services} from "./catalog";
import {SiteHeader,SiteFooter} from "../site-chrome";
import styles from "../website-offer.module.css";
const base="https://www.uniras.my";
export function serviceMeta(slug:string,bm:boolean):Metadata{
 const s=services.find(x=>x.slug===slug);if(!s)return {};
 const en="/services/"+slug,ms="/bm"+en;
 const title=(bm?s.bm:s.en)+" Malaysia | UNIRAS",description=bm?s.descBm:s.descEn;
 return {title,description,alternates:{canonical:base+(bm?ms:en),languages:{"en-MY":base+en,"ms-MY":base+ms}},openGraph:{title,description,url:base+(bm?ms:en),locale:bm?"ms_MY":"en_MY",type:"website"}};
}
export default function ServiceDetail({slug,bm=false}:{slug:string;bm?:boolean}){
 const s=services.find(x=>x.slug===slug);if(!s)notFound();
 const prefix=bm?"/bm":"",name=bm?s.bm:s.en,description=bm?s.descBm:s.descEn;
 const en="/services/"+slug,ms="/bm"+en;
 const wa="https://wa.me/60123533587?text="+encodeURIComponent(bm?"Salam UNIRAS, saya ingin membincangkan "+name+".":"Hello UNIRAS, I would like to discuss "+name+".");
 const schema={"@context":"https://schema.org","@type":"Service",name,description,url:base+(bm?ms:en),provider:{"@id":base+"/#organization"},areaServed:{"@type":"Country",name:"Malaysia"}};
 return <><SiteHeader bm={bm} localePath={en}/><main lang={bm?"ms-MY":"en-MY"} className={styles.page}><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/><section className={styles.section}><p className={styles.kicker}>UNIRAS · {bm?"PERKHIDMATAN TEKNOLOGI":"TECHNOLOGY SERVICES"}</p><h1 className="service-title">{name}</h1><p className={styles.lead}>{description}</p><a className={styles.cta} href={wa}>{bm?"Bincangkan projek":"Discuss your project"} <UiIcon name="external"/></a></section><section className={styles.section}><h2>{bm?"Skop yang boleh dibincangkan":"Potential project scope"}</h2><p>{bm?s.scopeBm:s.scopeEn}</p><h3>{bm?"Pendekatan pembangunan":"Development approach"}</h3><p>{bm?"Kami menyemak keperluan, aliran kerja dan integrasi sebelum menetapkan skop, jadual dan kos.":"We review requirements, workflows and integrations before agreeing on scope, schedule and cost."}</p></section><section className={styles.section}><h2>{bm?"Soalan lazim":"Frequently asked questions"}</h2><details className={styles.faq}><summary>{bm?s.qBm:s.qEn}</summary><p>{bm?s.aBm:s.aEn}</p></details><details className={styles.faq}><summary>{bm?"Bagaimana kos projek ditentukan?":"How is project pricing determined?"}</summary><p>{bm?"Kos bergantung pada skop, kerumitan, integrasi dan penyelenggaraan.":"Pricing depends on scope, complexity, integrations and maintenance."}</p></details></section><section className={styles.final}><h2>{bm?"Bincangkan keperluan anda":"Tell us about your requirements"}</h2><p>{bm?"Kongsikan masalah operasi dan hasil yang ingin dicapai.":"Share your operational challenges and desired outcomes."}</p><a className={styles.cta} href={wa}>{bm?"Hubungi melalui WhatsApp":"Contact via WhatsApp"} <UiIcon name="external"/></a></section><section className={styles.section}><h2>{bm?"Perkhidmatan berkaitan":"Related services"}</h2><div className={styles.features}>{services.filter(x=>x.slug!==slug).map(x=><a key={x.slug} href={prefix+"/services/"+x.slug}>{bm?x.bm:x.en}</a>)}<a href={prefix+"/website"}>{bm?"Pakej pembangunan website":"Website development package"}</a></div></section></main><SiteFooter bm={bm}/></>;
}
