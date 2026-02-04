export interface CableTvInput {
    packageTier: 'basic' | 'standard' | 'premium' | 'ultimate';
    premiumChannels: 'none' | 'one' | 'multiple';
    dvrService: 'no' | 'yes';
    additionalTvs: '0' | '1' | '2+';
    region: 'low' | 'average' | 'high';
}

export interface CableTvResult {
    monthlyBillLow: number;
    monthlyBillHigh: number;
    baseCost: number;
    premiumCost: number;
    dvrCost: number;
    additionalBoxCost: number;
    channelCount: string;
    nationalAverage: number;
}

export const defaultValues: CableTvInput = {
    packageTier: 'standard',
    premiumChannels: 'none',
    dvrService: 'yes',
    additionalTvs: '1',
    region: 'average'
};

export function calculateCableTv(input: CableTvInput): CableTvResult {
    const tierCosts: Record<string, number> = { basic: 45, standard: 75, premium: 110, ultimate: 150 };
    const tierChannels: Record<string, string> = { basic: '30-50', standard: '125-175', premium: '200-250', ultimate: '300+' };
    const premiumCosts: Record<string, number> = { none: 0, one: 15, multiple: 40 };
    const additionalBoxCosts: Record<string, number> = { '0': 0, '1': 10, '2+': 22 };
    const regionMultiplier: Record<string, number> = { low: 0.90, average: 1.0, high: 1.25 };

    const baseCost = tierCosts[input.packageTier];
    const premiumCost = premiumCosts[input.premiumChannels];
    const dvrCost = input.dvrService === 'yes' ? 18 : 0;
    const additionalBoxCost = additionalBoxCosts[input.additionalTvs];

    const totalBase = baseCost + premiumCost + dvrCost + additionalBoxCost;
    const regionalCost = totalBase * regionMultiplier[input.region];

    const monthlyBillLow = Math.round(regionalCost * 0.92);
    const monthlyBillHigh = Math.round(regionalCost * 1.08);
    const nationalAverage = 100;

    return {
        monthlyBillLow,
        monthlyBillHigh,
        baseCost,
        premiumCost,
        dvrCost,
        additionalBoxCost,
        channelCount: tierChannels[input.packageTier],
        nationalAverage
    };
}
