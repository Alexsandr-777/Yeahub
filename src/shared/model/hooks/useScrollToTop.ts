import { useEffect } from "react";

interface ScrollToTopParams {
  isReady: boolean;
  page: number;
}
export function useScrollToTop({ isReady, page }: ScrollToTopParams) {
  useEffect(() => {
    if (isReady) {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  }, [isReady, page]);
}
