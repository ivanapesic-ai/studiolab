const LENGTH_SHORT_DESCRIPTION = 400;
const LENGTH_MEDIUM_DESCRIPTION = 800;

function formatSkill(skill){
    if (typeof(skill) != "string" || skill.length === 0) return "";
    skill = skill.replaceAll("_"," ")
    const firstLetter = skill[0].toUpperCase();
    skill = firstLetter + skill.substr(1);
    return skill;
}

function processCourse(course){
    const courseInfo = {
        'title':'',
        'description':'',
        'shortDescription':'',
        'mediumDescription':'',
        'newSkills':[],
        'existingSkills':[],
        'score':0,
        'url':'',
        'code':'',
    }

    if (course == null || typeof(course) != "object") return courseInfo;

    if (typeof(course.title) === "string") courseInfo.title = course.title;
    if (typeof(course.short_description) === "string"){
        courseInfo.description = course.short_description;
        // Short
        var shortDesc = course.short_description.substr(0,LENGTH_SHORT_DESCRIPTION);
        if (shortDesc.length === LENGTH_SHORT_DESCRIPTION) shortDesc += "...";
        courseInfo.shortDescription = shortDesc;
        // Medium
        var medDesc = course.short_description.substr(0,LENGTH_MEDIUM_DESCRIPTION);
        if (medDesc.length === LENGTH_MEDIUM_DESCRIPTION) medDesc += "...";
        courseInfo.mediumDescription = medDesc;
    } 

    if (Array.isArray(course.new_skills)) courseInfo.newSkills = course.new_skills;
    if (Array.isArray(course.existing_skills)) courseInfo.existingSkills = course.existing_skills;

    if (typeof(course.quality_index) == "number"){
        courseInfo.score = course.quality_index;
    }

    if (typeof(course.url) == "string"){
        courseInfo.url = course.url;
    }

    if (typeof(course.code) == "string"){
        courseInfo.code = course.code;
    }

    return courseInfo;
}

export {
    processCourse,
    formatSkill,
}