let profileData = 
{
    profileInfo: {
        name: Dibash,
        title: ReactProject,
        email: dibashgiri999,
        address: Nagarjun,
        phone: 9861489382,
        bio: hellohello,
    },
    education: [{
        id: 1,
        degree: bachelors,
        year: third,
        desc: hello,
        institution: ffbdhbj,
    }],
    project: {
        id: 1,
        projectName: bachelors,
        technologies: third,
        desc: hello,
    },
    hobbies: {
        id: 1,
        name: bachelors,
        desc: hello,
        icon: hello,
    },
}


export const mockAPI = {
    getProfileData()
{
    return {...profileData}
}
}

