export type Stat = {
    value: string;
    label: string;
};

export const STATS: Stat[] = [
    { value: '40+', label: 'Years of Experience' },
    { value: 'ISO 9001', label: 'Certified Quality' },
    { value: '15k+', label: 'Projects Delivered' },
    { value: '99.9%', label: 'Precision Accuracy' },
] as const;