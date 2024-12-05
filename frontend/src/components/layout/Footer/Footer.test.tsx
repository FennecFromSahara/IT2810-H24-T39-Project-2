import { render } from "@testing-library/react";
import Footer from "./Footer";
import { ThemeProvider } from "@/components/theme-provider";

describe("Footer", () => {
  it("render footer without issues", () => {
    render(<Footer />);
  });

  it("snapshot", () => {
    const { asFragment } = render(
      <ThemeProvider defaultTheme="light">
        <Footer />
      </ThemeProvider>,
    );

    expect(asFragment()).toMatchSnapshot();
  });
});
