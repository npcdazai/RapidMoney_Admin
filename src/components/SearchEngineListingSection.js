import React from "react";
import { Card, Form, Input, Upload, Popover, Button, message } from "antd";
import { QuestionCircleOutlined } from "@ant-design/icons";
import UploadUtils from "../utilities/uploadUtils";

const { TextArea } = Input;

const extractJsonLdBlocks = (rawValue = "") => {
  const text = String(rawValue || "").trim();
  if (!text) return [];

  const scriptRegex = /<script\b[^>]*>([\s\S]*?)<\/script>/gi;
  const blocks = [];
  let match = null;

  while ((match = scriptRegex.exec(text)) !== null) {
    const inner = String(match?.[1] || "").trim();
    if (inner) blocks.push(inner);
  }

  return blocks;
};

const parseSchemaInput = (schemaValue) => {
  const trimmed = schemaValue?.trim();
  if (!trimmed) return null;

  const scriptBlocks = extractJsonLdBlocks(trimmed);
  if (scriptBlocks.length) {
    const parsedBlocks = scriptBlocks.map((block) => JSON.parse(block));
    const hasInvalid = parsedBlocks.some(
      (item) => !item || typeof item !== "object"
    );

    if (hasInvalid) {
      throw new Error("Schema must be a JSON object or array.");
    }

    return parsedBlocks.length === 1 ? parsedBlocks[0] : parsedBlocks;
  }

  const parsed = JSON.parse(trimmed);
  if (!parsed || typeof parsed !== "object") {
    throw new Error("Schema must be a JSON object or array.");
  }

  return parsed;
};

const SearchEngineListingSection = ({
  metaTitleName = ["seoSetting", "meta_title"],
  metaDescriptionName = ["seoSetting", "meta_description"],
  featureImageName = ["seoSetting", "feature_image"],
  schemaName = ["schemaData"],
  featureImageLabel = "Feature Image",
  featureImagePopover = "1200 x 675 OR 1600 x 900",
}) => {
  const form = Form.useFormInstance();

  const handleSchemaUpload = (file) => {
    const reader = new FileReader();

    reader.onload = (event) => {
      try {
        const fileText = String(event?.target?.result || "");
        const parsedSchema = parseSchemaInput(fileText);
        const formattedSchema = JSON.stringify(parsedSchema, null, 2);
        form?.setFieldValue?.(schemaName, formattedSchema);
        message.success(`${file.name} uploaded successfully.`);
      } catch (error) {
        message.error(error?.message || "Invalid schema JSON.");
      }
    };

    reader.onerror = () => {
      message.error("Unable to read schema file.");
    };

    reader.readAsText(file);
    return Upload.LIST_IGNORE;
  };

  return (
    <Card
      title="Search Engine Listing"
      type="inner"
      size="small"
    >
      <Form.Item
        label="Meta Title"
        name={metaTitleName}
        rules={[{ required: true, message: "This field is required" }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        label="Meta Description"
        name={metaDescriptionName}
        rules={[{ required: true, message: "This field is required" }]}
      >
        <TextArea />
      </Form.Item>
      <Form.Item
        label={
          <span>
            {featureImageLabel}{" "}
            <Popover placement="right" title="W * H" content={featureImagePopover}>
              <QuestionCircleOutlined />
            </Popover>
          </span>
        }
        name={featureImageName}
        {...UploadUtils.formItemProps}
        wrapperCol={{ span: 24 }}
      >
        <Upload {...UploadUtils.buttonPreviewProps}>
          <UploadUtils.CardContent />
        </Upload>
      </Form.Item>
      <Form.Item
        label="Structured Data (JSON-LD)"
        name={schemaName}
        extra="Paste JSON object/array or upload a .json file. This overrides page-level fallback schema."
        rules={[
          {
            validator: (_, value) => {
              if (!value?.trim()) {
                return Promise.resolve();
              }

              try {
                parseSchemaInput(value);
                return Promise.resolve();
              } catch (error) {
                return Promise.reject(new Error(error?.message || "Enter valid JSON."));
              }
            },
          },
        ]}
      >
        <TextArea
          rows={8}
          placeholder='{"@context":"https://schema.org","@type":"WebPage"} or [{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[]}]'
        />
      </Form.Item>
      <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
        <Upload
          accept=".json,application/json"
          showUploadList={false}
          beforeUpload={handleSchemaUpload}
        >
          <Button type="dashed">Upload Schema JSON</Button>
        </Upload>
        <Button danger onClick={() => form?.setFieldValue?.(schemaName, "")}>
          Clear Schema
        </Button>
      </div>
    </Card>
  );
};

export default SearchEngineListingSection; 
