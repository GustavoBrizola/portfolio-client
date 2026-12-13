import GithubCalendar from "./components/GithubCalendar";
import { Suspense } from "react";
import styles from './GithubContributionGraph.module.css'

interface GithubContributionGraphProps {
    githubUser: string;
    graphYear?: number;
    graphMouth?: number[];
    showContributionStatus?: boolean;
}

// help: `Date` is an impure function. Calling an impure function can produce unstable results that update unpredictably when the component re-renders
// note: React Compiler skipped optimizing this component or hook. Additional guidance: https://react.dev/reference/eslint-plugin-react-hooks/lints/purity
const GithubContributionGraph: React.FC<GithubContributionGraphProps> = ({ githubUser, graphYear }) => {

    return (
        <div className={styles.githubContributionGraph}>
            <Suspense>
                <GithubCalendar
                    githubUser={githubUser}
                    graphYear={graphYear}
                />
            </Suspense>
        </div>
    )
}

export default GithubContributionGraph;