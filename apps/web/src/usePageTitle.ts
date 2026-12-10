import { useEffect } from "react";
import { salon } from "./data/content";

/** The title in index.html: the home page's. */
const homeTitle = document.title;

/** The browser tab's title while this page is open ("My account | N&G Canary Wharf"); the home page's again after. */
export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = `${title} | ${salon.name}`;
    return () => {
      document.title = homeTitle;
    };
  }, [title]);
}
