import { create } from "zustand";
import { persist } from "zustand/middleware";

interface IMDBStore {
  userInfo: UserInfoState;
  setUserInfo: {
    setUsername: (username: string) => void;
    setToken: (token: string) => void;
  };
  searchParameters: SearchParameterState;
  setSearchParameters: {
    setTitle: (title: string) => void;
    setStartYear: (startYear: number) => void;
    setEndYear: (endYear: number) => void;
    setGenres: (genres: string[]) => void;
    toggleGenre: (genre: string) => void;
    setSortBy: (sortby: string) => void;
    setName: (name: string) => void;
  };
  discoverPagination: {
    currentPage: number;
  };
  setDiscoverPagination: {
    nextPage: () => void;
    prevPage: () => void;
    resetPage: () => void;
    setPage: (page: number) => void;
  };
  watchlistPagination: {
    currentPage: number;
  };
  setWatchlistPagination: {
    nextPage: () => void;
    prevPage: () => void;
    resetPage: () => void;
    setPage: (page: number) => void;
  };
  actorDiscoverPagination: {
    currentPage: number;
  };
  setActorDiscoverPagination: {
    nextPage: () => void;
    prevPage: () => void;
  };
}

interface SearchParameterState {
  title: string;
  startYear: number;
  endYear: number;
  genres: string[];
  sortby: string;
  name: string;
}

interface UserInfoState {
  username: string;
  token: string;
}

const useIMDBStore = create<IMDBStore>()(
  persist(
    (set) => ({
      userInfo: {
        username: "",
        token: "",
      },

      setUserInfo: {
        setUsername: (username: string) =>
          set((state) => ({
            userInfo: { ...state.userInfo, username },
          })),
        setToken: (token: string) =>
          set((state) => ({
            userInfo: { ...state.userInfo, token },
          })),
      },
      searchParameters: {
        title: "",
        startYear: 1900,
        endYear: new Date().getFullYear(),
        genres: [],
        sortby: "",
        name: "",
      },
      setSearchParameters: {
        setTitle: (title: string) =>
          set((state) => ({
            searchParameters: { ...state.searchParameters, title },
          })),
        setStartYear: (startYear: number) =>
          set((state) => ({
            searchParameters: { ...state.searchParameters, startYear },
          })),
        setEndYear: (endYear: number) =>
          set((state) => ({
            searchParameters: { ...state.searchParameters, endYear },
          })),
        setGenres: (genres: string[]) =>
          set((state) => ({
            searchParameters: { ...state.searchParameters, genres },
          })),
        toggleGenre: (
          genre: string, // Add or remove a genre
        ) =>
          set((state) => {
            const genreList = state.searchParameters.genres;
            const updatedGenres = genreList.includes(genre)
              ? genreList.filter((g) => g !== genre) // Remove if exists
              : [...genreList, genre]; // Add if does not exist
            return {
              searchParameters: {
                ...state.searchParameters,
                genres: updatedGenres,
              },
            };
          }),
        setSortBy: (sortby: string) =>
          set((state) => ({
            searchParameters: { ...state.searchParameters, sortby },
          })),
        setName: (name: string) =>
          set((state) => ({
            searchParameters: { ...state.searchParameters, name },
          })),
      },

      discoverPagination: {
        currentPage: 1,
      },
      setDiscoverPagination: {
        nextPage: () =>
          set((state) => ({
            discoverPagination: {
              currentPage: state.discoverPagination.currentPage + 1,
            },
          })),
        prevPage: () =>
          set((state) => ({
            discoverPagination: {
              currentPage:
                state.discoverPagination.currentPage > 1
                  ? state.discoverPagination.currentPage - 1
                  : 1,
            },
          })),
        resetPage: () =>
          set(() => ({
            discoverPagination: { currentPage: 1 },
          })),
        setPage: (page: number) =>
          set(() => ({
            discoverPagination: { currentPage: page },
          })),
      },
      watchlistPagination: {
        currentPage: 1,
      },
      setWatchlistPagination: {
        nextPage: () =>
          set((state) => ({
            watchlistPagination: {
              currentPage: state.watchlistPagination.currentPage + 1,
            },
          })),
        prevPage: () =>
          set((state) => ({
            watchlistPagination: {
              currentPage:
                state.watchlistPagination.currentPage > 1
                  ? state.watchlistPagination.currentPage - 1
                  : 1,
            },
          })),
        resetPage: () =>
          set(() => ({
            watchlistPagination: { currentPage: 1 },
          })),
        setPage: (page: number) =>
          set(() => ({
            watchlistPagination: { currentPage: page },
          })),
      },
      actorDiscoverPagination: {
        currentPage: 1,
      },
      setActorDiscoverPagination: {
        nextPage: () =>
          set((state) => ({
            actorDiscoverPagination: {
              currentPage:
                state.actorDiscoverPagination.currentPage === 2
                  ? 2
                  : state.actorDiscoverPagination.currentPage + 1,
            },
          })),
        prevPage: () =>
          set((state) => ({
            actorDiscoverPagination: {
              currentPage:
                state.actorDiscoverPagination.currentPage === 1
                  ? 1
                  : state.actorDiscoverPagination.currentPage - 1,
            },
          })),
      },
    }),
    {
      name: "imdb-store",
      partialize: (state) => ({
        userInfo: state.userInfo,
      }),
    },
  ),
);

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
