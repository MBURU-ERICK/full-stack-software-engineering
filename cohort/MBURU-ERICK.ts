interface CohortMember {
  name: string;
  githubUsername: string;
  location: string;
  interests: string[];
  goal: string;
}

const member: CohortMember = {
  name: "Erick Mburu",
  githubUsername: "MBURU-ERICK",
  location: "Kenya",
  interests: ["TypeScript", "Software Engineering", "Problem Solving"],
  goal: "Become a highly skilled full-stack software engineer",
};

function introduce(member: CohortMember): string {
  return `Hi, I am ${member.name} (@${member.githubUsername}) from ${member.location}, interested in ${member.interests.join(", ")} and my goal is to ${member.goal.toLowerCase()}.`;
}

console.log(introduce(member));
