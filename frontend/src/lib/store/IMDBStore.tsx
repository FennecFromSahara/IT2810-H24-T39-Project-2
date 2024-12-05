import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface IMDBStore {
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
    setBirthdate: (birthdate: string) => void;
    setNationality: (nationality: string) => void;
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
  actorSearchParameters: ActorSearchParameterState;
  setActorSearchParameters: {
    setName: (name: string) => void;
    setStartYear: (startYear: number) => void;
    setEndYear: (endYear: number) => void;
    setSortBy: (sortby: string) => void;
    setCountryId: (countryId: string | null) => void;
  };
  actorDiscoverPagination: {
    currentPage: number;
  };
  setActorDiscoverPagination: {
    nextPage: () => void;
    prevPage: () => void;
    resetPage: () => void;
    setPage: (page: number) => void;
  };
}

interface SearchParameterState {
  title: string;
  startYear: number;
  endYear: number;
  genres: string[];
  sortby: string;
  name: string;
  birthdateRange: string;
  nationality: string;
}

interface ActorSearchParameterState {
  name: string;
  startYear: number;
  endYear: number;
  sortby: string;
  countryId: string | null;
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
        birthdateRange: "any",
        nationality: "any",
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
        setBirthdate: (birthdateRange: string) =>
          set((state) => ({
            searchParameters: {
              ...state.searchParameters,
              birthdateRange,
            },
          })),
        setNationality: (nationality: string) =>
          set((state) => ({
            searchParameters: {
              ...state.searchParameters,
              nationality,
            },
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
      actorSearchParameters: {
        name: "",
        startYear: 1900,
        endYear: new Date().getFullYear(),
        sortby: "",
        countryId: null,
      },
      setActorSearchParameters: {
        setName: (name: string) =>
          set((state) => ({
            actorSearchParameters: { ...state.actorSearchParameters, name },
          })),
        setStartYear: (startYear: number) =>
          set((state) => ({
            actorSearchParameters: {
              ...state.actorSearchParameters,
              startYear,
            },
          })),
        setEndYear: (endYear: number) =>
          set((state) => ({
            actorSearchParameters: {
              ...state.actorSearchParameters,
              endYear,
            },
          })),
        setSortBy: (sortby: string) =>
          set((state) => ({
            actorSearchParameters: {
              ...state.actorSearchParameters,
              sortby,
            },
          })),
        setCountryId: (countryId: string | null) =>
          set((state) => ({
            actorSearchParameters: {
              ...state.actorSearchParameters,
              countryId,
            },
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
              currentPage: state.actorDiscoverPagination.currentPage + 1,
            },
          })),
        prevPage: () =>
          set((state) => ({
            actorDiscoverPagination: {
              currentPage:
                state.actorDiscoverPagination.currentPage > 1
                  ? state.actorDiscoverPagination.currentPage - 1
                  : 1,
            },
          })),
        resetPage: () =>
          set(() => ({
            actorDiscoverPagination: { currentPage: 1 },
          })),
        setPage: (page: number) =>
          set(() => ({
            actorDiscoverPagination: { currentPage: page },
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

export default useIMDBStore;
