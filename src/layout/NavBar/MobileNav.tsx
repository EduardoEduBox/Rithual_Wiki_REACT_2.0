import { EyeIcon, EyeClosedIcon } from "@phosphor-icons/react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "../../shared/components/ui/navigation-menu";
import LanguageSwitcher from "./LanguageSwitcher";

import { useTranslation } from "react-i18next";

export default function MobileNav() {
  const { t } = useTranslation();

  return (
    <NavigationMenu viewport={false} className="ml-auto">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger removeDownIcon={true}>
            <EyeIcon
              size={45}
              className="absolute group-data-[state=open]:hidden"
            />
            <EyeClosedIcon
              size={45}
              className="absolute group-data-[state=closed]:hidden"
            />
          </NavigationMenuTrigger>
          <NavigationMenuContent className="absolute left-auto right-0 mt-5! z-50! w-40 origin-top-right">
            <NavigationMenuLink>Link</NavigationMenuLink>
            <NavigationMenuLink>Link</NavigationMenuLink>
            <NavigationMenuLink>Link</NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
