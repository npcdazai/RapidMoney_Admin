import React, { useContext, useEffect, useState } from "react";
import {
  Button,
  Card,
  Col,
  ColorPicker,
  Form,
  Input,
  InputNumber,
  Result,
  Row,
  Space,
  Switch,
  Typography,
  message,
} from "antd";
import { useNavigate, useParams } from "react-router-dom";
import PageHeader from "../../components/pageHeader";
import PermissionChecker from "../../components/PermissionChecker";
import { UserContext } from "../../contexts/user";
import requests from "../../utilities/api";
import endpoints from "../../constants/endpoints";
import routes from "../../constants/routes";

const { Title, Paragraph } = Typography;

const DEFAULT_COLORS = {
  primaryColor: "#79CA00",
  secondaryColor: "#6C63FF",
  primaryBtnColor: "#B7FB52",
  secondaryBtnColor: "#4D43FE",
  primaryDropShadow: "#32FF20",
  purpleColor: "#6941C6",
  background: "#ffffff",
  foreground: "#171717",
  transparentBg: "#F9FAFF",
  darkBg: "#000101",
  headingTextColor: "#000000",
  contentTextColor: "#00000087",
  borderColor: "#C7C7C7",
};

const COLOR_FIELDS = [
  { key: "primaryColor", label: "Primary Color (--primary-color)" },
  { key: "secondaryColor", label: "Secondary Color (--secondary-color)" },
  { key: "primaryBtnColor", label: "Primary Button (--primary-btn-color)" },
  { key: "secondaryBtnColor", label: "Secondary Button (--secondary-btn-color)" },
  { key: "primaryDropShadow", label: "Primary Glow (--primary-drop-shadow)" },
  { key: "purpleColor", label: "Accent Purple (--purple-color)" },
  { key: "background", label: "Page Background (--background)" },
  { key: "foreground", label: "Foreground Text (--foreground)" },
  { key: "transparentBg", label: "Soft Surface (--transparent-bg)" },
  { key: "darkBg", label: "Dark / Footer BG (--dark-bg)" },
  { key: "headingTextColor", label: "Heading Text (--heading-text-color)" },
  { key: "contentTextColor", label: "Body Text (--content-text-color)" },
  { key: "borderColor", label: "Border Color (--border-color)" },
];

const toHex = (val, fallback) => {
  if (!val) return fallback;
  if (typeof val === "string") return val;
  if (typeof val.toHexString === "function") return val.toHexString();
  return fallback;
};

const isAdminUser = (user) =>
  (user?.roles || []).some((role) =>
    ["Super Admin", "Admin", "Full Admin Access"].includes(role.name)
  );

const AddTheme = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const { user, token } = useContext(UserContext);
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [previewColors, setPreviewColors] = useState(DEFAULT_COLORS);
  const [previewRadius, setPreviewRadius] = useState(12);

  useEffect(() => {
    if (!isEdit || !token || !isAdminUser(user)) return;

    const loadTheme = async () => {
      try {
        setLoading(true);
        const api = requests(token);
        const res = await api.get(`${endpoints.get_theme}/${id}`);
        const theme = res?.data?.data;
        if (theme) {
          const mergedColors = { ...DEFAULT_COLORS, ...(theme.colors || {}) };
          form.setFieldsValue({
            name: theme.name,
            description: theme.description,
            isActive: theme.isActive,
            colors: mergedColors,
            tokens: {
              borderRadius: theme.tokens?.borderRadius ?? 12,
              buttonBorderRadius: theme.tokens?.buttonBorderRadius ?? 8,
              customCss: theme.tokens?.customCss || "",
            },
          });
          setPreviewColors(mergedColors);
          setPreviewRadius(theme.tokens?.borderRadius ?? 12);
        }
      } catch (err) {
        console.error("Failed to load theme:", err);
        message.error("Failed to load theme details");
      } finally {
        setLoading(false);
      }
    };

    loadTheme();
  }, [id, isEdit, token, user, form]);

  if (!isAdminUser(user)) {
    return (
      <Result
        status="403"
        title="403 - Admin Access Required"
        subTitle="Only Admin users can create or edit website themes."
      />
    );
  }

  const handleSubmit = async (values) => {
    try {
      setLoading(true);
      const normalizedColors = {};
      for (const { key } of COLOR_FIELDS) {
        normalizedColors[key] = toHex(values.colors?.[key], DEFAULT_COLORS[key]);
      }

      const payload = {
        name: values.name,
        description: values.description,
        isActive: Boolean(values.isActive),
        colors: normalizedColors,
        tokens: {
          borderRadius: values.tokens?.borderRadius ?? 12,
          buttonBorderRadius: values.tokens?.buttonBorderRadius ?? 8,
          customCss: values.tokens?.customCss || "",
        },
      };

      const api = requests(token);
      if (isEdit) {
        await api.put(`${endpoints.update_theme}/${id}`, payload);
        message.success("Theme updated successfully");
      } else {
        await api.post(endpoints.add_theme, payload);
        message.success("Theme created successfully");
      }
      navigate(routes.THEMES.path);
    } catch (err) {
      console.error("Save theme failed:", err);
      message.error(err?.response?.data?.message || "Failed to save theme");
    } finally {
      setLoading(false);
    }
  };

  const handleValuesChange = (_, allValues) => {
    const updatedColors = { ...DEFAULT_COLORS };
    for (const { key } of COLOR_FIELDS) {
      updatedColors[key] = toHex(allValues.colors?.[key], DEFAULT_COLORS[key]);
    }
    setPreviewColors(updatedColors);
    if (allValues.tokens?.borderRadius !== undefined) {
      setPreviewRadius(allValues.tokens.borderRadius);
    }
  };

  return (
    <PermissionChecker
      requiredPermissions={[isEdit ? "themes.update" : "themes.create"]}
      fallback={
        <Result
          status="403"
          title="403 - Unauthorized"
          subTitle="You do not have permission to manage Themes."
        />
      }
    >
      <PageHeader title={isEdit ? "Edit Theme" : "Add Theme"} />
      <Row gutter={24}>
        <Col xs={24} lg={16}>
          <Card loading={loading}>
            <Form
              form={form}
              layout="vertical"
              onFinish={handleSubmit}
              onValuesChange={handleValuesChange}
              initialValues={{
                isActive: false,
                colors: DEFAULT_COLORS,
                tokens: {
                  borderRadius: 12,
                  buttonBorderRadius: 8,
                  customCss: "",
                },
              }}
            >
              <Row gutter={16}>
                <Col xs={24} md={16}>
                  <Form.Item
                    label="Theme Name"
                    name="name"
                    rules={[
                      { required: true, message: "Please enter a theme name" },
                    ]}
                  >
                    <Input placeholder="e.g., Festive Diwali Theme" />
                  </Form.Item>
                </Col>
                <Col xs={24} md={8}>
                  <Form.Item
                    label="Set as Active Theme"
                    name="isActive"
                    valuePropName="checked"
                  >
                    <Switch checkedChildren="Active" unCheckedChildren="Inactive" />
                  </Form.Item>
                </Col>
              </Row>

              <Form.Item label="Description" name="description">
                <Input.TextArea
                  rows={2}
                  placeholder="Optional notes about this theme"
                />
              </Form.Item>

              <Title level={5} style={{ marginTop: 8, marginBottom: 16 }}>
                Color Palette
              </Title>
              <Row gutter={[16, 12]}>
                {COLOR_FIELDS.map(({ key, label }) => (
                  <Col xs={24} sm={12} key={key}>
                    <Form.Item label={label} name={["colors", key]}>
                      <ColorPicker showText format="hex" />
                    </Form.Item>
                  </Col>
                ))}
              </Row>

              <Title level={5} style={{ marginTop: 16, marginBottom: 16 }}>
                Design Tokens &amp; Custom CSS
              </Title>
              <Row gutter={16}>
                <Col xs={24} sm={12}>
                  <Form.Item
                    label="Card / Input Border Radius (px)"
                    name={["tokens", "borderRadius"]}
                  >
                    <InputNumber min={0} max={32} style={{ width: "100%" }} />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12}>
                  <Form.Item
                    label="Button Border Radius (px)"
                    name={["tokens", "buttonBorderRadius"]}
                  >
                    <InputNumber min={0} max={32} style={{ width: "100%" }} />
                  </Form.Item>
                </Col>
              </Row>

              <Form.Item
                label="Optional Custom CSS Overrides"
                name={["tokens", "customCss"]}
              >
                <Input.TextArea
                  rows={3}
                  placeholder="e.g., .hero-badge { letter-spacing: 0.04em; }"
                />
              </Form.Item>

              <Space>
                <Button type="primary" htmlType="submit" loading={loading}>
                  {isEdit ? "Update Theme" : "Create Theme"}
                </Button>
                <Button onClick={() => navigate(routes.THEMES.path)}>
                  Cancel
                </Button>
              </Space>
            </Form>
          </Card>
        </Col>

        <Col xs={24} lg={8}>
          <Card title="Live Preview">
            <div
              style={{
                backgroundColor: previewColors.background,
                color: previewColors.foreground,
                border: `1px solid ${previewColors.borderColor}`,
                borderRadius: previewRadius,
                padding: 20,
              }}
            >
              <h3
                style={{
                  color: previewColors.headingTextColor,
                  marginTop: 0,
                  marginBottom: 8,
                }}
              >
                Instant Personal Loan
              </h3>
              <Paragraph style={{ color: previewColors.contentTextColor }}>
                Preview how headings, body text, and buttons appear with the
                selected palette.
              </Paragraph>
              <Space wrap>
                <button
                  type="button"
                  style={{
                    backgroundColor: previewColors.primaryBtnColor,
                    color: "#000000",
                    border: "none",
                    borderRadius: 8,
                    padding: "8px 16px",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  Apply Now
                </button>
                <button
                  type="button"
                  style={{
                    backgroundColor: previewColors.secondaryBtnColor,
                    color: "#ffffff",
                    border: "none",
                    borderRadius: 8,
                    padding: "8px 16px",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  Secondary
                </button>
              </Space>
              <div
                style={{
                  marginTop: 16,
                  padding: 12,
                  borderRadius: previewRadius,
                  backgroundColor: previewColors.darkBg,
                  color: "#ffffff",
                  fontSize: 12,
                }}
              >
                Footer Dark Background Preview —{" "}
                <span style={{ color: previewColors.primaryColor }}>
                  Accent Link
                </span>
              </div>
            </div>
          </Card>
        </Col>
      </Row>
    </PermissionChecker>
  );
};

export default AddTheme;
