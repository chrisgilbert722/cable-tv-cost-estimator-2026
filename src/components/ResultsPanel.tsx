import { CableTvResult } from '../logic/cableTvCalculations';
interface ResultsPanelProps { result: CableTvResult; }
export default function ResultsPanel({ result }: ResultsPanelProps) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    const bg = result.monthlyBillHigh <= 100 ? 'var(--color-positive)' : 'var(--color-negative)';
    return (
        <div className="results-panel" style={{ background: bg }}>
            <h2>Estimated Monthly Cable Bill</h2>
            <div className="hero-number">{fmt(result.monthlyBillLow)} – {fmt(result.monthlyBillHigh)}</div>
            <div className="hero-label">your estimated monthly cost</div>
            <div className="secondary-results">
                <div className="secondary-stat"><div className="stat-value">{result.channelCount}</div><div className="stat-label">Channels</div></div>
                <div className="secondary-stat"><div className="stat-value">{fmt(result.monthlyBillLow * 12)} – {fmt(result.monthlyBillHigh * 12)}</div><div className="stat-label">Yearly Cost</div></div>
                <div className="secondary-stat"><div className="stat-value">{fmt(result.nationalAverage)}</div><div className="stat-label">National Average</div></div>
            </div>
        </div>
    );
}
