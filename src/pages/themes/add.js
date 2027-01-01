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
  Select,
  Slider,
  Space,
  Switch,
  Typography,
  Upload,
  message,
} from "antd";
import { useNavigate, useParams } from "react-router-dom";
import PageHeader from "../../components/pageHeader";
import PermissionChecker from "../../components/PermissionChecker";
import { UserContext } from "../../contexts/user";
import requests from "../../utilities/api";
import endpoints from "../../constants/endpoints";
import routes from "../../constants/routes";
import UploadUtils from "../../utilities/uploadUtils";
import Garland from "./Garland";
import ThemePictures, { toAssets, toFileLists } from "./ThemePictures";
import { SITE_THEMES, hasDecorations } from "./siteThemes";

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

const DEFAULT_DECORATIONS = {
  enabled: false,
  scope: "all",
  showStringLights: false,
  garlandText: "",
  garlandOrnament: "star",
  garlandColor: "#E3B14F",
  garlandAccentColor: "#79CA00",
  garlandMatchHero: true,
  garlandBg: "#000010",
  garlandScope: "all",
  garlandType: "design",
  garlandPicture: [],
  garlandImageFit: "repeat",
  garlandImageHeight: 70,
  garlandImage: [],
  garlandThreadColor: "#C39844",
  garlandOrnamentColor: "#E3B14F",
  garlandHeight: 40,
  garlandDip: 9,
  garlandSpacing: 26,
  garlandOrnamentCount: 2,
  garlandOrnamentSize: 100,
  garlandAnimate: true,
  garlandGlint: true,
  garlandSpeed: "normal",
  sparklesEnabled: false,
  sparkleType: "star",
  sparkleImage: [],
  sparkleColor: "#F59E0B",
  sparkleIntensity: "medium",
  sparkleSpeed: "normal",
  sparkleSize: 16,
  sparkleScope: "all",
  bannerImage: [],
  bannerImageUrl: "",
  bannerLink: "",
  bannerText: "",
  bannerSubtext: "",
  bannerBg: "#F5F3FF",
  bannerTextColor: "#1E1B4B",
  ctaText: "",
  ctaBg: "#6D28D9",
  ctaTextColor: "#FFFFFF",
  countdownLabel: "",
  countdownTarget: "",
  bannerHeight: 160,
};

const toHex = (val, fallback) => {
  if (!val) return fallback;
  if (typeof val === "string") return val;
  if (typeof val.toHexString === "function") return val.toHexString();
  return fallback;
};

const GARLAND_COLORS = [
  { key: "garlandColor", label: "Text Color" },
  { key: "garlandThreadColor", label: "Thread Color" },
  { key: "garlandOrnamentColor", label: "Ornament Color 1" },
  { key: "garlandAccentColor", label: "Ornament Color 2" },
];

// Limits match the ones the website applies in Garland.js.
const GARLAND_SLIDERS = [
  { key: "garlandHeight", label: "Garland Height (px)", min: 30, max: 90 },
  { key: "garlandDip", label: "Thread Curve", min: 0, max: 24 },
  { key: "garlandSpacing", label: "Letter Spacing", min: 22, max: 44 },
  { key: "garlandOrnamentCount", label: "Ornaments Each Side", min: 0, max: 5 },
  { key: "garlandOrnamentSize", label: "Ornament Size (%)", min: 50, max: 160 },
];

// Form values -> what is saved with the theme (and shown in the preview).
const getGarlandValues = (dec) => {
  const values = {
    showStringLights: Boolean(dec.showStringLights),
    garlandScope: dec.garlandScope || DEFAULT_DECORATIONS.garlandScope,
    garlandType: dec.garlandType || DEFAULT_DECORATIONS.garlandType,
    garlandPicture: UploadUtils.processUploadImage(dec.garlandPicture) || [],
    garlandImageFit: dec.garlandImageFit || DEFAULT_DECORATIONS.garlandImageFit,
    garlandImageHeight:
      dec.garlandImageHeight ?? DEFAULT_DECORATIONS.garlandImageHeight,
    garlandText: dec.garlandText?.trim() || "",
    garlandOrnament: dec.garlandOrnament || DEFAULT_DECORATIONS.garlandOrnament,
    garlandImage: UploadUtils.processUploadImage(dec.garlandImage) || [],
    garlandAnimate: dec.garlandAnimate !== false,
    garlandGlint: dec.garlandGlint !== false,
    garlandSpeed: dec.garlandSpeed || DEFAULT_DECORATIONS.garlandSpeed,
  };
  values.garlandMatchHero = dec.garlandMatchHero !== false;
  values.garlandBg = toHex(dec.garlandBg, DEFAULT_DECORATIONS.garlandBg);
  GARLAND_COLORS.forEach(({ key }) => {
    values[key] = toHex(dec[key], DEFAULT_DECORATIONS[key]);
  });
  GARLAND_SLIDERS.forEach(({ key }) => {
    values[key] = dec[key] ?? DEFAULT_DECORATIONS[key];
  });
  return values;
};

const getSparkleValues = (dec) => ({
  sparklesEnabled: Boolean(dec.sparklesEnabled),
  sparkleType: dec.sparkleType || DEFAULT_DECORATIONS.sparkleType,
  sparkleImage: UploadUtils.processUploadImage(dec.sparkleImage) || [],
  sparkleColor: toHex(dec.sparkleColor, DEFAULT_DECORATIONS.sparkleColor),
  sparkleIntensity: dec.sparkleIntensity || DEFAULT_DECORATIONS.sparkleIntensity,
  sparkleSpeed: dec.sparkleSpeed || DEFAULT_DECORATIONS.sparkleSpeed,
  sparkleSize: dec.sparkleSize ?? DEFAULT_DECORATIONS.sparkleSize,
  sparkleScope: dec.sparkleScope || DEFAULT_DECORATIONS.sparkleScope,
});

const requireImage = (_, files) =>
  UploadUtils.processUploadImage(files)?.[0]?.url
    ? Promise.resolve()
    : Promise.reject(new Error("Please upload an image"));

const isAdminUser = (user) =>
  (user?.roles || []).some((role) =>
    ["Super Admin", "Admin", "Full Admin Access"].includes(role.name)
  );

const AddTheme = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const { user } = useContext(UserContext);
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [previewColors, setPreviewColors] = useState(DEFAULT_COLORS);
  const [previewRadius, setPreviewRadius] = useState(12);
  const decorations = Form.useWatch(["tokens", "decorations"], form) || {};
  const themeName = Form.useWatch("theme_name", form) || "default";
  const isPictureGarland = decorations.garlandType === "image";
  const isCustomSparkle = decorations.sparkleType === "image";

  useEffect(() => {
    if (!isEdit || !isAdminUser(user)) return;

    const loadTheme = async () => {
      try {
        setLoading(true);
        const api = requests();
        const res = await api.get(`${endpoints.get_theme}/${id}`);
        const theme = res?.data;
        if (theme) {
          const mergedColors = { ...DEFAULT_COLORS, ...(theme.colors || {}) };
          const mergedDecorations = {
            ...DEFAULT_DECORATIONS,
            garlandAccentColor: mergedColors.primaryColor,
            garlandScope: theme.tokens?.decorations?.scope || "all",
            ...(theme.tokens?.decorations || {}),
          };
          form.setFieldsValue({
            name: theme.name,
            description: theme.description,
            theme_name: theme.theme_name || "default",
            assets: toFileLists(theme.assets),
            decorate_page: theme.decorate_page !== false,
            isActive: theme.isActive,
            colors: mergedColors,
            tokens: {
              borderRadius: theme.tokens?.borderRadius ?? 12,
              buttonBorderRadius: theme.tokens?.buttonBorderRadius ?? 8,
              customCss: theme.tokens?.customCss || "",
              decorations: mergedDecorations,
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
  }, [id, isEdit, user, form]);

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

      const rawDec = values.tokens?.decorations || {};
      const processedBanner = rawDec.bannerImage?.length
        ? UploadUtils.processUploadImage(rawDec.bannerImage)
        : [];
      const bannerImageUrl =
        processedBanner?.[0]?.url || rawDec.bannerImageUrl || "";
      const payload = {
        name: values.name,
        description: values.description,
        theme_name: values.theme_name,
        assets: toAssets(values.assets),
        decorate_page: values.decorate_page,
        isActive: Boolean(values.isActive),
        colors: normalizedColors,
        tokens: {
          borderRadius: values.tokens?.borderRadius ?? 12,
          buttonBorderRadius: values.tokens?.buttonBorderRadius ?? 8,
          customCss: values.tokens?.customCss || "",
          decorations: {
            enabled: Boolean(rawDec.enabled),
            scope: rawDec.scope || "all",
            bannerImage: rawDec.bannerImage || [],
            bannerImageUrl,
            ...getGarlandValues(rawDec),
            ...getSparkleValues(rawDec),
            bannerLink: rawDec.bannerLink || "",
            bannerText: rawDec.bannerText || "",
            bannerSubtext: rawDec.bannerSubtext || "",
            bannerBg: toHex(rawDec.bannerBg, DEFAULT_DECORATIONS.bannerBg),
            bannerTextColor: toHex(
              rawDec.bannerTextColor,
              DEFAULT_DECORATIONS.bannerTextColor
            ),
            ctaText: rawDec.ctaText || "",
            ctaBg: toHex(rawDec.ctaBg, DEFAULT_DECORATIONS.ctaBg),
            ctaTextColor: toHex(
              rawDec.ctaTextColor,
              DEFAULT_DECORATIONS.ctaTextColor
            ),
            countdownLabel: rawDec.countdownLabel || "",
            countdownTarget: rawDec.countdownTarget || "",
            bannerHeight: rawDec.bannerHeight ?? 160,
          },
        },
      };

      const api = requests();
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
                theme_name: "default",
                decorate_page: true,
                colors: DEFAULT_COLORS,
                tokens: {
                  borderRadius: 12,
                  buttonBorderRadius: 8,
                  customCss: "",
                  decorations: DEFAULT_DECORATIONS,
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

              <Form.Item
                label="Website Design"
                name="theme_name"
                extra="Decides which decorations the website shows. Standard adds none."
              >
                <Select
                  options={Object.entries(SITE_THEMES).map(([value, { label }]) => ({
                    value,
                    label,
                  }))}
                />
              </Form.Item>

              <Form.Item
                label="Page Decorations"
                name="decorate_page"
                valuePropName="checked"
                hidden={!hasDecorations(themeName)}
                extra="Decorates every section of the home page. Turn off to keep only the header, top banner, gift and skyline."
              >
                <Switch checkedChildren="On" unCheckedChildren="Off" />
              </Form.Item>

              <ThemePictures themeName={themeName} />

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

              <Title level={5} style={{ marginTop: 16, marginBottom: 16 }}>
                Top Garland
              </Title>
              {decorations.showStringLights && (
                <div
                  style={{ borderRadius: 8, overflow: "hidden", marginBottom: 16 }}
                >
                  <Garland
                    decorations={getGarlandValues(decorations)}
                    heroColor={previewColors.darkBg}
                  />
                </div>
              )}
              <Row gutter={16}>
                <Col xs={12} sm={8}>
                  <Form.Item
                    label="Show Garland"
                    name={["tokens", "decorations", "showStringLights"]}
                    valuePropName="checked"
                  >
                    <Switch checkedChildren="On" unCheckedChildren="Off" />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={8}>
                  <Form.Item
                    label="Garland Type"
                    name={["tokens", "decorations", "garlandType"]}
                  >
                    <Select
                      options={[
                        { value: "design", label: "Text & Ornaments" },
                        { value: "image", label: "My Own PNG Image" },
                      ]}
                    />
                  </Form.Item>
                </Col>
                <Col xs={12} sm={8}>
                  <Form.Item
                    label="Show Garland On"
                    name={["tokens", "decorations", "garlandScope"]}
                  >
                    <Select
                      options={[
                        { value: "all", label: "All Pages" },
                        { value: "home", label: "Home Page Only" },
                      ]}
                    />
                  </Form.Item>
                </Col>
                <Col xs={12} sm={8}>
                  <Form.Item
                    label="Animate"
                    name={["tokens", "decorations", "garlandAnimate"]}
                    valuePropName="checked"
                  >
                    <Switch checkedChildren="On" unCheckedChildren="Off" />
                  </Form.Item>
                </Col>
                <Col xs={12} sm={8}>
                  <Form.Item
                    label="Speed"
                    name={["tokens", "decorations", "garlandSpeed"]}
                  >
                    <Select
                      options={[
                        { value: "slow", label: "Slow" },
                        { value: "normal", label: "Normal" },
                        { value: "fast", label: "Fast" },
                      ]}
                    />
                  </Form.Item>
                </Col>
                <Col xs={12} sm={8}>
                  <Form.Item
                    label="Match Hero Background"
                    name={["tokens", "decorations", "garlandMatchHero"]}
                    valuePropName="checked"
                  >
                    <Switch checkedChildren="On" unCheckedChildren="Off" />
                  </Form.Item>
                </Col>
                <Col xs={12} sm={8}>
                  <Form.Item
                    label="Background Color"
                    name={["tokens", "decorations", "garlandBg"]}
                    hidden={decorations.garlandMatchHero !== false}
                  >
                    <ColorPicker showText format="hex" disabledAlpha />
                  </Form.Item>
                </Col>
              </Row>
              {/* Both groups stay mounted so switching type never loses settings. */}
              <div style={{ display: isPictureGarland ? "block" : "none" }}>
                <Form.Item
                  label="Garland Image"
                  name={["tokens", "decorations", "garlandPicture"]}
                  extra="PNG with a transparent background, up to 5 MB. A wide strip whose left and right edges match repeats without a visible join."
                  rules={
                    isPictureGarland && decorations.showStringLights
                      ? [{ validator: requireImage }]
                      : []
                  }
                  {...UploadUtils.formItemProps}
                >
                  <Upload {...UploadUtils.buttonPreviewProps}>
                    <UploadUtils.CardContent />
                  </Upload>
                </Form.Item>
                <Row gutter={24}>
                  <Col xs={24} sm={12}>
                    <Form.Item
                      label="Image Fit"
                      name={["tokens", "decorations", "garlandImageFit"]}
                    >
                      <Select
                        options={[
                          { value: "repeat", label: "Repeat across the page" },
                          { value: "stretch", label: "Stretch to full width" },
                          { value: "once", label: "Show once, centered" },
                        ]}
                      />
                    </Form.Item>
                  </Col>
                  <Col xs={24} sm={12}>
                    <Form.Item
                      label="Image Height (px)"
                      name={["tokens", "decorations", "garlandImageHeight"]}
                    >
                      <Slider min={30} max={200} />
                    </Form.Item>
                  </Col>
                </Row>
              </div>
              <div style={{ display: isPictureGarland ? "none" : "block" }}>
                <Row gutter={16}>
                  <Col xs={24} sm={8}>
                    <Form.Item
                      label="Hanging Text"
                      name={["tokens", "decorations", "garlandText"]}
                      extra="Leave empty to show HAPPY NEW YEAR."
                      rules={isPictureGarland ? [] : [
                        {
                          pattern: /^[A-Za-z0-9 ]*$/,
                          message: "Use English letters, numbers and spaces only",
                        },
                      ]}
                    >
                      <Input
                        maxLength={14}
                        showCount
                        placeholder="e.g., 2027 or DIWALI"
                      />
                    </Form.Item>
                  </Col>
                  <Col xs={12} sm={8}>
                    <Form.Item
                      label="Ornament"
                      name={["tokens", "decorations", "garlandOrnament"]}
                    >
                      <Select
                        options={[
                          { value: "star", label: "Stars" },
                          { value: "coin", label: "Rupee Coins" },
                          { value: "diya", label: "Diyas" },
                          { value: "heart", label: "Hearts" },
                          { value: "image", label: "My Own Image" },
                          { value: "none", label: "None" },
                        ]}
                      />
                    </Form.Item>
                  </Col>
                  <Col xs={12} sm={8}>
                    <Form.Item
                      label="Running Light"
                      name={["tokens", "decorations", "garlandGlint"]}
                      valuePropName="checked"
                    >
                      <Switch checkedChildren="On" unCheckedChildren="Off" />
                    </Form.Item>
                  </Col>
                </Row>
                <Form.Item
                  label="Ornament Image"
                  name={["tokens", "decorations", "garlandImage"]}
                  hidden={decorations.garlandOrnament !== "image"}
                  extra="A small square PNG with a transparent background works best."
                  rules={
                    !isPictureGarland && decorations.garlandOrnament === "image"
                      ? [{ validator: requireImage }]
                      : []
                  }
                  {...UploadUtils.formItemProps}
                >
                  <Upload {...UploadUtils.buttonPreviewProps}>
                    <UploadUtils.CardContent />
                  </Upload>
                </Form.Item>
                <Row gutter={16}>
                  {GARLAND_COLORS.map(({ key, label }) => (
                    <Col xs={12} sm={8} key={key}>
                      <Form.Item label={label} name={["tokens", "decorations", key]}>
                        <ColorPicker showText format="hex" disabledAlpha />
                      </Form.Item>
                    </Col>
                  ))}
                </Row>
                <Row gutter={24}>
                  {GARLAND_SLIDERS.map(({ key, label, min, max }) => (
                    <Col xs={24} sm={8} key={key}>
                      <Form.Item label={label} name={["tokens", "decorations", key]}>
                        <Slider min={min} max={max} />
                      </Form.Item>
                    </Col>
                  ))}
                </Row>
              </div>

              <Title level={5} style={{ marginTop: 16, marginBottom: 16 }}>
                Theme Banner
              </Title>
              <Row gutter={16}>
                <Col xs={24} sm={8}>
                  <Form.Item
                    label="Enable Banner"
                    name={["tokens", "decorations", "enabled"]}
                    valuePropName="checked"
                  >
                    <Switch checkedChildren="On" unCheckedChildren="Off" />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={8}>
                  <Form.Item
                    label="Show Banner On"
                    name={["tokens", "decorations", "scope"]}
                  >
                    <Select
                      options={[
                        { value: "all", label: "All Pages" },
                        { value: "home", label: "Home Page Only" },
                      ]}
                    />
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={16}>
                <Col xs={24} sm={12}>
                  <Form.Item
                    label="Upload Banner Image"
                    name={["tokens", "decorations", "bannerImage"]}
                    {...UploadUtils.formItemProps}
                    wrapperCol={{ span: 24 }}
                  >
                    <Upload {...UploadUtils.buttonPreviewProps}>
                      <UploadUtils.CardContent />
                    </Upload>
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12}>
                  <Form.Item
                    label="Or Banner Image URL"
                    name={["tokens", "decorations", "bannerImageUrl"]}
                  >
                    <Input placeholder="https://www.rapidmoney.in/uploads/banner.png" />
                  </Form.Item>
                  <Form.Item
                    label="Banner Click Link (Optional)"
                    name={["tokens", "decorations", "bannerLink"]}
                  >
                    <Input placeholder="e.g., /apply or https://www.rapidmoney.in/instant-personal-loan" />
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={16}>
                <Col xs={24} sm={12}>
                  <Form.Item
                    label="Banner Heading (Optional)"
                    name={["tokens", "decorations", "bannerText"]}
                  >
                    <Input placeholder="e.g., New year, new plans. Get going." />
                  </Form.Item>
                  <Form.Item
                    label="Banner Subtext (Optional)"
                    name={["tokens", "decorations", "bannerSubtext"]}
                  >
                    <Input placeholder="e.g., Here's to fresh starts and goals within reach." />
                  </Form.Item>
                </Col>
                <Col xs={12} sm={6}>
                  <Form.Item
                    label="Banner BG"
                    name={["tokens", "decorations", "bannerBg"]}
                  >
                    <ColorPicker showText format="hex" />
                  </Form.Item>
                </Col>
                <Col xs={12} sm={6}>
                  <Form.Item
                    label="Banner Text Color"
                    name={["tokens", "decorations", "bannerTextColor"]}
                  >
                    <ColorPicker showText format="hex" />
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={16}>
                <Col xs={24} sm={12}>
                  <Form.Item
                    label="Countdown Label (Optional)"
                    name={["tokens", "decorations", "countdownLabel"]}
                  >
                    <Input placeholder="e.g., New Year 2027 in" />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12}>
                  <Form.Item
                    label="Countdown Target Date & Time (ISO)"
                    name={["tokens", "decorations", "countdownTarget"]}
                  >
                    <Input placeholder="e.g., 2027-01-01T00:00:00+05:30" />
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={16}>
                <Col xs={24} sm={8}>
                  <Form.Item
                    label="CTA Button Text (Optional)"
                    name={["tokens", "decorations", "ctaText"]}
                  >
                    <Input placeholder="e.g., Apply Now" />
                  </Form.Item>
                </Col>
                <Col xs={12} sm={5}>
                  <Form.Item
                    label="CTA BG"
                    name={["tokens", "decorations", "ctaBg"]}
                  >
                    <ColorPicker showText format="hex" />
                  </Form.Item>
                </Col>
                <Col xs={12} sm={5}>
                  <Form.Item
                    label="CTA Text"
                    name={["tokens", "decorations", "ctaTextColor"]}
                  >
                    <ColorPicker showText format="hex" />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={6}>
                  <Form.Item
                    label="Banner Height (px)"
                    name={["tokens", "decorations", "bannerHeight"]}
                  >
                    <InputNumber min={48} max={240} style={{ width: "100%" }} />
                  </Form.Item>
                </Col>
              </Row>

              <Title level={5} style={{ marginTop: 16, marginBottom: 16 }}>
                Falling Sparkles
              </Title>
              <Row gutter={16}>
                <Col xs={24} sm={8}>
                  <Form.Item
                    label="Enable Falling Sparkles"
                    name={["tokens", "decorations", "sparklesEnabled"]}
                    valuePropName="checked"
                  >
                    <Switch checkedChildren="On" unCheckedChildren="Off" />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={8}>
                  <Form.Item
                    label="Sparkle Type"
                    name={["tokens", "decorations", "sparkleType"]}
                  >
                    <Select
                      options={[
                        { value: "star", label: "4-Point Sparkle" },
                        { value: "circle", label: "Glowing Orb" },
                        { value: "confetti", label: "Festive Confetti" },
                        { value: "snowflake", label: "Snowflake" },
                        { value: "petal", label: "Flower Petal" },
                        { value: "image", label: "Custom Uploaded Image" },
                      ]}
                    />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={8}>
                  <Form.Item
                    label="Show On"
                    name={["tokens", "decorations", "sparkleScope"]}
                  >
                    <Select
                      options={[
                        { value: "all", label: "All Pages" },
                        { value: "home", label: "Home Page Only" },
                      ]}
                    />
                  </Form.Item>
                </Col>
              </Row>

              <Form.Item
                label="Custom Sparkle Image"
                name={["tokens", "decorations", "sparkleImage"]}
                hidden={!isCustomSparkle}
                extra="Upload a small PNG/SVG with transparent background (e.g., star, diya, coin, snowflake)."
                rules={
                  isCustomSparkle && decorations.sparklesEnabled
                    ? [{ validator: requireImage }]
                    : []
                }
                {...UploadUtils.formItemProps}
              >
                <Upload {...UploadUtils.buttonPreviewProps}>
                  <UploadUtils.CardContent />
                </Upload>
              </Form.Item>

              <Row gutter={16}>
                <Col xs={12} sm={6}>
                  <Form.Item
                    label="Sparkle Color"
                    name={["tokens", "decorations", "sparkleColor"]}
                  >
                    <ColorPicker showText format="hex" disabledAlpha />
                  </Form.Item>
                </Col>
                <Col xs={12} sm={6}>
                  <Form.Item
                    label="Intensity"
                    name={["tokens", "decorations", "sparkleIntensity"]}
                  >
                    <Select
                      options={[
                        { value: "low", label: "Low (15)" },
                        { value: "medium", label: "Medium (30)" },
                        { value: "high", label: "High (50)" },
                      ]}
                    />
                  </Form.Item>
                </Col>
                <Col xs={12} sm={6}>
                  <Form.Item
                    label="Fall Speed"
                    name={["tokens", "decorations", "sparkleSpeed"]}
                  >
                    <Select
                      options={[
                        { value: "slow", label: "Slow" },
                        { value: "normal", label: "Normal" },
                        { value: "fast", label: "Fast" },
                      ]}
                    />
                  </Form.Item>
                </Col>
                <Col xs={12} sm={6}>
                  <Form.Item
                    label="Size (px)"
                    name={["tokens", "decorations", "sparkleSize"]}
                  >
                    <Slider min={8} max={36} />
                  </Form.Item>
                </Col>
              </Row>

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
