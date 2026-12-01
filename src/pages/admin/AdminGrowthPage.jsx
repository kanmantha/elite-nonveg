import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CalendarDays, Hash, Megaphone, Plus, Send, Trash2 } from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';
import Modal from '../../components/ui/Modal';
import { InputField, SelectField } from '../../components/ui/Fields';
import StatusBadge from '../../components/ui/StatusBadge';
import { money } from '../../utils/format';

const EMPTY_COUPON = { code: '', type: 'Fixed', value: 50, max: 100, minimum: 299, limit: 1, status: 'Active' };

export default function AdminGrowthPage() {
  const { state, dispatch } = useStore();
  const notify = useToast();
  const [params, setParams] = useSearchParams();
  const [coupon, setCoupon] = useState(EMPTY_COUPON);
  const [showCoupon, setShowCoupon] = useState(false);
  const view = ['social', 'seo', 'offers'].includes(params.get('view')) ? params.get('view') : 'social';

  const saveCoupon = (event) => {
    event.preventDefault();
    if (!coupon.code.trim()) return notify('Enter a coupon code');
    dispatch({
      type: 'UPSERT',
      collection: 'coupons',
      item: { ...coupon, id: coupon.id || Date.now(), code: coupon.code.toUpperCase(), value: Number(coupon.value), max: Number(coupon.max), minimum: Number(coupon.minimum) },
    });
    setCoupon(EMPTY_COUPON);
    setShowCoupon(false);
    notify('Coupon saved');
  };

  const toggleCampaign = (campaign) => {
    dispatch({
      type: 'UPSERT',
      collection: 'campaigns',
      item: { ...campaign, status: campaign.status === 'Active' ? 'Paused' : 'Active' },
    });
    notify(`${campaign.name} status updated`);
  };

  return (
    <div className="ad-growth-page">
      <div className="ad-page-head">
        <div>
          <div className="eyebrow">Growth workspace</div>
          <h1 className="ad-page-title">Marketing & content</h1>
          <p className="muted">Social auto-studio, SEO blogs, WhatsApp campaigns and coupons.</p>
        </div>
        {view === 'offers' && <button className="btn" onClick={() => setShowCoupon(true)}><Plus size={16} /> New coupon</button>}
      </div>

      <div className="ad-tabs">
        <button className={view === 'social' ? 'active' : ''} onClick={() => setParams({ view: 'social' })}>Social Studio</button>
        <button className={view === 'seo' ? 'active' : ''} onClick={() => setParams({ view: 'seo' })}>SEO & Auto-Blog</button>
        <button className={view === 'offers' ? 'active' : ''} onClick={() => setParams({ view: 'offers' })}>WhatsApp & Offers</button>
      </div>

      {view === 'social' && (
        <div className="ad-social-grid">
          {state.socialPosts.map((post) => (
            <article className="panel ad-social-card" key={post.id}>
              <div className="row-between">
                <span className="badge badge-red"><CalendarDays size={12} /> {post.date}</span>
                <StatusBadge value={post.status} />
              </div>
              <div className="ad-social-preview">
                <span>ELITE NONVEG</span>
                <h3>{post.headline}</h3>
                <p>{post.caption}</p>
                <small>{post.hashtags}</small>
              </div>
              <div className="ad-social-platforms">
                {post.platforms.map((platform) => <span className="badge" key={platform}>{platform}</span>)}
              </div>
              <div className="ad-row-actions">
                <button className="btn btn-sm btn-outline" onClick={() => notify('Social post queued in demo mode')}><Send size={14} /> Queue post</button>
                <span className="subtle">Theme: {post.theme}</span>
              </div>
            </article>
          ))}
          <div className="panel ad-social-empty">
            <Megaphone size={26} />
            <b>Auto-studio preview</b>
            <p className="muted">Scheduled posts are generated from live products, festivals and delivery slots. Connect a social account in production.</p>
            <button className="btn btn-sm btn-outline" onClick={() => notify('Auto-studio is a demo preview')}>Generate a post</button>
          </div>
        </div>
      )}

      {view === 'seo' && (
        <div className="ad-two-col">
          <section className="panel ad-panel">
            <h3 className="panel-title">SEO blog calendar</h3>
            <div className="table-wrap">
              <table className="table">
                <thead><tr><th>Title</th><th>Target keyword</th><th>Status</th><th>Date</th></tr></thead>
                <tbody>
                  {state.blogs.map((blog) => (
                    <tr key={blog.id}>
                      <td><b>{blog.title}</b></td>
                      <td><span className="ad-keyword"><Hash size={12} /> {blog.keyword}</span></td>
                      <td><StatusBadge value={blog.status} /></td>
                      <td>{blog.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
          <section className="panel ad-panel">
            <h3 className="panel-title">SEO health</h3>
            <div className="ad-seo-health">
              {[
                ['Product schema', 96, 'green'],
                ['Local landing pages', 88, 'green'],
                ['Image alt coverage', 74, 'amber'],
                ['Page speed', 82, 'green'],
              ].map(([label, value, tone]) => (
                <div className="ad-seo-row" key={label}>
                  <div className="row-between"><b>{label}</b><span>{value}%</span></div>
                  <div className="ad-progress-track"><span className={tone} style={{ width: `${value}%` }} /></div>
                </div>
              ))}
            </div>
            <button className="btn btn-sm btn-outline" onClick={() => notify('SEO audit queued in demo mode')}>Run audit</button>
          </section>
        </div>
      )}

      {view === 'offers' && (
        <>
          <div className="ad-two-col">
            <section className="panel ad-panel">
              <h3 className="panel-title">Coupons</h3>
              <div className="table-wrap">
                <table className="table">
                  <thead><tr><th>Code</th><th>Benefit</th><th>Minimum</th><th>Limit</th><th>Status</th><th /></tr></thead>
                  <tbody>
                    {state.coupons.map((item) => (
                      <tr key={item.id}>
                        <td><b>{item.code}</b></td>
                        <td>{item.type === 'Percentage' ? `${item.value}% (max ${money(item.max)})` : money(item.value)}</td>
                        <td>{money(item.minimum)}</td>
                        <td>{item.limit}</td>
                        <td><StatusBadge value={item.status} /></td>
                        <td><button className="icon-btn danger" onClick={() => dispatch({ type: 'DELETE', collection: 'coupons', id: item.id })} aria-label="Delete coupon"><Trash2 size={14} /></button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
            <section className="panel ad-panel">
              <h3 className="panel-title">Campaigns</h3>
              <div className="ad-campaign-list">
                {state.campaigns.map((campaign) => (
                  <div className="ad-campaign-row" key={campaign.id}>
                    <div>
                      <b>{campaign.name}</b>
                      <div className="subtle">{campaign.audience} · {campaign.channel}</div>
                      <span className="badge badge-red">{campaign.offer}</span>
                    </div>
                    <div className="ad-row-actions">
                      <StatusBadge value={campaign.status} />
                      <button className="btn btn-sm btn-outline" onClick={() => toggleCampaign(campaign)}>
                        {campaign.status === 'Active' ? 'Pause' : 'Activate'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="sf-inline-note">WhatsApp connection: {state.settings.whatsappConnected ? 'Connected (demo)' : 'Not connected'} · messages are simulated.</div>
            </section>
          </div>
        </>
      )}

      {showCoupon && (
        <Modal title="Create coupon" onClose={() => setShowCoupon(false)} footer={<><button className="btn btn-outline" onClick={() => setShowCoupon(false)}>Cancel</button><button className="btn" form="coupon-form" type="submit">Save coupon</button></>}>
          <form id="coupon-form" className="ad-form-grid" onSubmit={saveCoupon}>
            <InputField label="Coupon code" value={coupon.code} onChange={(event) => setCoupon({ ...coupon, code: event.target.value.toUpperCase() })} required />
            <SelectField label="Type" value={coupon.type} onChange={(event) => setCoupon({ ...coupon, type: event.target.value })} options={['Fixed', 'Percentage']} />
            <InputField label={coupon.type === 'Percentage' ? 'Discount %' : 'Discount ₹'} type="number" value={coupon.value} onChange={(event) => setCoupon({ ...coupon, value: event.target.value })} />
            <InputField label="Maximum discount ₹" type="number" value={coupon.max} onChange={(event) => setCoupon({ ...coupon, max: event.target.value })} />
            <InputField label="Minimum order ₹" type="number" value={coupon.minimum} onChange={(event) => setCoupon({ ...coupon, minimum: event.target.value })} />
            <InputField label="Usage limit" type="number" value={coupon.limit} onChange={(event) => setCoupon({ ...coupon, limit: event.target.value })} />
            <SelectField label="Status" value={coupon.status} onChange={(event) => setCoupon({ ...coupon, status: event.target.value })} options={['Active', 'Paused']} />
          </form>
        </Modal>
      )}
    </div>
  );
}
