import HorizontalLine from "@/components/common/horizontal-line"
import { Header3, Paragraph } from "@/components/common/text-styles";

// Refactor as soon as possible, as server-side is build 
const AboutMeBlock = () => {
    return (
        <article>
            <Header3>Who am I</Header3>
            <HorizontalLine/>
            <Paragraph>
                I treat each project I build with care it deserves, with the pacing it needs, with a plan on what to do, as it must first have a purpose for its existence. A project with no definition of its fundamentals, like the architecture, UI design, business logic, efficiency, optimization and requirements cannot sustain itself for much longer as people start to rely extensively on it. 
            </Paragraph>
            <Paragraph>
                This very website started as a humble portfolio to place my work for the World, a translation of my resume into HTML packages delivered across machines by a cloud host. Now I see it as a place to share my life experiences and thoughts about what’s new. 
            </Paragraph>
        </article>
    )
}

export default AboutMeBlock;