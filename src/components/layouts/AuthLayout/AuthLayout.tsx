import PageHead from "@/components/commons/PageHead";
import { Fragment, ReactNode } from "react";

interface propTypes {
  title?: string;
  children: ReactNode;
}

const AuthLayout = (props: propTypes) => {
  const { title = "acara", children } = props;
  return (
    <Fragment>
      <PageHead title={title}></PageHead>
      <section className="w-full items-center justify-center p-6">
        {children}
      </section>
    </Fragment>
  );
};

export default AuthLayout;
