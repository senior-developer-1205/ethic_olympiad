import { Header } from "@/components";
import { AppProps } from "next/app";
import React, { useEffect } from "react";
import "@/public/styles/globals.css";
import { ContentProvider, useContent } from "@/context/ContentContext";
import { Provider } from "react-redux";
import store from "@/redux/store";
import { useRouter } from "next/router";
import { HeaderEvent } from "@/components/Layout/HeaderEvent";

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();


  const isLoginPage = router.pathname.includes("/login") || router.pathname.includes("/register")
  const ismanagementApp = router.pathname.includes("/management")

  return (

    <Provider store={store}>
      <ContentProvider>
        {
          !isLoginPage
            ? ismanagementApp ? <Header /> : <HeaderEvent />
            : <></>
        }

        <div
          className="h-full w-full flex my-auto"
          style={{ minHeight: "calc(100vh - 72px)" }}
        >
          <Component {...pageProps} />
        </div>
      </ContentProvider>
    </Provider>
  );
}
