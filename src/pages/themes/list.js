import React, { useContext, useEffect, useState, useCallback } from "react";
import {
  Button,
  Card,
  Popconfirm,
  Result,
  Space,
  Switch,
  Table,
  Tag,
  Typography,
  message,
} from "antd";
import { PlusOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import PageHeader from "../../components/pageHeader";
import PermissionChecker from "../../components/PermissionChecker";
import { UserContext } from "../../contexts/user";
import requests from "../../utilities/api";
import endpoints from "../../constants/endpoints";
import routes from "../../constants/routes";
import { SITE_THEMES, hasDecorations } from "./siteThemes";

const { Text } = Typography;

const isAdminUser = (user) =>
  (user?.roles || []).some((role) =>
    ["Super Admin", "Admin", "Full Admin Access"].includes(role.name)
  );

const ThemesList = () => {
  const navigate = useNavigate();
  const { user } = useContext(UserContext);
  const [themes, setThemes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [savingId, setSavingId] = useState(null);

  const fetchThemes = useCallback(async () => {
    try {
      setLoading(true);
      const api = requests();
      const res = await api.get(endpoints.get_themes);
      setThemes(Array.isArray(res?.data) ? res.data : []);
    } catch (err) {
      console.error("Failed to fetch themes:", err);
      message.error("Failed to load themes");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isAdminUser(user)) {
      fetchThemes();
    }
  }, [user, fetchThemes]);

  const save = async (id, request, success) => {
    try {
      setSavingId(id);
      await request(requests());
      message.success(success);
      await fetchThemes();
    } catch (err) {
      console.error("Update theme failed:", err);
      message.error(err?.response?.data?.message || "Failed to update theme");
    } finally {
      setSavingId(null);
    }
  };

  const setActive = ({ id, name }, on) =>
    save(
      id,
      (api) =>
        on
          ? api.put(`${endpoints.activate_theme}/${id}`, {})
          : api.put(`${endpoints.update_theme}/${id}`, { isActive: false }),
      on ? `${name} is now on the website` : `${name} is off. The default theme is back.`
    );

  const setDecorations = ({ id }, on) =>
    save(
      id,
      (api) => api.put(`${endpoints.update_theme}/${id}`, { decorate_page: on }),
      on ? "Page decorations are on" : "Page decorations are off"
    );

  const handleDelete = async (id) => {
    try {
      const api = requests();
      await api.del(`${endpoints.delete_theme}/${id}`);
      message.success("Theme deleted successfully");
      fetchThemes();
    } catch (err) {
      console.error("Delete theme failed:", err);
      message.error(err?.response?.data?.message || "Failed to delete theme");
    }
  };

  if (!isAdminUser(user)) {
    return (
      <Result
        status="403"
        title="403 - Admin Access Required"
        subTitle="Only Admin users can view or customize website themes."
      />
    );
  }

  // With no theme switched on, the website shows the default one.
  const noneActive = !themes.some((theme) => theme.isActive);
  const isLive = (theme) => theme.isActive || (noneActive && theme.isDefault);

  const columns = [
    {
      title: "Theme Name",
      dataIndex: "name",
      key: "name",
      render: (text, record) => (
        <Space direction="vertical" size={2}>
          <Space>
            <Text strong>{text}</Text>
            {isLive(record) && <Tag color="green">Active</Tag>}
            {record.isDefault && <Tag color="blue">Default</Tag>}
          </Space>
          {record.description && (
            <Text type="secondary" style={{ fontSize: 12 }}>
              {record.description}
            </Text>
          )}
        </Space>
      ),
    },
    {
      title: "Design",
      dataIndex: "theme_name",
      key: "theme_name",
      render: (name) => SITE_THEMES[name]?.label || name || "-",
    },
    {
      title: "On Website",
      key: "isActive",
      render: (_, record) => (
        <PermissionChecker
          requiredPermissions={["themes.update"]}
          fallback={isLive(record) ? "On" : "Off"}
        >
          <Switch
            aria-label={`Show ${record.name} on the website`}
            checkedChildren="On"
            unCheckedChildren="Off"
            checked={isLive(record)}
            loading={savingId === record.id}
            // the default theme goes off by switching another one on
            disabled={record.isDefault && isLive(record)}
            onChange={(on) => setActive(record, on)}
          />
        </PermissionChecker>
      ),
    },
    {
      title: "Page Decorations",
      key: "decorate_page",
      render: (_, record) =>
        hasDecorations(record.theme_name) ? (
          <PermissionChecker
            requiredPermissions={["themes.update"]}
            fallback={record.decorate_page ? "On" : "Off"}
          >
            <Switch
              aria-label={`Decorate the page with ${record.name}`}
              checkedChildren="On"
              unCheckedChildren="Off"
              checked={record.decorate_page}
              loading={savingId === record.id}
              onChange={(on) => setDecorations(record, on)}
            />
          </PermissionChecker>
        ) : (
          "-"
        ),
    },
    {
      title: "Palette Preview",
      dataIndex: "colors",
      key: "colors",
      render: (colors = {}) => {
        const swatches = [
          { label: "Primary", value: colors.primaryColor },
          { label: "Secondary", value: colors.secondaryColor },
          { label: "Primary Button", value: colors.primaryBtnColor },
          { label: "Background", value: colors.background },
          { label: "Dark BG", value: colors.darkBg },
        ].filter((s) => s.value);

        return (
          <Space size={8}>
            {swatches.map((s) => (
              <span
                key={s.label}
                title={`${s.label}: ${s.value}`}
                style={{
                  display: "inline-block",
                  width: 22,
                  height: 22,
                  borderRadius: 6,
                  backgroundColor: s.value,
                  border: "1px solid #d9d9d9",
                }}
              />
            ))}
          </Space>
        );
      },
    },
    {
      title: "Last Updated",
      dataIndex: "updatedAt",
      key: "updatedAt",
      render: (date) => (date ? new Date(date).toLocaleString() : "-"),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space>
          <PermissionChecker requiredPermissions={["themes.update"]}>
            <Button
              size="small"
              icon={<EditOutlined />}
              onClick={() => navigate(`/edit-theme/${record.id}`)}
            >
              Edit
            </Button>
          </PermissionChecker>
          {!record.isActive && !record.isDefault && (
            <PermissionChecker requiredPermissions={["themes.delete"]}>
              <Popconfirm
                title="Delete this theme?"
                onConfirm={() => handleDelete(record.id)}
                okText="Delete"
                okButtonProps={{ danger: true }}
              >
                <Button size="small" danger icon={<DeleteOutlined />}>
                  Delete
                </Button>
              </Popconfirm>
            </PermissionChecker>
          )}
        </Space>
      ),
    },
  ];

  return (
    <PermissionChecker
      requiredPermissions={["themes.view"]}
      fallback={
        <Result
          status="403"
          title="403 - Unauthorized"
          subTitle="You do not have permission to access Themes."
        />
      }
    >
      <PageHeader
        title="Website Themes"
        actions={[
          <PermissionChecker key="add-theme" requiredPermissions={["themes.create"]}>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => navigate(routes.ADD_THEME.path)}
            >
              Add Theme
            </Button>
          </PermissionChecker>,
        ]}
      />
      <Card>
        <Table
          rowKey="id"
          columns={columns}
          dataSource={themes}
          loading={loading}
          pagination={{ pageSize: 10 }}
        />
      </Card>
    </PermissionChecker>
  );
};

export default ThemesList;
