import { CableTvResult, CableTvInput } from '../logic/cableTvCalculations';
interface Props { result: CableTvResult; inputs: CableTvInput; }
export default function BreakdownTable({ result, inputs }: Props) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    const tierLabels: Record<string, string> = { basic: 'Basic', standard: 'Standard', premium: 'Premium', ultimate: 'Ultimate' };
    const premiumLabels: Record<string, string> = { none: 'None', one: '1 Network', multiple: 'Multiple' };
    return (
        <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Cost Breakdown</h2>
            <table><thead><tr><th>Factor</th><th style={{ textAlign: 'right' }}>Value</th></tr></thead>
            <tbody>
                <tr><td>Package Tier</td><td style={{ textAlign: 'right' }}>{tierLabels[inputs.packageTier]}</td></tr>
                <tr><td>Channels</td><td style={{ textAlign: 'right' }}>{result.channelCount}</td></tr>
                <tr><td>Premium Channels</td><td style={{ textAlign: 'right' }}>{premiumLabels[inputs.premiumChannels]}</td></tr>
                <tr><td>DVR Service</td><td style={{ textAlign: 'right' }}>{inputs.dvrService === 'yes' ? 'Yes' : 'No'}</td></tr>
                <tr style={{ borderTop: '2px solid var(--color-border)' }}><td>Base Package</td><td style={{ textAlign: 'right' }}>{fmt(result.baseCost)}</td></tr>
                {result.premiumCost > 0 && <tr><td>Premium Channels</td><td style={{ textAlign: 'right' }}>{fmt(result.premiumCost)}</td></tr>}
                {result.dvrCost > 0 && <tr><td>DVR Service</td><td style={{ textAlign: 'right' }}>{fmt(result.dvrCost)}</td></tr>}
                {result.additionalBoxCost > 0 && <tr><td>Additional Boxes</td><td style={{ textAlign: 'right' }}>{fmt(result.additionalBoxCost)}</td></tr>}
                <tr style={{ fontWeight: 700, fontSize: '1.1rem', color: result.monthlyBillHigh <= 100 ? 'var(--color-positive)' : 'var(--color-negative)' }}><td>Monthly Bill</td><td style={{ textAlign: 'right' }}>{fmt(result.monthlyBillLow)} – {fmt(result.monthlyBillHigh)}</td></tr>
            </tbody></table>
        </div>
    );
}
