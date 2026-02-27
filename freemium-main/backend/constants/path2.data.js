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
        key: 'linkedin_learning_all_skills_available_in_data_analysis_category',
        text: 'LinkedIn Learning, all skills available in Data Analysis category',
        value: 'https://megatron.headai.com/analysis/freemium/LinkedInLearningDataAnalysis.json',
        disabled: false
    },
    {
        key: 'metropolia_degree_programme_in_health_business_management',
        text: 'Metropolia, Degree Programme in Health Business Management',
        value: 'https://megatron.headai.com/analysis/freemium/MetropoliaHealthBusinessManagement.json',
        disabled: false
    },
];

const TOP_MAPS = [
    {
        key: 'data_scientist_skills_demand_in_eu',
        text: 'Data Scientist Skills Demand in EU',
        value: 'https://megatron.headai.com/analysis/freemium/DataScience_small.json',
        disabled: false
    },
    {
        key: 'investments_in_health_tech',
        text: 'Investments in Health Tech',
        value: 'https://megatron.headai.com/analysis/freemium/InvestmentsInHealthTech_small.json',
        disabled: false
    },
    {
        key: 'current_smart_city_trends',
        text: 'Current Smart City Trends',
        value: 'https://megatron.headai.com/analysis/freemium/SmartCity_small.json',
        disabled: false
    },
    {
        key: 'skills_demand_in_large_language_models',
        text: 'Skills Demand in Large Language Models',
        value: 'https://megatron.headai.com/analysis/freemium/llm_small.json',
        disabled: false
    },
    {
        key: 'frontend_developer_skills_demand_2023',
        text: 'Frontend Developer Skills Demand 2023',
        value: 'https://megatron.headai.com/analysis/freemium/game_frontend.json',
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
