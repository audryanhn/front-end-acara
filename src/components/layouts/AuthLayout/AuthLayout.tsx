import PageHead from "@/components/commons/PageHead";
import { ReactNode } from "react";

interface propTypes {
  title?: string;
  children: ReactNode;
}

const AuthLayout = (props: propTypes) => {
  const { title = "acara", children } = props;
  return (
    <div className="flex min-h-screen w-full items-center justify-center gap-10">
      <PageHead title={title}></PageHead>
      <section className="w-full items-center justify-center p-6">
        {children}
      </section>
    </div>
  );
};

export default AuthLayout;
