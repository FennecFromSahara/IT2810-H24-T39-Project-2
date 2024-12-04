import { vi, MockedFunction, expect } from "vitest";
import "@testing-library/jest-dom";
import { render, screen, fireEvent } from "@testing-library/react";
import ActorSearchOptions from "./ActorSearchOptions"; // Assuming the component is in this path
import useIMDBStore from "@/lib/store/IMDBStore";
import { useCountries } from "@/hooks/useCountries";
import { ApolloError } from "@apollo/client";
import { MemoryRouter } from "react-router-dom";

vi.mock("../../../lib/store/IMDBStore", () => ({
  __esModule: true, // Ensure it works as an ES module
  default: vi.fn(), // Mock the default export of the module
}));

vi.mock("../../../lib/store/IMDBStore", () => ({
  __esModule: true,
  default: vi.fn(),
}));

global.ResizeObserver = class {
  observe() {}
  unobserve() {}
  disconnect() {}
};

vi.mock("@/hooks/useCountries", () => ({
  useCountries: vi.fn(),
}));

describe("ActorSearchOptions", () => {
  const mockSetActorSearchParameters = {
    setCountryId: vi.fn(),
    setSortBy: vi.fn(),
    setStartYear: vi.fn(),
    setEndYear: vi.fn(),
  };
  const mockResetPage = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();

    (
      useIMDBStore as unknown as MockedFunction<typeof useIMDBStore>
    ).mockReturnValue({
      actorSearchParameters: {
        countryId: null,
        sortby: "",
        startYear: 1900,
        endYear: new Date().getFullYear(),
      },
      setActorSearchParameters: mockSetActorSearchParameters,
      setActorDiscoverPagination: { resetPage: mockResetPage },
    });
  });

  it("displays loading state for countries", () => {
    (
      useCountries as unknown as MockedFunction<typeof useCountries>
    ).mockReturnValue({
      countries: [],
      loading: true,
      error: undefined,
    });

    render(<ActorSearchOptions />);

    expect(screen.getByText("Loading countries...")).toBeInTheDocument();
  });

  it("displays loading and error states for countries", () => {
    (useCountries as MockedFunction<typeof useCountries>).mockReturnValue({
      countries: [],
      loading: true,
      error: undefined,
    });

    render(
      <MemoryRouter>
        <ActorSearchOptions />
      </MemoryRouter>,
    );
    expect(screen.getByText("Loading countries...")).toBeInTheDocument();

    vi.clearAllMocks();

    (useCountries as MockedFunction<typeof useCountries>).mockReturnValue({
      countries: [],
      loading: false,
      error: new ApolloError({ errorMessage: "Failed to load countries" }),
    });

    render(
      <MemoryRouter>
        <ActorSearchOptions />
      </MemoryRouter>,
    );
    expect(screen.getByText("Error loading countries")).toBeInTheDocument();
  });

  it("displays error state for countries", () => {
    (
      useCountries as unknown as MockedFunction<typeof useCountries>
    ).mockReturnValue({
      countries: [],
      loading: false,
      error: new ApolloError({ errorMessage: "Error loading countries" }),
    });

    render(<ActorSearchOptions />);

    expect(screen.getByText("Error loading countries")).toBeInTheDocument();
  });

  it("displays Year Range slider", () => {
    render(<ActorSearchOptions />);

    // Check that the slider is rendered and the correct range values are displayed
    expect(screen.getByText("Year Range")).toBeInTheDocument();
    const yearRange = screen.getByText("1900").nextElementSibling; // the slider
    expect(yearRange).toBeInTheDocument();
  });

  it("resets filters when the reset button is clicked", () => {
    render(<ActorSearchOptions />);

    const resetButton = screen.getByText("Reset");
    fireEvent.click(resetButton);

    expect(mockSetActorSearchParameters.setCountryId).toHaveBeenCalledWith(
      null,
    );
    expect(mockSetActorSearchParameters.setSortBy).toHaveBeenCalledWith("");
    expect(mockSetActorSearchParameters.setStartYear).toHaveBeenCalledWith(
      1900,
    );
    expect(mockSetActorSearchParameters.setEndYear).toHaveBeenCalledWith(
      new Date().getFullYear(),
    );
    expect(mockResetPage).toHaveBeenCalled();
  });
});
