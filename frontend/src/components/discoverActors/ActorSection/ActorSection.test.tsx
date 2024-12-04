import { render, screen, waitFor } from "@testing-library/react";
import { vi, MockedFunction, expect } from "vitest";
import ActorSection from "./ActorSection";
import "@testing-library/jest-dom";
import { useActors } from "@/hooks/useActors";
import useIMDBStore, { IMDBStore } from "../../../lib/store/IMDBStore";
import { MemoryRouter } from "react-router-dom";
import { ApolloError } from "@apollo/client";
import { Actor } from "@/lib/types";

// Mocking dependencies
vi.mock("@/hooks/useActors", () => ({
  __esModule: true,
  useActors: vi.fn(),
}));

vi.mock("../../../lib/store/IMDBStore", () => ({
  __esModule: true,
  default: vi.fn(),
}));

const mockSetActorDiscoverPagination = vi.fn();

const mockStore = {
  actorSearchParameters: {
    name: "",
    countryId: null,
    startYear: null,
    endYear: null,
    sortby: "",
  },
  actorDiscoverPagination: { currentPage: 1 },
  setActorDiscoverPagination: mockSetActorDiscoverPagination,
};

/**
 * Tests for ActorSection component.
 * Tests that the component displays loading, error, no actors found, and actors correctly.
 */

describe("ActorSection Component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    (useIMDBStore as jest.MockedFunction<typeof useIMDBStore>).mockReturnValue(
      mockStore as unknown as IMDBStore,
    );
  });

  it("displays loading state", () => {
    (useActors as MockedFunction<typeof useActors>).mockReturnValue({
      loading: true,
      actors: [],
      total: 0,
      error: undefined,
    });

    render(
      <MemoryRouter>
        <ActorSection />
      </MemoryRouter>,
    );

    expect(screen.getByText("Loading actors...")).toBeInTheDocument();
  });

  it("displays error state", () => {
    const error = new Error("Failed to fetch actors");
    (useActors as MockedFunction<typeof useActors>).mockReturnValue({
      loading: false,
      actors: [],
      total: 0,
      error: new ApolloError({ errorMessage: "Failed to fetch actors" }),
    });

    render(
      <MemoryRouter>
        <ActorSection />
      </MemoryRouter>,
    );

    expect(
      screen.getByText(`Error loading actors: ${error.message}`),
    ).toBeInTheDocument();
  });

  it("displays no actors found message", () => {
    (useActors as MockedFunction<typeof useActors>).mockReturnValue({
      loading: false,
      actors: [],
      total: 0,
      error: undefined,
    });

    render(
      <MemoryRouter>
        <ActorSection />
      </MemoryRouter>,
    );

    expect(
      screen.getByText(
        "No actors found with the current filters. Please try different options.",
      ),
    ).toBeInTheDocument();
  });

  it("displays actors correctly", async () => {
    const mockActors: Actor[] = [
      {
        id: 1,
        fullname: "Actor One",
        imageurl: "actor-one.jpg",
        birthdate: "1990-01-01",
        description: "Actor One is an actor",
        Country: { name: "Germany" },
        nationality: "Germany",
      },
      {
        id: 2,
        fullname: "Actor Two",
        imageurl: "actor-two.jpg",
        birthdate: "1990-01-01",
        description: "Actor Two is an actor",
        Country: { name: "Germany" },
        nationality: "Germany",
      },
    ];
    (useActors as MockedFunction<typeof useActors>).mockReturnValue({
      loading: false,
      actors: mockActors,
      total: 2,
      error: undefined,
    });

    render(
      <MemoryRouter>
        <ActorSection />
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(screen.getByText("2 results")).toBeInTheDocument();
    });

    mockActors.forEach((actor) => {
      expect(screen.getByText(actor.fullname)).toBeInTheDocument();
    });
  });

  it("renders pagination with correct props", async () => {
    const mockActors: Actor[] = [
      {
        id: 1,
        fullname: "Actor One",
        imageurl: "actor-one.jpg",
        birthdate: "1990-01-01",
        description: "Actor One is an actor",
        Country: { name: "Germany" },
        nationality: "Germany",
      },
      {
        id: 2,
        fullname: "Actor Two",
        imageurl: "actor-two.jpg",
        birthdate: "1990-01-01",
        description: "Actor Two is an actor",
        Country: { name: "Germany" },
        nationality: "Germany",
      },
    ];

    (useActors as MockedFunction<typeof useActors>).mockReturnValue({
      loading: false,
      actors: mockActors,
      total: 2,
      error: undefined,
    });

    render(
      <MemoryRouter>
        <ActorSection />
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(screen.getByText("2 results")).toBeInTheDocument();
      expect(screen.getByRole("navigation")).toBeInTheDocument();
    });

    // Check if pagination component renders and contains the "Next" button
    const nextButton = screen.getByText("Next");
    expect(nextButton).toBeInTheDocument();
  });
});
