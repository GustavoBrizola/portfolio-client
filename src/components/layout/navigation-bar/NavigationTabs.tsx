import routeConfig from "@/app/config/route/RouteConfig";

// import HomeIcon from '@/assets/icons/ui/home_white.svg';
import ProjectsIcon from '@/assets/icons/ui/projects_white.svg';
import ResumeIcon from '@/assets/icons/ui/resume_white.svg';
import profileIcon from '@/assets/icons/ui/contact_white.svg';

interface NavigationTabsInterface {
    id: string | undefined;
    path: string | undefined;
    label?: string | undefined;
    icon: string | undefined;
}

type NavigationTabsName = [
    // 'home', 
    'projects', 
    'resume', 
    'profile',
];
type NavigationTabs = Record<NavigationTabsName[number], NavigationTabsInterface>;

// Bussiness Logic
// it holds route's ID and path, but not the elements
// Only access the parents as business sets
// label and icon is only avaliable here
const navigationTabs: NavigationTabs = {
    // home:       {id: routeConfig.home.id,     path: routeConfig.home.path,      label: 'Home',      icon: HomeIcon,},
    profile:    {id: routeConfig.profile.id,  path: routeConfig.profile.path,   label: 'Profile',   icon: profileIcon,},
    resume:     {id: routeConfig.resume.id,   path: routeConfig.resume.path,    label: 'Resume',    icon: ResumeIcon,},
    projects:   {id: routeConfig.projects.id, path: routeConfig.projects.path,  label: 'Projects',  icon: ProjectsIcon,},
}

export default navigationTabs;