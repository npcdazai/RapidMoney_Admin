import { Card } from "antd";

const PromoSectionPageView = ({ data }) => {
  const promoSection = data?.pageData?.promoSection;

  if (!promoSection) return null;

  return (
    <Card title="Promo Section" style={{ marginBottom: 24 }} size="small" type="inner">
      <p><b>Title:</b> <span dangerouslySetInnerHTML={{ __html: promoSection.title }} /></p>
      <p><b>Description:</b> {promoSection.downloadLabel}</p>
      {promoSection.image?.[0]?.url && (
        <p>
          <b>Banner Image:</b>{" "}
          <img
            src={promoSection.image[0].url}
            alt={promoSection.image[0].alt_name || "banner"}
            style={{ maxWidth: 80 }}
          />
        </p>
      )}
    </Card>
  );
};

export default PromoSectionPageView;
