import type {NextConfig} from "next";
const config:NextConfig={
  poweredByHeader:false,
  compress:true,
  images:{formats:["image/avif","image/webp"],remotePatterns:[{protocol:"https",hostname:"images.unsplash.com"}]},
  async headers(){return [{source:"/:path*",headers:[
    {key:"X-Content-Type-Options",value:"nosniff"},
    {key:"Referrer-Policy",value:"strict-origin-when-cross-origin"},
    {key:"Permissions-Policy",value:"camera=(), microphone=(), geolocation=()"},
    {key:"X-Frame-Options",value:"SAMEORIGIN"}
  ]}]}
};export default config;
