import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "./App";

describe("App Component", () => {
  test("renders the app with SearchBar and RecipeGrid", () => {
    render(<App />);

    expect(
      screen.getByPlaceholderText("Search recipes by name or cuisine...")
    ).toBeInTheDocument();
    expect(screen.getByText("Recipe Finder")).toBeInTheDocument();
  });

  test("filters recipes based on search input", () => {
    render(<App />);

    const input = screen.getByPlaceholderText(
      "Search recipes by name or cuisine..."
    );
    fireEvent.change(input, { target: { value: "Spaghetti" } });
    fireEvent.keyPress(input, { key: "Enter", code: "Enter" });

    expect(screen.getByText("Spaghetti Carbonara")).toBeInTheDocument();
    expect(screen.queryByText("Chicken Tikka Masala")).not.toBeInTheDocument();
  });

  test("displays all recipes when search input is cleared", () => {
    render(<App />);

    const input = screen.getByPlaceholderText(
      "Search recipes by name or cuisine..."
    );
    fireEvent.change(input, { target: { value: "Spaghetti" } });
    fireEvent.keyPress(input, { key: "Enter", code: "Enter" });

    fireEvent.change(input, { target: { value: "" } });
    fireEvent.keyPress(input, { key: "Enter", code: "Enter" });

    expect(screen.getByText("Spaghetti Carbonara")).toBeInTheDocument();
    expect(screen.getByText("Chicken Tikka Masala")).toBeInTheDocument();
  });
});
