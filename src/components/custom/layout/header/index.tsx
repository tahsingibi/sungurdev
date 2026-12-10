import Image from "next/image";
import Link from "next/link";
import { L } from "@/components/custom/localized";
import { LanguageSwitch } from "@/components/custom/localized/language-switch";
import settings from "@/lib/settings";
import { Menu } from "./menu";

export default function Header() {
  return (
    <>
      <div className="site-topbar">
        <Menu items={settings.nav} />
        <LanguageSwitch />
      </div>
      <header className="site-header">
        <Link href={settings.routes.home} className="site-identity" aria-label={`${settings.name} — home`}>
          <Image
            className="site-avatar"
            src={settings.image}
            alt=""
            width={56}
            height={56}
            sizes="56px"
            priority
          />
          <span>
            <span className="site-name">{settings.name}</span>
            <L className="site-role" en={settings.title} tr={settings.tr.title} />
          </span>
        </Link>
      </header>
    </>
  );
}
