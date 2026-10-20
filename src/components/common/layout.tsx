import { PropsWithChildren } from "react";
import { Footer } from "./footer";
import { Header } from "./header";

export interface LayoutProps extends PropsWithChildren {}

export default function Layout(props: LayoutProps) {
  const { children } = props;

  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}
