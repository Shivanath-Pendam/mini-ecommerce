import { useEffect, useRef } from 'react';

interface UseInfiniteScrollProps {
  onLoadMore: () => void;
  hasMore: boolean;
  isLoading: boolean;
  threshold?: number;
}

export const useInfiniteScroll = ({
  onLoadMore,
  hasMore,
  isLoading,
  threshold = 0.1,
}: UseInfiniteScrollProps) => {
  const observerTarget = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observerElement = observerTarget.current;
    if (!observerElement) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !isLoading) {
          onLoadMore();
        }
      },
      { threshold }
    );

    observer.observe(observerElement);

    return () => {
      observer.unobserve(observerElement);
      observer.disconnect();
    };
  }, [onLoadMore, hasMore, isLoading, threshold]);

  return { observerTarget };
};
