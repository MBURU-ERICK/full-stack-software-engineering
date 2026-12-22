interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const me: CohortMember = {
  name: "Erick Mburu",
  location: "Kenya",
  goals: [
    "Become a skilled full-stack software engineer",
    "Build secure and scalable web applications"
  ],
  githubUrl: "https://github.com/MBURU-ERICK",
};

function introduce(member: CohortMember): string {
  const goalList = member.goals.join(" and ");
  return `I'm ${member.name} from ${member.location}. I want to ${goalList}.`;
}

console.log(introduce(me));
