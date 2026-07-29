import React, { useState, useEffect } from "react";
import {
  Card,
  Table,
  Tag,
  Space,
  DatePicker,
  Select,
  Button,
  Row,
  Col,
  Tooltip,
} from "antd";
import {
  ReloadOutlined,
  FilterOutlined,
} from "@ant-design/icons";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import requests from "../../utilities/api";
import endpoints from "../../constants/endpoints";
import PermissionChecker from "../../components/PermissionChecker";

dayjs.extend(relativeTime);

const { RangePicker } = DatePicker;
const { Option } = Select;

const ActivityLogs = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [total, setTotal] = useState(0);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [filters, setFilters] = useState({
    module: undefined,
    action: undefined,
    entityType: undefined,
    userId: undefined,
    startDate: undefined,
    endDate: undefined,
  });

  useEffect(() => {
    const fetchLogs = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams({
          page: currentPage,
          limit: pageSize,
        });

        // Only add filters if they have values
        if (filters.module && filters.module !== "")
          params.append("module", filters.module);
        if (filters.action && filters.action !== "")
          params.append("action", filters.action);
        if (filters.entityType && filters.entityType !== "")
          params.append("entityType", filters.entityType);
        if (filters.userId && filters.userId !== "")
          params.append("userId", filters.userId);
        if (filters.startDate && filters.startDate !== "")
          params.append("startDate", filters.startDate);
        if (filters.endDate && filters.endDate !== "")
          params.append("endDate", filters.endDate);

        const response = await requests().get(
          `${endpoints.get_activity_logs}?${params}`
        );

        console.log("Activity logs response:", response); // Debug log

        if (response.data && response.data.data) {
          setLogs(response.data.data);
          setTotal(response.data.pagination.total);
        } else if (response.data) {
          // Handle case where response structure might be different
          setLogs(response.data);
          setTotal(response.pagination?.total || 0);
        }
      } catch (error) {
        console.error("Error fetching activity logs", error);
      } finally {
        setLoading(false);
      }
    };

    fetchLogs();
  }, [currentPage, pageSize, filters.module, filters.action, filters.entityType, filters.userId, filters.startDate, filters.endDate, refreshTrigger]);

  const handleTableChange = (paginationInfo, filters, sorter) => {
    setCurrentPage(paginationInfo.current);
    setPageSize(paginationInfo.pageSize);
  };

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value === "" ? undefined : value,
    }));
    setCurrentPage(1); // Reset to first page when filters change
  };

  const clearFilters = () => {
    setFilters({
      module: undefined,
      action: undefined,
      entityType: undefined,
      userId: undefined,
      startDate: undefined,
      endDate: undefined,
    });
    setCurrentPage(1); // Reset to first page when filters are cleared
  };

  // Disable future dates in date picker
  const disabledDate = (current) => {
    // Disable dates from tomorrow onwards
    return current && current > dayjs().endOf("day");
  };

  const getActionColor = (action) => {
    const colors = {
      create: "green",
      update: "blue",
      delete: "red",
      activate: "green",
      deactivate: "orange",
      login: "blue",
      logout: "red",
      "set-password": "purple",
      "password-reset": "purple",
      "role-assign": "cyan",
      "permission-assign": "magenta",
      approve: "green",
      reject: "red",
    };
    return colors[action] || "default";
  };

  const getModuleColor = (module) => {
    const colors = {
      users: "volcano",
      roles: "purple",
      blogs: "geekblue",
      cms: "orange",
      "blog-categories": "cyan",
      tags: "magenta",
    };
    return colors[module] || "default";
  };

  const columns = [
    {
      title: "User",
      dataIndex: "user",
      key: "user",
      render: (user) => (
        <Space>
          {/* <Avatar size="small" style={{ backgroundColor: '#1890ff' }}>
            {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
          </Avatar> */}
          <b>{user ? `${user.firstName} ${user.lastName}` : "Unknown"}</b>
        </Space>
      ),
      width: 150,
    },
    {
      title: "Action",
      dataIndex: "action",
      key: "action",
      align: "center",
      render: (action) => (
        <Tag color={getActionColor(action)}>
          {/* {action.charAt(0).toUpperCase() + action.slice(1)} */}
          {action.toUpperCase()}
        </Tag>
      ),
      width: 200,
    },
    {
      title: "Module",
      dataIndex: "module",
      key: "module",
      align: "center",
      render: (module) => (
        <Tag color={getModuleColor(module)}>
          {/* {module.charAt(0).toUpperCase() + module.slice(1)} */}
          {module.toUpperCase()}
        </Tag>
      ),
      width: 120,
    },
    {
      title: "Entity",
      dataIndex: "entityName",
      key: "entityName",
      render: (entityName, record) => (
        <Space direction="vertical" size="small">
          <span>{entityName || (record.user ? `${record.user.firstName} ${record.user.lastName}` : "Unknown")}</span>
          <small style={{ color: "#666" }}>
            {record.entityType} #{record.entityId}
          </small>
        </Space>
      ),
      width: 250,
    },
    {
      title: "Description",
      dataIndex: "description",
      key: "description",
      render: (description) => (
        <Tooltip title={description}>
          <span style={{ maxWidth: 200, display: "inline-block" }}>
            {description}
          </span>
        </Tooltip>
      ),
      ellipsis: true,
    },
    {
      title: "IP Address",
      dataIndex: "ipAddress",
      key: "ipAddress",
      width: 140,
      align: "center",
      render: (ip) => ip || "N/A",
    },
    {
      title: "Timestamp",
      dataIndex: "createdAt",
      key: "createdAt",
      width: 150,
      align: "right",
      render: (timestamp) => (
        <Tooltip title={dayjs(timestamp).format("YYYY-MM-DD HH:mm:ss")}>
          <span>{dayjs(timestamp).fromNow()}</span>
        </Tooltip>
      ),
      // sorter: true
    },
  ];

  return (
    <PermissionChecker requiredPermissions={["activity-logs.view"]}>
      <div style={{ padding: "24px" }}>
        <Card
          title="Activity Logs"
          type="inner"
          extra={
            <Button
              icon={<ReloadOutlined />}
              onClick={() => {
                // Re-fetch logs when refresh button is clicked
                setCurrentPage(1);
                setRefreshTrigger(prev => prev + 1); // Trigger re-fetch
              }}
              loading={loading}
            >
              Refresh
            </Button>
          }
        >
          {/* Filters */}
          <Card size="small" style={{ marginBottom: 16 }}>
            <Row gutter={[16, 16]} align="middle" justify="end">
              <Col xs={24} sm={12} md={6}>
                <Select
                  placeholder="Select Module"
                  value={filters.module}
                  onChange={(value) => handleFilterChange("module", value)}
                  allowClear
                  style={{ width: "100%" }}
                >
                  <Option value="users">Users</Option>
                  <Option value="roles">Roles</Option>
                  <Option value="blogs">Blogs</Option>
                  <Option value="cms">CMS</Option>
                  {/* <Option value="blog-categories">Blog Categories</Option>
                  <Option value="tags">Tags</Option> */}
                </Select>
              </Col>

              <Col xs={24} sm={12} md={6}>
                <Select
                  placeholder="Select Action"
                  value={filters.action}
                  onChange={(value) => handleFilterChange("action", value)}
                  allowClear
                  style={{ width: "100%" }}
                >
                  <Option value="create">Create</Option>
                  <Option value="update">Update</Option>
                  <Option value="delete">Delete</Option>
                  {/* <Option value="activate">Activate</Option>
                  <Option value="deactivate">Deactivate</Option> */}
                  <Option value="login">Login</Option>
                  <Option value="logout">Logout</Option>
                  <Option value="set-password">Set Password</Option>
                  <Option value="password-reset">Password Reset</Option>
                  {/* <Option value="password-reset">Password Reset</Option> */}
                  {/* <Option value="role-assign">Role Assign</Option>
                  <Option value="permission-assign">Permission Assign</Option> */}
                  <Option value="approve">Approve</Option>
                  <Option value="reject">Reject</Option>
                </Select>
              </Col>

              <Col xs={24} sm={12} md={6}>
                <RangePicker
                  style={{ width: "100%" }}
                  value={
                    filters.startDate && filters.endDate
                      ? [dayjs(filters.startDate), dayjs(filters.endDate)]
                      : null
                  }
                  onChange={(dates) => {
                    if (dates) {
                      handleFilterChange(
                        "startDate",
                        dates[0]?.format("YYYY-MM-DD")
                      );
                      handleFilterChange(
                        "endDate",
                        dates[1]?.format("YYYY-MM-DD")
                      );
                    } else {
                      handleFilterChange("startDate", undefined);
                      handleFilterChange("endDate", undefined);
                    }
                  }}
                  disabledDate={disabledDate}
                />
              </Col>

              <Col xs={24} sm={12} md={6}>
                <Space>
                  <Button icon={<FilterOutlined />} onClick={clearFilters}>
                    Clear
                  </Button>
                </Space>
              </Col>
            </Row>
          </Card>

          {/* Table */}
          <Table
            columns={columns}
            dataSource={logs}
            rowKey="id"
            loading={loading}
            pagination={{
              current: currentPage,
              pageSize: pageSize,
              total: total,
              showSizeChanger: true,
              showQuickJumper: true,
              showTotal: (total, range) =>
                `${range[0]}-${range[1]} of ${total} items`,
            }}
            onChange={handleTableChange}
            scroll={{ x: 1000 }}
          />
        </Card>
      </div>
    </PermissionChecker>
  );
};

export default ActivityLogs;
