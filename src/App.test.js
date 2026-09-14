import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./App";

test("renders homepage title", () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  );

  const titleElement = screen.getByText(/strona wirtualnego szlaku przez sudety/i);
  expect(titleElement).toBeInTheDocument();
});
