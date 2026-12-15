/**
 * @jest-environment node
 */
import resumeReducer, {
  addFeaturedSkill,
  initialResumeState,
} from "lib/redux/resumeSlice";

describe("featured skills", () => {
  it("adds an empty featured skill after the existing ones", () => {
    const state = resumeReducer(initialResumeState, addFeaturedSkill());
    expect(state.skills.featuredSkills).toHaveLength(7);
    expect(state.skills.featuredSkills[6]).toEqual({ skill: "", rating: 4 });
  });
});
