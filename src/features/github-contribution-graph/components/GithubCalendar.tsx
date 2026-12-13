// Contribution calendar powered by react-github-calendar:
// https://github.com/grubersjoe/react-github-calendar
import { GitHubCalendar } from "react-github-calendar";
import { useEffect } from "react";

interface GithubCalendarProps {
    githubUser: string;
    graphYear?: number | 'last';
    graphMouth?: number[];
    showContributions?: boolean | false;
}

const GithubCalendar: React.FC<GithubCalendarProps> = ({ githubUser, graphYear }) => {

    useEffect(() => {
    }, []);

    return (
        <GitHubCalendar
            username={githubUser}
            blockMargin={1.2}
            year={graphYear}
        />
    )
}

export default GithubCalendar;
