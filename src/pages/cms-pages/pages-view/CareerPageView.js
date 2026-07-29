import { Card, List, Typography, Row, Col } from "antd";

const { Paragraph } = Typography;

const renderImage = (image, alt, style) => {
  if (!image) return null;
  const imageUrl = typeof image === 'string' ? image : image?.url;
  if (!imageUrl) return null;
  return <img src={imageUrl} alt={alt} style={style} />;
};

const CareerPageView = ({ data }) => {
  if (!data || !data.pageData) return null;

  const {
    careerHeroSection = {},
    lifeAtRapidMoney = {},
    jobOpenings = {},
  } = data.pageData;

  const coreValues = careerHeroSection.coreValues || [];
  const features = lifeAtRapidMoney.features || [];
  const jobs = jobOpenings.jobs || [];

  console.log(careerHeroSection)

  return (
    <div style={{ padding: '24px' }}>

      {/* Career Hero Section */}
      <Card title={"Career Hero"} style={{ marginBottom: 24 }} size="small" type="inner">
        <Paragraph level={4}><b>Core Title :</b> {careerHeroSection.coreTitle}</Paragraph>
        <Paragraph level={5}><b>Core Subtitle :</b> {careerHeroSection.subtitle}</Paragraph>
        <Row gutter={16} style={{ marginTop: 12 }}>
          <Col span={8}>{renderImage(careerHeroSection.images1, "Career Image 1", { width: '100%', borderRadius: '4px' })}</Col>
          <Col span={8}>{renderImage(careerHeroSection.images2, "Career Image 2", { width: '100%', borderRadius: '4px' })}</Col>
          <Col span={8}>{renderImage(careerHeroSection.images3, "Career Image 3", { width: '100%', borderRadius: '4px' })}</Col>
        </Row>
        <Card type="inner" title={careerHeroSection.coreTitle || "Our Core Values"} style={{ marginTop: 12 }} size="small">
          <List
            dataSource={coreValues}
            renderItem={(item) => <List.Item>{item}</List.Item>}
            grid={{ gutter: 16, column: 1 }}
          />
        </Card>
      </Card>

      {/* Life At RapidMoney Section */}
      <Card title={lifeAtRapidMoney.title || "Life At RapidMoney"} style={{ marginBottom: 24 }} size="small" type="inner">
        <Row gutter={[16, 16]}>
          {features.map((feature, idx) => (
            <Col span={8} key={idx} className="h-full">
              <Card size="small" style={{ height: "100%" }}>
                {renderImage(feature.icon, "feature icon", { height: 40, marginBottom: 8 })}
                <Paragraph>
                  <b> {feature?.text.replace(/<br\s*\/?>/gi, " ")}</b>
                </Paragraph>
              </Card>
            </Col>
          ))}
        </Row>
      </Card>

      {/* Job Openings Section */}
      <Card title={jobOpenings.title || "Job Openings"} style={{ marginBottom: 24 }} size="small" type="inner">
        <List
          dataSource={jobs}
          renderItem={(job) => (
            <List.Item>
              <List.Item.Meta
                title={job.title}
                description={`Experience: ${job.experience}`}
              />
            </List.Item>
          )}
        />
      </Card>
    </div>
  );
};

export default CareerPageView; 