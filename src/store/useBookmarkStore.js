import { create } from "zustand";
import { persist } from "zustand/middleware";

const useBookmarkstore = create(
  persist((set) => ({
    bookmarks: [],
    tooglebookmark: (courseId) => {
      set((state) => ({
        bookmarks: state.bookmarks.includes(courseId)
          ? state.bookmarks.filter((id) => id !== courseId)
          : [...state.bookmarks, courseId],
      }));
    },
  }),
  {
    name: "skillforge-bookmarks",
  }),
);

export default useBookmarkstore;
