import { Card, Typography, Row, Col } from "antd";

const { Paragraph } = Typography;

const renderImage = (image, alt, style) => {
  if (!image) return null;
  const imageUrl = typeof image === 'string' ? image : image?.url;
  if (!imageUrl) return null;
  return <img src={imageUrl} alt={alt} style={{ ...style, width: '100%', objectFit: 'cover', borderRadius: '4px' }} />;
};

const ContactUsPageView = ({ data }) => {
  if (!data || !data.contactSection) return null;

  const { contactSection } = data;

  return (
    <div style={{ padding: '24px' }}>
      <Card title="Contact Us Section" bordered={false} style={{ marginBottom: '24px' }} size="small" type="inner">
        <Row gutter={24} align="middle">
          <Col span={14}>
            <Paragraph> <b>Title : </b> {contactSection.title}</Paragraph>
            <Paragraph> <b>Subtitle : </b> {contactSection.subtitle}</Paragraph>
            <Paragraph> <b>Address : </b> {contactSection.address}</Paragraph>
            <Paragraph>
              <b>Phone : </b>
              <a href={`tel:${contactSection.phone}`}>{contactSection.phone}</a>
            </Paragraph>
            <Paragraph>
              <b>Email : </b>
              <a href={`mailto:${contactSection.email}`}>{contactSection.email}</a>
            </Paragraph>
          </Col>
          <Col span={10}>
            {renderImage(contactSection.contact_image, "Contact Us")}
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default ContactUsPageView;