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
        key: 'city_of_tampere_public_strategy',
        text: 'City of Tampere, public strategy',
        value: 'https://megatron.headai.com/analysis/freemium/TampereStrategy_small.json',
        disabled: false
    },
    {
        key: 'metropolia_uas_strategy_2030',
        text: 'Metropolia UAS, Strategy 2030',
        value: 'https://megatron.headai.com/analysis/freemium/MetropoliaStrategy.json',
        disabled: false
    },
    {
        key: 'a_strong_and_committed_finland:_programme_of_prime_minister_petteri_orpos_government_20_june_2023',
        text: 'A strong and committed Finland: Programme of Prime Minister Petteri Orpo\'s Government 20 June 2023',
        value: 'https://megatron.headai.com/analysis/TextToGraph/TextToGraph_zQDOUOMWjJ1687783973436_57_57_57_57_57_57_mod_1687863941293.json',
        disabled: false
    },
];

const TOP_MAPS = [
    {
        key: 'investments_in_circular_economy',
        text: 'Investments in Circular Economy',
        value: 'https://megatron.headai.com/analysis/freemium/CircularEconomy.json',
        disabled: false
    },
    {
        key: 'current_smart_city_trends',
        text: 'Current Smart City Trends',
        value: 'https://megatron.headai.com/analysis/freemium/SmartCity_small.json',
        disabled: false
    },
    {
        key: 'un_sdg11_sustainable_cities',
        text: 'UN SDG11 Sustainable Cities',
        value: 'https://megatron.headai.com/analysis/freemium/UN_SDG11_small.json',
        disabled: false
    },
    {
        key: 'vahva_ja_välittävä_suomi_pääministeri_petteri_orpon_hallituksen_ohjelma_20062023',
        text: 'Vahva ja välittävä Suomi: Pääministeri Petteri Orpon hallituksen ohjelma 20.6.2023',
        value: 'https://megatron.headai.com/analysis/TextToGraph/TextToGraph_VTAKOLZOc21687255804398.json',
        disabled: false
    },
    {
        key: 'eu_green_deal_climate',
        text: 'EU Green Deal Climate',
        value: 'https://megatron.headai.com/analysis/freemium/',
        disabled: true,
        icon: 'lock',
    },
    {
        key: 'research_in_sustainable_cities',
        text: 'Research in Sustainable Cities',
        value: 'https://megatron.headai.com/analysis/freemium/',
        disabled: true,
        icon: 'lock',
    },
    {
        key: 'research_in_circular_economy',
        text: 'Research in Circular Economy',
        value: 'https://megatron.headai.com/analysis/freemium/',
        disabled: true,
        icon: 'lock',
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
