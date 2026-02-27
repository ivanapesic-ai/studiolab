const RECOMMENDATION_SOURCES = [
    {
        key: 'linkedin',
        text: 'LinkedIn Learning',
        value: 'linkedin',
        disabled: false
    },
    {
        key: 'metropolia',
        text: 'Metropolia University of Applied Sciences',
        value: 'metropolia',
        disabled: false
    }
];

const BASE_MAPS = [
    {
        key: 'cv_seasoned_game_developer',
        text: 'CV: Seasoned Game Developer',
        value: 'https://megatron.headai.com/analysis/freemium/GameDeveloper.json',
        centernode: 'game_development',
        disabled: false
    },
    {
        key: 'cv_marketing_specialist',
        text: 'CV: Marketing Specialist',
        value: 'https://megatron.headai.com/analysis/freemium/MarketingSpecialist.json',
        disabled: false
    },
    {
        key: 'cv_nurse',
        text: 'CV: Nurse',
        value: 'https://megatron.headai.com/analysis/freemium/Nurse.json',
        disabled: false
    },
];

const TOP_MAPS = [
    {
        key: 'data_science_skills_demand_2023',
        text: 'Data Science Skills Demand 2023',
        value: 'https://megatron.headai.com/analysis/freemium/DataScience_small.json',
        disabled: false
    },
    {
        key: 'operations_lead_in_games_business_2023',
        text: 'Operations Lead in Games Business 2023',
        value: 'https://megatron.headai.com/analysis/freemium/game_operations.json',
        disabled: false
    },
    {
        key: 'games_analytics_backend_developer_2023',
        text: 'Games Analytics & Backend Developer 2023',
        value: 'https://megatron.headai.com/analysis/freemium/game_backend_and_analytics.json',
        disabled: false
    },
    {
        key: 'cyber_security_skills_demand_2023',
        text: 'Cyber Security Skills Demand 2023',
        value: 'https://megatron.headai.com/analysis/freemium/cyber.json',
        disabled: false
    },
    {
        key: 'eu_green_deal_energy',
        text: 'EU Green Deal Energy',
        value: 'https://megatron.headai.com/analysis/freemium/',
        icon: 'lock',
        disabled: true
    },
    {
        key: 'wef_future_of_work',
        text: 'WEF Future of Work',
        value: 'https://megatron.headai.com/analysis/freemium/',
        icon: 'lock',
        disabled: true
    },
    {
        key: 'research_in_cyber_security',
        text: 'Research in Cyber Security',
        value: 'https://megatron.headai.com/analysis/freemium/',
        icon: 'lock',
        disabled: true
    },
];

function getClonedData(){
    const recommendation_sources = JSON.parse( JSON.stringify(RECOMMENDATION_SOURCES) );
    const base_maps = JSON.parse( JSON.stringify(BASE_MAPS) );
    const top_maps = JSON.parse( JSON.stringify(TOP_MAPS) );
    return {
        recommendation_sources, base_maps, top_maps,
    };
}

module.exports = {
    RECOMMENDATION_SOURCES,
    BASE_MAPS,
    TOP_MAPS,
    getClonedData,
}
