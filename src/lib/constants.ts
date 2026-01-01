
export type PathConfig = {
    id: string; // The slug
    title: string;
    targetAudience: string;
    color: string; // Tailwind color class or hex
    heroHeadline: string;
    description: string;
    gradientStart: string;
    gradientEnd: string;
};

export const PATHS: PathConfig[] = [
    {
        id: 'logic',
        title: 'Logic',
        targetAudience: 'Atheist / Skeptic',
        color: 'from-blue-600 to-indigo-700',
        heroHeadline: 'Reason is a Gift. Use it to Find the Source.',
        description: 'For those who value rationality and causality above all else.',
        gradientStart: '#2563eb', // blue-600
        gradientEnd: '#4338ca', // indigo-700
    },
    {
        id: 'science',
        title: 'Science',
        targetAudience: 'Empiricist',
        color: 'from-teal-500 to-emerald-700',
        heroHeadline: 'The Universe is a Book of Signs. Can You Read It?',
        description: 'Exploring the harmony between empirical observation and divine revelation.',
        gradientStart: '#14b8a6', // teal-500
        gradientEnd: '#047857', // emerald-700
    },
    {
        id: 'christianity',
        title: 'Christianity',
        targetAudience: 'People of the Book',
        color: 'from-rose-500 to-red-700',
        heroHeadline: 'The Message of Jesus was One. The Source is One.',
        description: 'A bridge between the legacy of Jesus and the final testament.',
        gradientStart: '#f43f5e', // rose-500
        gradientEnd: '#b91c1c', // red-700
    },
    {
        id: 'judaism',
        title: 'Judaism',
        targetAudience: 'People of the Book',
        color: 'from-amber-500 to-orange-700',
        heroHeadline: 'One God. One Covenant. One Continued Path.',
        description: 'Affirming the monotheistic tradition of Abraham and Moses.',
        gradientStart: '#f59e0b', // amber-500
        gradientEnd: '#c2410c', // orange-700
    },
    {
        id: 'eastern',
        title: 'Eastern',
        targetAudience: 'Hindu / Buddhist',
        color: 'from-fuchsia-600 to-purple-700',
        heroHeadline: 'The Ocean of Oneness. The Drop and the Sea.',
        description: 'Understanding the Ultimate Reality beyond the myriad of forms.',
        gradientStart: '#c026d3', // fuchsia-600
        gradientEnd: '#7e22ce', // purple-700
    },
    {
        id: 'spirituality',
        title: 'Spirituality',
        targetAudience: 'Seeker',
        color: 'from-violet-500 to-purple-800',
        heroHeadline: 'Awaken the Heart. Connect to the Divine.',
        description: 'For those seeking inner peace and a direct connection to the Sacred.',
        gradientStart: '#8b5cf6', // violet-500
        gradientEnd: '#6b21a8', // purple-800
    },
    {
        id: 'gender',
        title: 'Gender',
        targetAudience: 'Social / Feminist',
        color: 'from-pink-500 to-rose-600',
        heroHeadline: 'Dignity is Divine. Justice is Blind.',
        description: 'Exploring the station of women and men in the eyes of the Creator.',
        gradientStart: '#ec4899', // pink-500
        gradientEnd: '#e11d48', // rose-600
    },
    {
        id: 'justice',
        title: 'Justice',
        targetAudience: 'Activist / Political',
        color: 'from-red-600 to-red-900',
        heroHeadline: 'Stand Firm for Justice, as Witnesses to God.',
        description: 'The imperative of social justice and fighting oppression.',
        gradientStart: '#dc2626', // red-600
        gradientEnd: '#7f1d1d', // red-900
    },
    {
        id: 'history',
        title: 'History',
        targetAudience: 'Intellectual',
        color: 'from-stone-500 to-stone-700',
        heroHeadline: 'The Arc of History Bends Towards Truth.',
        description: 'Tracing the civilizations and the unbreaking chain of prophecy.',
        gradientStart: '#78716c', // stone-500
        gradientEnd: '#44403c', // stone-700
    },
    {
        id: 'universal',
        title: 'Universal',
        targetAudience: 'Agnostic / New Age',
        color: 'from-cyan-500 to-blue-600',
        heroHeadline: 'Many Paths, One Destination? Finding the Straight Way.',
        description: 'Synthesizing truth pieces into the complete picture.',
        gradientStart: '#06b6d4', // cyan-500
        gradientEnd: '#2563eb', // blue-600
    }
];
