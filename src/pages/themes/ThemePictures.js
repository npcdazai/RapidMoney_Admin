import React from "react";
import { Card, Col, Form, Row, Typography, Upload } from "antd";
import UploadUtils from "../../utilities/uploadUtils";
import { SITE_THEMES, originalPicture } from "./siteThemes";

const { Text, Title } = Typography;

const uploadFinished = (_, files) =>
  !files?.length || UploadUtils.processUploadImage(files)?.[0]?.url
    ? Promise.resolve()
    : Promise.reject(new Error("Wait for the upload to finish, or remove it"));

/** Saved pictures -> the file lists the form works with. */
export const toFileLists = (assets) =>
  Object.fromEntries(
    Object.entries(assets || {}).map(([key, { url, name }]) => [
      key,
      [{ uid: key, name: name || key, url, status: "done" }],
    ])
  );

/** File lists -> { picture: { url, name } }, leaving out the originals. */
export const toAssets = (fileLists) =>
  Object.fromEntries(
    Object.entries(fileLists || {})
      .map(([key, files]) => [key, UploadUtils.processUploadImage(files)?.[0]])
      .filter(([, file]) => file?.url)
      .map(([key, { url, name }]) => [key, { url, name }])
  );

/** One upload per picture of the design; an empty one uses the original. */
const ThemePictures = ({ themeName }) => {
  const pictures = SITE_THEMES[themeName]?.pictures || [];
  if (!pictures.length) return null;

  return (
    <>
      <Title level={5} style={{ marginTop: 16, marginBottom: 4 }}>
        Theme Pictures
      </Title>
      <Text type="secondary">
        The originals are used until you upload your own. Remove an upload to go
        back to the original. PNG or WebP with a transparent background, up to 5 MB.
      </Text>
      <Row gutter={[16, 16]} style={{ marginTop: 16, marginBottom: 24 }}>
        {pictures.map(({ key, label, hint, frames = 1 }) => (
          <Col xs={24} sm={12} key={key}>
            <Card size="small" title={label} style={{ height: "100%" }}>
              <div style={{ display: "flex", gap: 16 }}>
                <div>
                  <Text type="secondary">Original</Text>
                  <div
                    role="img"
                    aria-label={`Original ${label}`}
                    style={{
                      width: 102,
                      height: 102,
                      marginTop: 4,
                      borderRadius: 8,
                      border: "1px solid #d9d9d9",
                      // animated pictures are strips: show the first frame
                      background: `#f1edff url("${originalPicture(themeName, key)}") ${
                        frames > 1
                          ? `0 0 / 100% ${frames * 100}%`
                          : "center / contain"
                      } no-repeat`,
                    }}
                  />
                </div>
                <div>
                  <Text type="secondary">Yours</Text>
                  <Form.Item
                    name={["assets", key]}
                    rules={[{ validator: uploadFinished }]}
                    style={{ marginTop: 4, marginBottom: 0 }}
                    {...UploadUtils.formItemProps}
                  >
                    <Upload {...UploadUtils.buttonPreviewProps}>
                      <UploadUtils.CardContent padding={0} />
                    </Upload>
                  </Form.Item>
                </div>
              </div>
              <Text type="secondary" style={{ fontSize: 12 }}>
                {hint}
              </Text>
            </Card>
          </Col>
        ))}
      </Row>
    </>
  );
};

export default ThemePictures;
