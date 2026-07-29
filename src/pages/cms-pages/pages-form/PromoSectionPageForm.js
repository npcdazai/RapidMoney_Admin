import { Button, Card, Col, Form, Input, Row, Upload } from 'antd'

import UploadUtils from '../../../utilities/uploadUtils'
import { useState } from 'react';
import PageHeader from '../../../components/pageHeader';
import PromoSectionPageView from '../pages-view/PromoSectionPageView';
import StructuredDataSection from '../../../components/StructuredDataSection';

const PromoSectionPageForm = ({ mode, formFor = {}, editLayout, title }) => {

    const [data, setData] = useState({ ...formFor?.pageData });
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (values) => {
        try {
            setLoading(true);
            // Promo Section Image
            if (values.promoSection?.image) {
                values.promoSection.image = UploadUtils.processUploadImage(values.promoSection.image);
            }
            setData(data);
            await editLayout(values);
            setLoading(false);
        } catch (error) {
            console.log(error)
            setLoading(false);
        }
    }

    if (mode === "View") {
        return (
            <>
                <PageHeader title={`${title?.replace("-", " ")} Page`} />
                <PromoSectionPageView data={formFor} />
            </>
        );
    }

    return (
        <>
            <PageHeader title={`${title?.replace("-", " ")} Page`} />
            <Form
                form={form}
                layout="vertical"
                initialValues={data}
                onFinish={(values) => handleSubmit(values)}
                disabled={mode === "View"}
                loading={loading}
            >
                <Row gutter={16}>
                    <Col span={24} style={{ marginBottom: 30 }}>
                        <Card title="Promo Section" size="small" type="inner">
                            <Form.Item label="Title" name={["promoSection", "title"]}>
                                <Input />
                            </Form.Item>
                            <Form.Item label="Download Label" name={["promoSection", "downloadLabel"]}>
                                <Input />
                            </Form.Item>

                            <Form.Item label="Main Image" name={["promoSection", "image"]} {...UploadUtils.formItemProps} style={{ marginBottom: 0 }}>
                                <Upload {...UploadUtils.buttonPreviewProps}>
                                    <UploadUtils.CardContent />
                                </Upload>
                            </Form.Item>
                        </Card>
                    </Col>
                    <Col span={24} style={{ marginBottom: 30 }}>
                        <StructuredDataSection />
                    </Col>

                    <Col span={24} style={{ textAlign: "right" }}>
                        <Form.Item>
                            <Button type="primary" htmlType="submit">
                                Update Page
                            </Button>
                        </Form.Item>
                    </Col>
                </Row>
            </Form>
        </>
    )
}

export default PromoSectionPageForm
