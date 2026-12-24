import logo from "@/assets/bar-w-bhar-logo.asset.json";
import mark from "@/assets/bar-w-bhar-mark.asset.json";

export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return <img src={mark.url} alt="" width={610} height={540} className={`${className} object-contain rounded-md`} />;
}
export function BrandLogo({ className = "w-32" }: { className?: string }) {
  return <img src={logo.url} alt="Bar w Bhar" width={1348} height={768} className={`${className} object-contain`} />;
}
