
interface CohortMember {
    name: string;
    location: string;
    goals: string[];
    githubUrl?: string;
}

const member: CohortMember = {
    name: "Erick Mburu",
    location: "Kenya",
    goals: [
        "Become a skilled full-stack software engineer",
        "Improve my problem-solving skills",
        "Build secure and scalable software applications"
    ],
    githubUrl: "https://github.com/YOUR_USERNAME"
};

function introduce(member: CohortMember): string {
    return `Hi, my name is ${member.name}, I am from ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(member));
