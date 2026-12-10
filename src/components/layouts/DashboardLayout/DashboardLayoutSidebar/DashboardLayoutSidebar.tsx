import { cn } from "@/utils/cn";
import { Button, Link, ListBox } from "@heroui/react";
import { signOut } from "next-auth/react";
import Image from "next/image";
import { useRouter } from "next/router";
import { CiLogout } from "react-icons/ci";
import { JSX } from "react/jsx-runtime";

interface sidebarItem {
  key: string;
  label: string;
  href: string;
  icon: JSX.Element;
}

interface PropTypes {
  sidebarItems: sidebarItem[];
  isOpen: boolean;
}

const DashboardLayoutSidebar = (props: PropTypes) => {
  const { sidebarItems, isOpen } = props;

  const router = useRouter();
  return (
    <div className="relative z-50 flex h-screen w-full max-w-75 flex-col justify-between border-r border-slate-200 bg-white px-4 py-6 transition-all">
      <div>
        <div className="flex justify-center">
          <Image
            src={"/images/general/logo.svg"}
            alt="logo"
            width={180}
            height={60}
            onClick={() => router.push("/")}

            className="mb-6 w-32"
          />
        </div>
        <ListBox>
          {sidebarItems.map((item) => (
            <ListBox.Item
              key={item.key}
              className={cn("group hover:bg-default transition-colors", {
                "bg-default text-white": router.pathname.startsWith(item.href),
              })}
            >
              <Link
                href={item.href}
                className={cn(
                  "text-default gap-4 px-2 py-3 decoration-0 group-hover:text-white hover:no-underline",
                  { "text-white": router.pathname.startsWith(item.href) },
                )}
              >
                {item.icon}
                {item.label}
              </Link>
            </ListBox.Item>
          ))}
        </ListBox>
      </div>
      <div className="flex items-center p-1">
        <Button
          fullWidth

          size="lg"
          className={
            "text-default hover:bg-default-soft flex justify-start rounded-lg bg-transparent px-2 py-1.5 hover:text-white"
          }
          onClick={() => signOut()}
        >
          <CiLogout />
          Logout
        </Button>
      </div>
    </div>
  );
};

export default DashboardLayoutSidebar;
