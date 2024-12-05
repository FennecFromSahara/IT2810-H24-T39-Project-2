import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router-dom";
import ActorCard from "./ActorCard";
import { describe, it, expect } from "vitest";
import { Actor } from "@/lib/types";
import { ThemeProvider } from "@/components/theme-provider";

const mockActor: Actor = {
  id: 1,
  fullname: "Tom cruise",
  birthdate: "1933-07-24",
  imageurl: "https://example.com/image.png",
  Country: { name: "Germany" },
  description: "Tom Cruise is an American actor with many movies.",
  nationality: "Germany",
  movieActors: [
    {
      movie: {
        id: 1,
        title: "Mission Impossible",
        releaseYear: new Date("2000-01-01"),
      },
      movieId: 1,
      actorId: 1,
    },
  ],
};

/**
 * Tests for actorscard.
 * Checks that actors details are shown correctly, and that the image, and link to the actor-details page are created correctly.
 */

describe("ActorCard Component", () => {
  it("renders actor details correctly", () => {
    render(
      <MemoryRouter>
        <ActorCard actor={mockActor} />
      </MemoryRouter>,
    );

    // Check actors details are rendered correctly
    expect(screen.getByText("Tom cruise")).toBeInTheDocument();
    expect(screen.getByText("Born: 24.07.1933")).toBeInTheDocument();
    expect(screen.getByText("Germany")).toBeInTheDocument();

    // Check if the actor's image is rendered with correct alt text
    const image = screen.getByAltText("Tom cruise");
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("src", "https://example.com/image.png");
  });

  it("renders a clickable link to the actor's detail page", () => {
    render(
      <MemoryRouter>
        <ActorCard actor={mockActor} />
      </MemoryRouter>,
    );

    const link = screen.getByRole("link");
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "/actors/1");
  });

  it("snapshot", () => {
    const { asFragment } = render(
      <ThemeProvider defaultTheme="light">
        <MemoryRouter>
          <ActorCard actor={mockActor} />
        </MemoryRouter>
      </ThemeProvider>,
    );

    expect(asFragment()).toMatchSnapshot();
  });
});
