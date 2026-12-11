import Button from '@/components/common/button'
import data from '@/shared/data/ProfileBlock.json'
import HorizontalLine from '@/components/common/horizontal-line'
import GithubContributionGraph from '@/features/github-contribution-graph'

import avatar from '/images/photos/avatar_placeholder.png'
import githubico from '@/assets/icons/services/github_white.svg'
import whatsappico from '@/assets/icons/services/whatsapp_white.svg'
import mailico from '@/assets/icons/services/gmail_white.svg'
import { Header3 } from '@/components/common/text-styles'

// Refactor as soon as possible, as server-side is build 
const ProfileBlock = () => {
    return (
        <article>
            <Header3>Profile Card</Header3>
            <HorizontalLine/>
            <header>
                {/* API Call for image */}
                <img src={`https://github.com/GustavoBrizola.png`} alt={`${avatar}`} style={{border: '5px solid var(--color_objects)'}}/>
                <div>
                    <div style={{marginBottom:'20px'}}>
                        <h1>{`${data.profile.name}`}</h1>
                        <h4>{`${data.profile.Tags}`}</h4>
                    </div>
                    
                    {/* Refactor */}
                    {/* API Call for contacts */}
                    {Object.entries(data.profile.contacts).map(([name, value]) => (
                        <address aria-label='Professional and Social Links' key={name}>
                            <Button isDisabled={false}>
                                <img
                                    src={name === 'github' ? githubico : name === 'mail' ? mailico : whatsappico}
                                    alt={name}
                                />
                            </Button>
                            <span>{value}</span>
                        </address>
                    ))}
                </div>
            </header>
            <GithubContributionGraph githubUser={`GustavoBrizola`}/>
            
        </article>
    )
}

export default ProfileBlock;