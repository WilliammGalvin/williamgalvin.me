"use client";

import { useCallback, useEffect, useState } from "react";

const useNav = (links: string[]) => {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [lastSelectedIndex, setLastSelectedIndex] = useState<number>(0);

  const selectIndex = useCallback(
    (index: number) => {
      if (index < 0 || index >= links.length) return;

      setLastSelectedIndex(selectedIndex);
      setSelectedIndex(index);
    },
    [links.length, selectedIndex],
  );

  useEffect(() => {
    const syncFromHash = () => {
      const slug = window.location.hash.replace(/^#/, "").toLowerCase();
      if (!slug) return;

      const index = links.findIndex(
        (link) => link.toLowerCase() === slug.toLowerCase(),
      );
      if (index >= 0) selectIndex(index);
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    window.addEventListener("popstate", syncFromHash);

    return () => {
      window.removeEventListener("hashchange", syncFromHash);
      window.removeEventListener("popstate", syncFromHash);
    };
  }, [links, selectIndex]);

  const changeLinkByIndex = (index: number) => {
    selectIndex(index);

    const slug = links[index]?.toLowerCase();
    if (slug && window.location.hash !== `#${slug}`) {
      window.history.pushState(null, "", `#${slug}`);
    }
  };

  const changeLinkByTitle = (title: string) => {
    const titleIndex: number = links.findIndex(
      (link) => link.toLowerCase() === title.toLowerCase(),
    );

    if (titleIndex < 0) {
      console.error(`Title '${title}' not found in links.`);
      return -1;
    }

    changeLinkByIndex(titleIndex);
  };

  const getCurrentLinkIndex = (): number => {
    return selectedIndex;
  };

  const getLastSelectedIndex = (): number => {
    return lastSelectedIndex;
  };

  const isSelected = (index: number): boolean => {
    return index === selectedIndex;
  };

  return {
    changeLinkByIndex,
    changeLinkByTitle,
    getCurrentLinkIndex,
    getLastSelectedIndex,
    isSelected,
  };
};

export default useNav;
