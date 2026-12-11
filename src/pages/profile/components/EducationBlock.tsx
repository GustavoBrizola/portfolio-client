import HorizontalLine from "@/components/common/horizontal-line";
import BusinessCard from "@/components/layout/business-card";
import data from '@/shared/data/EducationHistory.json'

import collegelogo from '@/assets/icons/services/favicon-fadergs.svg'
import googlelogo from '@/assets/icons/services/googleCloud.svg'
import oraclelogo from '@/assets/icons/services/oracle.svg'
import { Header3 } from "@/components/common/text-styles";

// Refactor as soon as possible, as server-side is build 
const AcademicBlock = () => {
    return (
        <article>
            <Header3>Education History</Header3>
            <HorizontalLine/>
            <section style={{display:'flex', justifyContent:'center', flexWrap:'wrap'}}>
            {Object.entries(data.academic).map(([name, values]) => (
                <BusinessCard key={name}>
                    <img src={values.name === 'University Center FADERGS' ? collegelogo : values.name === 'Google Skills' ? googlelogo : oraclelogo}/>
                    <h3>{values.gratification}</h3>
                    <span>{values.name}</span>
                    <h5>{values.year}</h5>
                </BusinessCard>
            ))}
            </section>
        </article>
    )
}

export default AcademicBlock;