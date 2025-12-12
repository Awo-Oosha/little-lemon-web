import { describe, it, expect } from "vitest";
import { initializeTimes, updateTimes } from "./Main";

describe("Main Component Functions", () => {
  describe("initializeTimes", () => {
    it("returns a non-empty array of available times", () => {
      const times = initializeTimes();
      expect(Array.isArray(times)).toBe(true);
      expect(times.length).toBeGreaterThan(0);
    });

    it("returns times in correct format (HH:MM)", () => {
      const times = initializeTimes();
      times.forEach((time) => {
        expect(time).toMatch(/^\d{1,2}:\d{2}$/);
      });
    });
  });

  describe("updateTimes", () => {
    it("returns a non-empty array when given a valid date", () => {
      const action = {
        type: "UPDATE_TIMES",
        date: "2024-12-25",
      };
      const newTimes = updateTimes([], action);
      expect(Array.isArray(newTimes)).toBe(true);
      expect(newTimes.length).toBeGreaterThan(0);
    });

    it("returns different times for different dates", () => {
      const action1 = {
        type: "UPDATE_TIMES",
        date: "2024-12-25",
      };
      const action2 = {
        type: "UPDATE_TIMES",
        date: "2024-12-26",
      };
      
      const times1 = updateTimes([], action1);
      const times2 = updateTimes([], action2);
      
      // Times should be different for different dates (seeded random)
      expect(times1).not.toEqual(times2);
    });

    it("returns the same state for unknown action type", () => {
      const currentState = ["17:00", "18:00"];
      const action = {
        type: "UNKNOWN_ACTION",
      };
      
      const newState = updateTimes(currentState, action);
      expect(newState).toEqual(currentState);
    });

    it("returns times in correct format (HH:MM)", () => {
      const action = {
        type: "UPDATE_TIMES",
        date: "2024-12-25",
      };
      const times = updateTimes([], action);
      times.forEach((time) => {
        expect(time).toMatch(/^\d{1,2}:\d{2}$/);
      });
    });
  });
});
