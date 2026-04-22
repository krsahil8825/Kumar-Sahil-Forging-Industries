import structuralDesignImage from '@/src/assets/images/about/structural-design.png';
import globalLogisticsImage from '@/src/assets/images/about/global-logistics.jpg';
import sustainabilityImage from '@/src/assets/images/about/sustainability.jpg';


export type Expertise = {
    title: string;
    desc: string;
    image: string;
};


export const EXPERTISES: Expertise[] = [
    {
        title: 'Structural Design',
        desc: 'In-house engineering team specializing in CAD/CAM optimization and structural stress analysis.',
        image: structuralDesignImage,
    },
    {
        title: 'Global Logistics',
        desc: 'Strategic positioning near major shipping hubs for expedited global distribution and delivery.',
        image: globalLogisticsImage,
    },
    {
        title: 'Sustainability',
        desc: 'Carbon-neutral target by 2030 through energy recycling and closed-loop water systems.',
        image: sustainabilityImage,
    },
] as const;