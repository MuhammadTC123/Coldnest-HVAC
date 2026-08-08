import type {MetadataRoute} from "next";import {seo} from "@/data/seo";
export default function robots():MetadataRoute.Robots{return {rules:{userAgent:"*",allow:"/",disallow:["/api/"]},sitemap:`${seo.domain}/sitemap.xml`,host:seo.domain};}
