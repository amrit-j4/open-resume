/**
 * @jest-environment node
 */
import resumeReducer, {
  addCustomSection,
  changeCustomSection,
  deleteCustomSection,
  initialResumeState,
  moveCustomSection,
} from "lib/redux/resumeSlice";
import type { Resume } from "lib/redux/types";

const withSections = (...headings: string[]): Resume => ({
  ...initialResumeState,
  customSections: headings.map((heading) => ({
    heading,
    descriptions: [],
    showBulletPoints: true,
  })),
});

describe("custom sections", () => {
  it("adds a section, even to a resume saved before customSections existed", () => {
    const { customSections, ...legacy } = initialResumeState;
    const state = resumeReducer(legacy as Resume, addCustomSection());
    expect(state.customSections).toEqual([
      { heading: "NEW SECTION", descriptions: [], showBulletPoints: true },
    ]);
  });

  it("changes one section's heading, bullets and bullet setting", () => {
    let state = withSections("CERTIFICATIONS", "LANGUAGES");
    state = resumeReducer(
      state,
      changeCustomSection({ idx: 1, field: "heading", value: "SPOKEN" }),
    );
    state = resumeReducer(
      state,
      changeCustomSection({
        idx: 1,
        field: "descriptions",
        value: ["English"],
      }),
    );
    state = resumeReducer(
      state,
      changeCustomSection({ idx: 1, field: "showBulletPoints", value: false }),
    );
    expect(state.customSections).toEqual([
      { heading: "CERTIFICATIONS", descriptions: [], showBulletPoints: true },
      { heading: "SPOKEN", descriptions: ["English"], showBulletPoints: false },
    ]);
  });

  it("moves sections and ignores moves past either end", () => {
    let state = withSections("A", "B", "C");
    state = resumeReducer(
      state,
      moveCustomSection({ idx: 2, direction: "up" }),
    );
    expect(state.customSections!.map((s) => s.heading)).toEqual([
      "A",
      "C",
      "B",
    ]);
    state = resumeReducer(
      state,
      moveCustomSection({ idx: 0, direction: "up" }),
    );
    state = resumeReducer(
      state,
      moveCustomSection({ idx: 2, direction: "down" }),
    );
    expect(state.customSections!.map((s) => s.heading)).toEqual([
      "A",
      "C",
      "B",
    ]);
  });

  it("deletes a section by index", () => {
    const state = resumeReducer(
      withSections("A", "B"),
      deleteCustomSection({ idx: 0 }),
    );
    expect(state.customSections!.map((s) => s.heading)).toEqual(["B"]);
  });
});
