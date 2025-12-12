import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import BookingForm from "./BookingForm";

describe("BookingForm Component", () => {
  const mockAvailableTimes = ["17:00", "18:00", "19:00", "20:00"];
  const mockDispatch = vi.fn();
  const mockSubmitForm = vi.fn();

  it("renders the Choose Date label", () => {
    render(
      <BookingForm
        availableTimes={mockAvailableTimes}
        dispatch={mockDispatch}
        submitForm={mockSubmitForm}
      />
    );
    const labelElement = screen.getByText("Choose Date *");
    expect(labelElement).toBeInTheDocument();
  });

  it("renders the Choose Time label", () => {
    render(
      <BookingForm
        availableTimes={mockAvailableTimes}
        dispatch={mockDispatch}
        submitForm={mockSubmitForm}
      />
    );
    const labelElement = screen.getByText("Choose Time *");
    expect(labelElement).toBeInTheDocument();
  });

  it("renders the Number of Guests label", () => {
    render(
      <BookingForm
        availableTimes={mockAvailableTimes}
        dispatch={mockDispatch}
        submitForm={mockSubmitForm}
      />
    );
    const labelElement = screen.getByText("Number of Guests *");
    expect(labelElement).toBeInTheDocument();
  });

  it("renders the Occasion label", () => {
    render(
      <BookingForm
        availableTimes={mockAvailableTimes}
        dispatch={mockDispatch}
        submitForm={mockSubmitForm}
      />
    );
    const labelElement = screen.getByText("Occasion *");
    expect(labelElement).toBeInTheDocument();
  });

  it("renders all available times as options", () => {
    render(
      <BookingForm
        availableTimes={mockAvailableTimes}
        dispatch={mockDispatch}
        submitForm={mockSubmitForm}
      />
    );
    
    mockAvailableTimes.forEach((time) => {
      const option = screen.getByRole("option", { name: time });
      expect(option).toBeInTheDocument();
    });
  });

  it("has submit button disabled when form is invalid", () => {
    render(
      <BookingForm
        availableTimes={mockAvailableTimes}
        dispatch={mockDispatch}
        submitForm={mockSubmitForm}
      />
    );
    
    const submitButton = screen.getByRole("button", { name: /make your reservation/i });
    expect(submitButton).toBeDisabled();
  });
});
