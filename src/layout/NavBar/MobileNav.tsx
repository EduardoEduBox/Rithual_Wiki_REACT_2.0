import { EyeIcon, EyeClosedIcon } from "@phosphor-icons/react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "../../shared/components/ui/navigation-menu";
import LanguageSwitcher from "./LanguageSwitcher";

import { useState } from "react";
import { useTranslation } from "react-i18next";

type MobileNavProps = {
  onReadNowClick: () => void;
};

export default function MobileNav({ onReadNowClick }: MobileNavProps) {
  const { t } = useTranslation();
  const [menuValue, setMenuValue] = useState("");

  const isMenuOpen = menuValue === "mobile-main-menu";

  return (
    <NavigationMenu
      viewport={false}
      className="ml-auto"
      value={menuValue}
      onValueChange={setMenuValue}
    >
      <NavigationMenuList>
        <NavigationMenuItem value="mobile-main-menu">
          <NavigationMenuTrigger
            removeDownIcon={true}
            title={
              isMenuOpen
                ? t("closeMobileMenuTooltip")
                : t("openMobileMenuTooltip")
            }
            aria-label={
              isMenuOpen
                ? t("closeMobileMenuTooltip")
                : t("openMobileMenuTooltip")
            }
          >
            <EyeIcon
              size={45}
              className="absolute group-data-[state=open]:hidden"
            />
            <EyeClosedIcon
              size={45}
              className="absolute group-data-[state=closed]:hidden"
            />
          </NavigationMenuTrigger>
          <NavigationMenuContent className="absolute bg-special-dark-pink! border-none text-white! backdrop:blur-sm opacity-90 left-auto right-0 mt-5! z-50! w-44 origin-top-right shadow-[0_0_22px_8px_rgba(98,44,71,0.95)]!">
            <NavigationMenuLink href="#home">{t("home")}</NavigationMenuLink>
            <NavigationMenuLink href="#character-section">
              {t("characters")}
            </NavigationMenuLink>
            <NavigationMenuLink href="#chapter-section">
              {t("chapters")}
            </NavigationMenuLink>
            <button
              type="button"
              onClick={onReadNowClick}
              className="hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus-visible:ring-ring/50 flex w-full flex-col gap-1 rounded-sm p-2 text-left text-sm transition-all outline-none focus-visible:ring-[3px] focus-visible:outline-1"
            >
              {t("readNow")}
            </button>
            <div className="mt-1 border-t border-white/20 pt-3">
              <LanguageSwitcher className="w-full justify-center bg-pink-800/60 px-3 py-2" />
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
