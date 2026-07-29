import React from "react";
import { Card, Typography, Row, Col, Descriptions, Divider } from "antd";

const { Title, Paragraph } = Typography;

const renderImage = (image, alt, style) => {
  if (!image) return null;
  const imageUrl = typeof image === "string" ? image : image?.url;
  if (!imageUrl) return null;
  return (
    <img
      src={imageUrl}
      alt={alt}
      style={{
        display: "block",
        margin: "0 auto",
        maxWidth: "100%",
        maxHeight: 120,
        objectFit: "contain",
        ...style,
      }}
    />
  );
};

const OfficeDetails = ({ office, title }) => {
  if (!office) return null;

  const details = Object.keys(office).map((key) => ({
    key,
    label: office[key].label,
    value: office[key].value,
  }));

  return (
    <Card
      type="inner"
      title={title}
      style={{ marginBottom: 12, borderRadius: 6 }}
      size="small"
      bodyStyle={{ padding: 12 }}
    >
      <Descriptions bordered column={1} size="small">
        {details.map((item) => (
          <Descriptions.Item key={item.key} label={item.label}>
            {(item.key === "website" || item.key === "sachetPortal") && item.value ? (
              <a href={item.value} target="_blank" rel="noopener noreferrer">
                {item.value}
              </a>
            ) : (
              item.value || "-"
            )}
          </Descriptions.Item>
        ))}
      </Descriptions>
    </Card>
  );
};

const PartnerPageView = ({ data }) => {
  if (!data || !data.pageData) return null;

  const { partners = [] } = data.pageData;

  return (
    <div style={{ padding: 24 }}>
      {partners.map((partner, idx) => (
        <Card
          key={idx}
          style={{ marginBottom: 32, borderRadius: 8 }}
          bodyStyle={{ padding: 20 }}
        >
          <Row gutter={24} align="middle">
            <Col span={18}>
              <Title level={5} style={{ marginBottom: 8 }}>
                {partner.title || `Partner ${idx + 1}`}
              </Title>
              <Paragraph type="secondary" style={{ marginBottom: 16 }}>
                {partner.description}
              </Paragraph>
              <Row gutter={12}>
                <Col span={12}>
                  <OfficeDetails office={partner.delhiOffice} title="Delhi Office" />
                </Col>
                <Col span={12}>
                  <OfficeDetails office={partner.registeredOffice} title="Registered Office" />
                </Col>
              </Row>
            </Col>
            <Col span={6} style={{ textAlign: "center" }}>
              {renderImage(partner.logo, `${partner.title} Logo`, { marginBottom: 8 })}
            </Col>
          </Row>
        </Card>
      ))}

      {partners.length > 0 && <Divider />}

      {/* Promo Section */}
      {/* <Card
        title="Promo Section"
        style={{ marginBottom: 24, borderRadius: 8 }}
        size="small"
        type="inner"
        bodyStyle={{ padding: 20 }}
      >
        <Row align="middle" gutter={16}>
          <Col>
            <Paragraph style={{ marginBottom: 0 }}>
              <b>Title:</b> {promoSection?.title || "-"}
            </Paragraph>
          </Col>
          <Col>
            {promoSection?.image && (
              <img
                src={promoSection.image}
                alt="promo"
                style={{ maxWidth: 80, borderRadius: 4, marginLeft: 12 }}
              />
            )}
          </Col>
        </Row>
      </Card> */}
    </div>
  );
};

export default PartnerPageView;