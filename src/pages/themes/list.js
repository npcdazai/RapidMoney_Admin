import React, { useContext, useEffect, useState, useCallback } from "react";
import {
  Button,
  Card,
  Popconfirm,
  Result,
  Space,
  Table,
  Tag,
  Typography,
  message,
} from "antd";
import { PlusOutlined, CheckCircleOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import PageHeader from "../../components/pageHeader";
import PermissionChecker from "../../components/PermissionChecker";
import { UserContext } from "../../contexts/user";
import requests from "../../utilities/api";
import endpoints from "../../constants/endpoints";
import routes from "../../constants/routes";

const { Text } = Typography;

const isAdminUser = (user) =>
  (user?.roles || []).some((role) =>
    ["Super Admin", "Admin", "Full Admin Access"].includes(role.name)
  );

const ThemesList = () => {
  const navigate = useNavigate();
  const { user, token } = useContext(UserContext);
  const [themes, setThemes] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchThemes = useCallback(async () => {
    try {
      setLoading(true);
      const api = requests(token);
      const res = await api.get(endpoints.get_themes);
      setThemes(res?.data?.data || []);
    } catch (err) {
      console.error("Failed to fetch themes:", err);
      message.error("Failed to load themes");
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    if (token && isAdminUser(user)) {
      fetchThemes();
    }
  }, [token, user, fetchThemes]);

  const handleActivate = async (id) => {
    try {
      const api = requests(token);
      await api.put(`${endpoints.activate_theme}/${id}`, {});
      message.success("Theme activated successfully");
      fetchThemes();
    } catch (err) {
      console.error("Activate theme failed:", err);
      message.error(err?.response?.data?.message || "Failed to activate theme");
    }
  };

  const handleDelete = async (id) => {
    try {
      const api = requests(token);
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

  const columns = [
    {
      title: "Theme Name",
      dataIndex: "name",
      key: "name",
      render: (text, record) => (
        <Space direction="vertical" size={2}>
          <Space>
            <Text strong>{text}</Text>
            {record.isActive && <Tag color="green">Active</Tag>}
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
          {!record.isActive && (
            <PermissionChecker requiredPermissions={["themes.update"]}>
              <Button
                type="primary"
                size="small"
                icon={<CheckCircleOutlined />}
                onClick={() => handleActivate(record.id)}
              >
                Activate
              </Button>
            </PermissionChecker>
          )}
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
        extra={
          <PermissionChecker requiredPermissions={["themes.create"]}>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => navigate(routes.ADD_THEME.path)}
            >
              Add Theme
            </Button>
          </PermissionChecker>
        }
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
