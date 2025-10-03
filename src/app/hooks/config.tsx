import { SvgIcon, SvgIconProps } from "@mui/material";
import { ReactElement, ReactNode, useMemo } from "react";
import Settings from "../icons/untitled-ui/duocolor/settings";
import Loyalty from "../icons/untitled-ui/duocolor/loyalty";
import { paths } from "../paths";
import { Clock, Package, Pen, Plus } from "lucide-react";

interface MenuItem {
  title: string;
  value: string;
  path: string;
  icon?: ReactElement<SvgIconProps>;
  items?: MenuItem[];
}

interface MenuSection {
  subheader?: string | ReactNode;
  items: MenuItem[];
}

export const useSections = (): MenuSection[] => {
  return useMemo(() => {
    const sections = [
      {
        subheader: "DASHBOARD",
        items: [
          {
            title: "Appointments",
            value: "appointments",
            path: paths.admin.index,
            icon: (
              <SvgIcon fontSize="small">
                <Clock />
              </SvgIcon>
            ),
          },
          {
            title: "Packages",
            value: "packages",
            path: paths.admin.packages,
            icon: (
              <SvgIcon fontSize="small">
                <Package />
              </SvgIcon>
            ),
          },
          {
            title: "Add-ons",
            value: "add-ons",
            path: paths.admin.addOns,
            icon: (
              <SvgIcon fontSize="small">
                <Plus />
              </SvgIcon>
            ),
          },
          {
            title: "Loyalty",
            value: "loyalty",
            path: paths.admin.loyalty,
            icon: (
              <SvgIcon fontSize="small">
                <Loyalty />
              </SvgIcon>
            ),
          },
          {
            title: "Blog",
            value: "blog",
            path: paths.admin.blog,
            icon: (
              <SvgIcon fontSize="small">
                <Pen />
              </SvgIcon>
            ),
          },
          {
            title: "Account",
            value: "account",
            path: paths.admin.account,
            icon: (
              <SvgIcon fontSize="small">
                <Settings />
              </SvgIcon>
            ),
          },
        ],
      },
    ];

    return sections;
  }, []);
};
