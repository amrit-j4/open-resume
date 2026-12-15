import { View } from "@react-pdf/renderer";
import {
  ResumePDFSection,
  ResumePDFBulletList,
  ResumeFeaturedSkill,
} from "components/Resume/ResumePDF/common";
import { styles, spacing } from "components/Resume/ResumePDF/styles";
import type { ResumeSkills } from "lib/redux/types";

export const ResumePDFSkills = ({
  heading,
  skills,
  themeColor,
  showBulletPoints,
}: {
  heading: string;
  skills: ResumeSkills;
  themeColor: string;
  showBulletPoints: boolean;
}) => {
  const { descriptions, featuredSkills } = skills;
  const featuredSkillsWithText = featuredSkills.filter((item) => item.skill);

  return (
    <ResumePDFSection themeColor={themeColor} heading={heading}>
      {featuredSkillsWithText.length > 0 && (
        <View
          style={{
            ...styles.flexRow,
            flexWrap: "wrap",
            marginTop: spacing["0.5"],
          }}
        >
          {/* Three per row, filled left to right, so any number of skills fits */}
          {featuredSkillsWithText.map((featuredSkill, idx) => (
            <ResumeFeaturedSkill
              key={idx}
              skill={featuredSkill.skill}
              rating={featuredSkill.rating}
              themeColor={themeColor}
              style={{ width: "33.33%", paddingRight: spacing[2] }}
            />
          ))}
        </View>
      )}
      <View style={{ ...styles.flexCol }}>
        <ResumePDFBulletList
          items={descriptions}
          showBulletPoints={showBulletPoints}
        />
      </View>
    </ResumePDFSection>
  );
};
