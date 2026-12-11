import { Header3 } from "@/components/common/text-styles";
import HorizontalLine from "@/components/common/horizontal-line";

import BusinessCard from '@/components/layout/business-card'
import data from '@/shared/data/projects/Projects.json';

// Refactorate as soon as possible
const PersonalProjects = () => {

    
    const newLocal = <section style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap' }}>
        {Object.entries(data.projects).map(([key, values]) => (
            <BusinessCard key={key} variant='clickable' onClick={() => console.log('It works!')}>
                <img src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original-wordmark.svg`} alt="git" />
                <Header3>{values.name}</Header3>
            </BusinessCard>
        ))}
    </section>;

    return (
        <article>
            <Header3>Personal Projects</Header3>
            <HorizontalLine/>
            {newLocal}
        </article>
    )
}

export default PersonalProjects;