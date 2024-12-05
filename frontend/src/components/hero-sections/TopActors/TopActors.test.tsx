import { render, screen } from "@testing-library/react";
import { vi, MockedFunction } from "vitest";
import "@testing-library/jest-dom";
import TopActors from "@/components/hero-sections/TopActors/TopActors";
import { useActors } from "@/hooks/useActors";
import useResponsiveLimit from "@/hooks/useResponsiveLimit";
import { Actor } from "@/lib/types";
import { ApolloError } from "@apollo/client";

vi.mock("@/components/cards/ActorCard/ActorCard", () => ({
  default: vi.fn(() => <div>ActorCard</div>),
}));

vi.mock("@/hooks/useActors");
vi.mock("@/hooks/useResponsiveLimit");

describe("TopActors", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders loading state", async () => {
    (useActors as MockedFunction<typeof useActors>).mockReturnValue({
      actors: [],
      total: 0,
      loading: true,
      error: undefined,
    });

    render(<TopActors />);

    expect(screen.getByTestId("top-actors-loading")).toBeInTheDocument();
  });

  it("renders error message when there's an error", async () => {
    (useActors as MockedFunction<typeof useActors>).mockReturnValue({
      actors: [],
      total: 0,
      loading: false,
      error: new ApolloError({ errorMessage: "VERY bad error" }),
    });

    render(<TopActors />);

    expect(screen.getByTestId("top-actors-error")).toHaveTextContent(
      "Error loading actors.",
    );
  });

  it("displays the top actors list", async () => {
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
      actors: mockActors,
      total: mockActors.length,
      loading: false,
      error: undefined,
    });

    (
      useResponsiveLimit as MockedFunction<typeof useResponsiveLimit>
    ).mockReturnValue(10);

    render(<TopActors />);

    const actorCards = screen.getAllByText("ActorCard");
    expect(actorCards).toHaveLength(mockActors.length);
  });

  it("displays the correct title", async () => {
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
      actors: mockActors,
      total: mockActors.length,
      loading: false,
      error: undefined,
    });

    (
      useResponsiveLimit as MockedFunction<typeof useResponsiveLimit>
    ).mockReturnValue(10);

    render(<TopActors />);

    expect(screen.getByText("Top Actors")).toBeInTheDocument();
  });
});
