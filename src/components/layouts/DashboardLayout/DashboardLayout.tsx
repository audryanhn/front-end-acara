import PageHead from "@/components/commons/PageHead";
import { ReactNode, useState } from "react";
import { SIDEBAR_ADMIN, SIDEBAR_MEMBER } from "./DashboardLayout.constants";
import DashboardLayoutSidebar from "./DashboardLayoutSidebar";

interface propTypes {
  children: ReactNode;
  title?: string;
  type?: string;
}

const DashboardLayout = (props: propTypes) => {
  const { children, title = "Acara | Dashboard", type = "member" } = props;
  const [open, setOpen] = useState(false);

  return (
    <>
      <PageHead title={title} />
      <div className="3xl:container flex max-w-3xl">
        <DashboardLayoutSidebar
          sidebarItems={type === "admin" ? SIDEBAR_ADMIN : SIDEBAR_MEMBER}
          isOpen={open}
        />
        <div className="h-screen w-full overflow-y-auto p-8">{children}</div>
      </div>
    </>
  );
};

export default DashboardLayout;
