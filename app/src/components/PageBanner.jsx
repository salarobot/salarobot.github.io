export default function PageBanner({ icon: Icon }) {
  return (
    <div className="page-banner-mark" aria-hidden="true">
      <Icon size={32} strokeWidth={1.3} />
    </div>
  );
}
