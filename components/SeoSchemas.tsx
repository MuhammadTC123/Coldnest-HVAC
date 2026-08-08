import JsonLd from "@/components/JsonLd";
import { seo } from "@/data/seo";
export function BreadcrumbSchema({items}:{items:{name:string,path:string}[]}){
 const data={"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:items.map((x,i)=>({"@type":"ListItem",position:i+1,name:x.name,item:`${seo.domain}${x.path}`}))};
 return <JsonLd data={data}/>;
}
export function FAQSchema({faqs}:{faqs:{q:string,a:string}[]}){
 return <JsonLd data={{"@context":"https://schema.org","@type":"FAQPage",mainEntity:faqs.map(f=>({"@type":"Question",name:f.q,acceptedAnswer:{"@type":"Answer",text:f.a}}))}}/>;
}
