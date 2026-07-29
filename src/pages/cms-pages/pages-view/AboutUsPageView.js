import { Card, Typography, Row, Col } from "antd";

const { Paragraph, Text } = Typography;

const renderImage = (image, alt, style) => {
  if (!image) return null;
  const imageUrl = typeof image === 'string' ? image : image?.url;
  if (!imageUrl) return null;
  return <img src={imageUrl} alt={alt} style={style} />;
};

const AboutUsPageView = ({ data }) => {
  if (!data || !data.pageData) return null;

  const {
    whoWeAre = {},
    sliderSection = {},
    setUsApart = {},
    aboutCeo = {},
    ourTeam = {},
  } = data.pageData;

  const sliderBlocks = sliderSection.contentSliderBlocks || [];
  const setUsApartCards = setUsApart.cards || [];
  const ourTeamSections = ourTeam.sections || [];

  return (
    <div style={{ padding: '24px' }}>
      {/* Who We Are Section */}
      <Card title={"Who We Are Section"} style={{ marginBottom: 24 }} size="small" type="inner">
        <Paragraph>{whoWeAre.content1}</Paragraph>
        {whoWeAre.content2 && <Paragraph>{whoWeAre.content2}</Paragraph>}
      </Card>

      {/* Slider Section */}
      {sliderBlocks.length > 0 && (
        <Card title="Slider Section" style={{ marginBottom: 24 }} size="small" type="inner">
          <Row gutter={[16, 16]}>
            {sliderBlocks.map((block, idx) => (
              <Col span={12} key={idx} className="h-full">
                <Card size="small" title={block.imageTitle || `Block ${idx + 1}`} style={{ height: '100%' }} type="inner">
                  <Paragraph> <b>Title:</b> {block.imageTitle}</Paragraph>
                  <Paragraph> <b>Description:</b> {block.description}</Paragraph>
                  {renderImage(block.image, "slider", { maxWidth: 80, marginBottom: 8 })}
                  {/* <Descriptions column={1} size="small" bordered>
                    <Descriptions.Item label="Title">{block.imageTitle}</Descriptions.Item>
                    <Descriptions.Item label="Description">{block.description}</Descriptions.Item>
                    </Descriptions> */}
                </Card>
              </Col>
            ))}
          </Row>
        </Card>
      )}

      {/* Set Us Apart Section */}
      <Card title={setUsApart.title || "Set Us Apart"} style={{ marginBottom: 24 }} size="small" type="inner">
        <Row gutter={[16, 16]}>
          {setUsApartCards.map((card, idx) => (
            <Col span={12} key={idx} className="h-full">
              <Card size="small" title={card.title || `Card ${idx + 1}`}>
                <Paragraph><b>Title:</b> {card.title}</Paragraph>
                <Paragraph><b>Description:</b> {card.description}</Paragraph>
                {renderImage(card.image, "apart", { maxWidth: 80, marginBottom: 8 })}
                {/* <Descriptions column={1} size="small" bordered>
                  <Descriptions.Item label="Title">{card.title}</Descriptions.Item>
                  <Descriptions.Item label="Description">{card.description}</Descriptions.Item>
                </Descriptions> */}
              </Card>
            </Col>
          ))}
        </Row>
      </Card>

      {/* About CEO Section */}
      <Card title="About CEO" style={{ marginBottom: 24 }} size="small" type="inner">
        <Card security="" size="small" title={"CEO Details"}>
          <Row gutter={16}>
            <Col span={16} className="h-full">
              {/* <Descriptions column={1} bordered>
              <Descriptions.Item label="Name">{aboutCeo.name}</Descriptions.Item>
              <Descriptions.Item label="Designation">{aboutCeo.designation}</Descriptions.Item>
              <Descriptions.Item label="Description">{aboutCeo.description}</Descriptions.Item>
            </Descriptions> */}
              <Paragraph><b>Name:</b> {aboutCeo.name}</Paragraph>
              <Paragraph><b>Designation:</b> {aboutCeo.designation}</Paragraph>
              <Paragraph><b>Description:</b> {aboutCeo.description}</Paragraph>

            </Col>
            <Col span={8}>
              {renderImage(aboutCeo.image, "ceo", { maxWidth: '100%', borderRadius: '4px' })}
            </Col>
          </Row>
        </Card>
      </Card>

      {/* Our Team Section */}
      {ourTeamSections.length > 0 && (
        <Card title="Our Team" style={{ marginBottom: 24 }} size="small" type="inner">
          {ourTeamSections.map((section, sectionIdx) => (
            <Card size="small" type="inner" key={sectionIdx} title={section.title || `Section ${sectionIdx + 1}`} style={{ marginBottom: 16 }} >
              <Row gutter={[16, 16]}>
                {section.persons?.map((person, personIdx) => (
                  <Col span={12} key={personIdx}>
                    <Card size="small" title={person.name} style={{ height: '100%' }} >
                      <Row gutter={16}>
                        <Col span={8}>{renderImage(person.image, person.name, { width: '100%' })}</Col>
                        <Col span={16}>
                          <Text strong>{person.designation}</Text>
                          <br />
                          {person.linkedin && <a href={person.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>}
                          <Paragraph ellipsis={{ rows: 3, expandable: true }}>{person.description}</Paragraph>
                        </Col>
                      </Row>
                    </Card>
                  </Col>
                ))}
              </Row>
            </Card>
          ))}
        </Card>
      )}

      {/* Promo Section */}
      {/* <Card title={"Promo Section"} style={{ marginBottom: 24 }} size="small" type="inner">
        <Paragraph><b>Title:</b> {promoSection?.title}</Paragraph>
        <Paragraph>
          <b>Main Image:</b> {promoSection?.image && <img src={promoSection?.image} alt="promo" style={{ maxWidth: 80 }} />}
        </Paragraph>
      </Card> */}
    </div>
  );
};

export default AboutUsPageView; 