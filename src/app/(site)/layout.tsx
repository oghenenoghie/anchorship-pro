import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { HeaderLights } from "@/components/christmas";
import { isChristmas } from "@/lib/season";

// Static pages are refreshed hourly so the Christmas lights also disappear from them on time, without a deploy.
export const revalidate = 3600;

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <><SiteHeader />{isChristmas() && <HeaderLights />}<main>{children}</main><SiteFooter /></>;
}
