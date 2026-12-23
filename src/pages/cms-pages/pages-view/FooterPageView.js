import { Card, Typography, Row, Col } from "antd";

const { Paragraph, Text } = Typography;

const renderLink = (link) => {
  if (!link) return null;
  return (
    <a href={link} target="_blank" rel="noopener noreferrer">{link}</a>
  );
};

const FooterPageView = ({ data }) => {
  console.log(data)
  const { social_link = {}, company_links = [], product_links = [], bureau_disputes_links = [], support = {}, copyright = {} } = data;

  return (
    <div style={{ padding: '24px' }}>
      {/* Social Media Links */}
      <Card title="Social Media Links" style={{ marginBottom: 24 }} size="small" type="inner">

        {social_link.linkdin_link && (
          <>
            <Text strong>LinkedIn</Text><br />
            {renderLink(social_link.linkdin_link)}<br /><br />
          </>
        )}

        {social_link.twitter_link && (
          <>
            <Text strong>Twitter</Text><br />
            {renderLink(social_link.twitter_link)}<br /><br />
          </>
        )}
        {social_link.youtube_link && (
          <>
            <Text strong>YouTube</Text><br />
            {renderLink(social_link.youtube_link)}<br /><br />
          </>
        )}

        {social_link.instagram_link && (
          <>
            <Text strong>Instagram</Text><br />
            <a href={social_link.instagram_link} target="_blank" rel="noopener noreferrer">
              {social_link.instagram_link}
            </a><br /><br />
          </>
        )}

        {social_link.facebook_link && (
          <>
            <Text strong>Facebook</Text><br />
            {renderLink(social_link.facebook_link)}<br /><br />
          </>
        )}

        {(social_link.google_link?.rating || social_link.google_link?.url) && (
          <>
            <Text strong>Google Rating</Text><br />
            {social_link.google_link?.rating && <div>Rating: {social_link.google_link.rating}</div>}
            {social_link.google_link?.url && renderLink(social_link.google_link.url)}<br /><br />
          </>
        )}
      </Card>



      {/* Company Links */}
      <Card title="Company Links" style={{ marginBottom: 24 }} size="small" type="inner">
        <Row gutter={[16, 16]}>
          {company_links.map((item, index) => (
            <Col span={8} key={index}>
              <Card size="small" type="inner" style={{ height: "100%" }}>
                <Text strong>{item.link_name}</Text><br />
                {/* <Text type="secondary">({item.link_type})</Text><br /> */}
                {renderLink(item.redirect_path)}
              </Card>
            </Col>
          ))}
        </Row>
      </Card>

      {/* Product Links */}
      <Card title="Product Links" style={{ marginBottom: 24 }} size="small" type="inner">
        <Row gutter={[16, 16]}>
          {product_links.map((item, index) => (
            <Col span={8} key={index}>
              <Card size="small" type="inner" style={{ height: "100%" }}>
                <Text strong>{item.link_name}</Text><br />
                {/* <Text type="secondary">({item.link_type})</Text><br /> */}
                {renderLink(item.redirect_path)}
              </Card>
            </Col>
          ))}
        </Row>
      </Card>

      {/* Bureau Disputes Links */}
      <Card title="Bureau Disputes Links" style={{ marginBottom: 24 }} size="small" type="inner">
        <Row gutter={[16, 16]}>
          {bureau_disputes_links.map((item, index) => (
            <Col span={8} key={index}>
              <Card size="small" type="inner" style={{ height: "100%" }}>
                <Text strong>{item.link_name}</Text><br />
                {renderLink(item.redirect_path)}
              </Card>
            </Col>
          ))}
        </Row>
      </Card>


      {/* Support Section */}
      <Card title="Support" style={{ marginBottom: 24 }} size="small" type="inner">
        <Paragraph><Text strong>Description:</Text> {support.description}</Paragraph>
        <Paragraph><Text strong>Email:</Text> {support.email}</Paragraph>
      </Card>

      {/* Copyright Section */}
      <Card title="Copyright" style={{ marginBottom: 24 }} size="small" type="inner">
        <Paragraph>
          <Text strong>Description:</Text> {copyright.description}
        </Paragraph>
        <Row gutter={[16, 16]}>
          {(copyright.copyright_links || []).map((item, index) => (
            <Col span={8} key={index}>
              <Card size="small" type="inner">
                <Text strong>{item.link_name}</Text>
                <br />
                {/* <Text type="secondary">({item.link_type})</Text> */}
                <a href={item.redirect_path || "#"} target="_blank" rel="noopener noreferrer">
                  {item.redirect_path || "No Link"}
                </a>
              </Card>
            </Col>
          ))}
        </Row>
      </Card>

    </div >
  );
};

export default FooterPageView; 