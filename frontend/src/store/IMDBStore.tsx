import { create } from "zustand";

interface IMDBStore {
  searchParameters: SearchParameterState;
  setSearchParameters: {
    setTitle: (title: string) => void;
    setYear: (year: string) => void;
    setGenre: (genres: string) => void;
    setSortBy: (sortby: string) => void;
  };
  discoverPagination: {
    currentPage: number;
  };
  setDiscoverPagination: {
    nextPage: () => void;
    prevPage: () => void;
  };
}

interface SearchParameterState {
  title: string;
  year: string;
  genre: string;
  sortby: string;
}

const useIMDBStore = create<IMDBStore>()((set) => ({
  searchParameters: {
    title: "",
    year: "",
    genre: "",
    sortby: "",
  },
  setSearchParameters: {
    setTitle: (title: string) =>
      set((state) => ({
        searchParameters: { ...state.searchParameters, title },
      })),
    setYear: (year: string) =>
      set((state) => ({
        searchParameters: { ...state.searchParameters, year },
      })),
    setGenre: (genre: string) =>
      set((state) => ({
        searchParameters: { ...state.searchParameters, genre },
      })),
    setSortBy: (sortby: string) =>
      set((state) => ({
        searchParameters: { ...state.searchParameters, sortby },
      })),
  },
  discoverPagination: {
    currentPage: 1,
  },
  setDiscoverPagination: {
    nextPage: () =>
      set((state) => ({
        discoverPagination: {
          currentPage:
            state.discoverPagination.currentPage == 2
              ? 2
              : state.discoverPagination.currentPage + 1,
        },
      })),
    prevPage: () =>
      set((state) => ({
        discoverPagination: {
          currentPage:
            state.discoverPagination.currentPage == 1
              ? 1
              : state.discoverPagination.currentPage - 1,
        },
      })),
  },
}));

/**
 * maybe change to persist later?
 const useIMDBStore = create<IMDBStore>()(
  persist(
    (set) => ({
      searchParameters: {
        title: "",
        year: "",
        genre: "",
        sortby: "",
      },
      setSearchParameters: {
        setTitle: (title: string) =>
          set((state) => ({
            searchParameters: { ...state.searchParameters, title },
          })),
        setYear: (year: string) =>
          set((state) => ({
            searchParameters: { ...state.searchParameters, year },
          })),
        setGenre: (genre: string) =>
          set((state) => ({
            searchParameters: { ...state.searchParameters, genre },
          })),
        setSortBy: (sortby: string) =>
          set((state) => ({
            searchParameters: { ...state.searchParameters, sortby },
          })),
      },
    }),

    {
      name: "imdb-store",
    },
  ),
);
 */

export default useIMDBStore;
