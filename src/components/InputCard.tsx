import { CableTvInput } from '../logic/cableTvCalculations';
interface Props { inputs: CableTvInput; onInputChange: (inputs: Partial<CableTvInput>) => void; }
export default function InputCard({ inputs, onInputChange }: Props) {
    return (
        <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Your Information</h2>
            <div className="input-grid">
                <div className="input-group">
                    <label htmlFor="packageTier">Package Tier</label>
                    <select id="packageTier" value={inputs.packageTier} onChange={e => onInputChange({ packageTier: e.target.value as CableTvInput['packageTier'] })}>
                        <option value="basic">Basic (30-50 channels)</option><option value="standard">Standard (125-175 channels)</option><option value="premium">Premium (200-250 channels)</option><option value="ultimate">Ultimate (300+ channels)</option>
                    </select>
                </div>
                <div className="input-group">
                    <label htmlFor="premiumChannels">Premium Channels</label>
                    <select id="premiumChannels" value={inputs.premiumChannels} onChange={e => onInputChange({ premiumChannels: e.target.value as CableTvInput['premiumChannels'] })}>
                        <option value="none">None</option><option value="one">One (HBO, Showtime, etc.)</option><option value="multiple">Multiple Premium Networks</option>
                    </select>
                </div>
                <div className="input-group">
                    <label htmlFor="dvrService">DVR Service</label>
                    <select id="dvrService" value={inputs.dvrService} onChange={e => onInputChange({ dvrService: e.target.value as CableTvInput['dvrService'] })}>
                        <option value="no">No</option><option value="yes">Yes</option>
                    </select>
                </div>
                <div className="input-group">
                    <label htmlFor="additionalTvs">Additional TVs</label>
                    <select id="additionalTvs" value={inputs.additionalTvs} onChange={e => onInputChange({ additionalTvs: e.target.value as CableTvInput['additionalTvs'] })}>
                        <option value="0">None (1 TV only)</option><option value="1">1 additional TV</option><option value="2+">2+ additional TVs</option>
                    </select>
                </div>
                <div className="input-group">
                    <label htmlFor="region">Cost Region</label>
                    <select id="region" value={inputs.region} onChange={e => onInputChange({ region: e.target.value as CableTvInput['region'] })}>
                        <option value="low">Low cost area</option><option value="average">Average cost area</option><option value="high">High cost area</option>
                    </select>
                </div>
            </div>
        </div>
    );
}
