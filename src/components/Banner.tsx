import bannerDefault from "../assets/banner.jpg";

export interface BannerProps {
  title?: string;
  subtitle?: string;
  imageUrl?: string; // optional override
  ctaText?: string;
  ctaHref?: string;
}

export default function Banner({
  title = "Inventario App",
  subtitle = "Gestión simple de productos y categorías",
  imageUrl,
}: BannerProps) {
  const bgUrl = imageUrl ?? bannerDefault;

  return (
    <div
      className="text-white py-5 mb-4"
      style={{
        backgroundImage: `url(${bgUrl})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="container d-flex flex-column flex-md-row align-items-center justify-content-between">
        <div className="text-center text-md-start text-white">
          <h1 className="h3 fw-bold mb-1">{title}</h1>
          {subtitle && <p className="mb-0 fs-5">{subtitle}</p>}
        </div>

        <div className="d-flex align-items-center gap-3 mt-3 mt-md-0">
        </div>
      </div>
    </div>
  );
}
