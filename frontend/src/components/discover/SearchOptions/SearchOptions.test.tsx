import { render, screen, fireEvent } from "@testing-library/react";
import { vi, MockedFunction } from "vitest";
import SearchOptions from "./SearchOptions";
import "@testing-library/jest-dom";
import useIMDBStore, { IMDBStore } from "../../../lib/store/IMDBStore";
import { useGenres } from "@/hooks/useGenres";
import { ApolloError } from "@apollo/client";
import { MemoryRouter } from "react-router-dom";

vi.mock("../../../lib/store/IMDBStore", () => ({
  __esModule: true,
  default: vi.fn(),
}));

vi.mock("@/hooks/useGenres", () => ({
  useGenres: vi.fn(),
}));

global.ResizeObserver = class {
  observe() {}
  unobserve() {}
  disconnect() {}
};

const mockSetSearchParameters = {
  setGenres: vi.fn(),
  toggleGenre: vi.fn(),
  setSortBy: vi.fn(),
  setStartYear: vi.fn(),
  setEndYear: vi.fn(),
};
const mockSetDiscoverPagination = {
  resetPage: vi.fn(),
};
const mockStore = {
  searchParameters: {
    genres: [],
    sortby: "",
    startYear: 2000,
    endYear: 2023,
  },
  setSearchParameters: mockSetSearchParameters,
  setDiscoverPagination: mockSetDiscoverPagination,
};

/**
 * Tests for SearchOptions component.
 * Tests that the component renders all main UI elements correctly.
 * Tests that the loading and error states for genres are displayed correctly.
 * Tests that all filters are reset when the reset button is clicked.
 */
describe("SearchOptions Component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    (
      useIMDBStore as unknown as MockedFunction<typeof useIMDBStore>
    ).mockReturnValue(mockStore as unknown as IMDBStore);
  });

  it("renders all main UI elements", () => {
    (useGenres as MockedFunction<typeof useGenres>).mockReturnValue({
      genres: [
        { id: "1", name: "Action" },
        { id: "2", name: "Comedy" },
      ],
      loading: false,
      error: undefined,
    });

    render(
      <MemoryRouter>
        <SearchOptions />
      </MemoryRouter>,
    );

    expect(screen.getByText("Year Range")).toBeInTheDocument();
    expect(screen.getByText("Genres")).toBeInTheDocument();
    expect(screen.getByText("Sort by")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Reset" })).toBeInTheDocument();
  });

  it("displays loading and error states for genres", () => {
    (useGenres as MockedFunction<typeof useGenres>).mockReturnValue({
      genres: [],
      loading: true,
      error: undefined,
    });

    render(
      <MemoryRouter>
        <SearchOptions />
      </MemoryRouter>,
    );
    expect(screen.getByText("Loading genres...")).toBeInTheDocument();

    vi.clearAllMocks();

    (useGenres as MockedFunction<typeof useGenres>).mockReturnValue({
      genres: [],
      loading: false,
      error: new ApolloError({ errorMessage: "Failed to load genres" }),
    });

    render(
      <MemoryRouter>
        <SearchOptions />
      </MemoryRouter>,
    );
    expect(screen.getByText("Error loading genres")).toBeInTheDocument();
  });

  it("handles genre selection correctly", () => {
    (useGenres as MockedFunction<typeof useGenres>).mockReturnValue({
      genres: [
        { id: "1", name: "Action" },
        { id: "2", name: "Comedy" },
      ],
      loading: false,
      error: undefined,
    });

    render(
      <MemoryRouter>
        <SearchOptions />
      </MemoryRouter>,
    );

    const actionCheckbox = screen.getByLabelText("Action");
    fireEvent.click(actionCheckbox);

    expect(mockSetSearchParameters.toggleGenre).toHaveBeenCalledWith("Action");
    expect(mockSetDiscoverPagination.resetPage).toHaveBeenCalled();
  });

  it("resets all filters when the reset button is clicked", () => {
    render(
      <MemoryRouter>
        <SearchOptions />
      </MemoryRouter>,
    );

    const resetButton = screen.getByRole("button", { name: "Reset" });
    fireEvent.click(resetButton);

    expect(mockSetSearchParameters.setStartYear).toHaveBeenCalledWith(1900);
    expect(mockSetSearchParameters.setEndYear).toHaveBeenCalledWith(
      new Date().getFullYear(),
    );
    expect(mockSetSearchParameters.setGenres).toHaveBeenCalledWith([]);
    expect(mockSetSearchParameters.setSortBy).toHaveBeenCalledWith("");
    expect(mockSetDiscoverPagination.resetPage).toHaveBeenCalled();
  });
});
