import { Tag, Flex } from "antd";
import routes from "../../constants/routes";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import PermissionActionColumn from "../../components/PermissionActionColumn";
dayjs.extend(relativeTime);

const role = [
  {
    identifier: "id",
    label: "ID",
    allowedFilters: [],
    displayDefault: false,
    render: (value, record, index) => {
      return <span>{value}</span>;
    },
  },
  {
    identifier: "name",
    label: "Role Name",
    allowedFilters: [
      {
        id: "$eqc",
        name: "Equals",
        valueField: "text",
      },
      {
        id: "$nec",
        name: "Not Equals",
        valueField: "text",
      },
      {
        id: "$startsWithc",
        name: "Starts With",
        valueField: "text",
      },
      {
        id: "$endsWithc",
        name: "Ends With",
        valueField: "text",
      },
      {
        id: "$containsc",
        name: "Contains",
        valueField: "text",
      },
      {
        id: "$notContainsc",
        name: "Does Not Contain",
        valueField: "text",
      },
    ],
    displayDefault: true,
    render: (value, record, index) => {
      return (
        // <Link
        //   to={routes.EDIT_ROLE.path.replace(":id", record.id)}
        //   className="table-cell-link"
        // >
          <Flex align="center" gap={12}>
            <span style={{ fontWeight: 600 }}>{record.name}</span>
            {record.isSystem ? (
              <Tag color="blue">System</Tag>
            ) : (
              <Tag color="green">Custom</Tag>
            )}
          </Flex>
        // </Link>
      );
    },
  },
  {
    identifier: "description",
    label: "Description",
    allowedFilters: [
      {
        id: "$eqc",
        name: "Equals",
        valueField: "text",
      },
      {
        id: "$nec",
        name: "Not Equals",
        valueField: "text",
      },
      {
        id: "$startsWithc",
        name: "Starts With",
        valueField: "text",
      },
      {
        id: "$endsWithc",
        name: "Ends With",
        valueField: "text",
      },
      {
        id: "$containsc",
        name: "Contains",
        valueField: "text",
      },
      {
        id: "$notContainsc",
        name: "Does Not Contain",
        valueField: "text",
      },
    ],
    displayDefault: true,
    render: (value, record, index) => {
      return <span>{record.description || "-"}</span>;
    },
  },
  {
    identifier: "status",
    label: "Status",
    allowedFilters: [
      {
        id: "$eq",
        name: "Equals",
        valueField: "select",
        selectOptions: {
          Active: "ACTIVE",
          Inactive: "INACTIVE",
        },
      },
    ],
    displayDefault: true,
    align: "center",
    render: (value, record, index) => {
      return (
        <Tag
          color={
            (value ?? "").toLowerCase() === "active"
              ? "green"
              : (value ?? "").toLowerCase() === "inactive"
              ? "red"
              : "default"
          }
          className="status-tag"
          style={{ margin: 0 }}
        >
          {value}
        </Tag>
      );
    },
  },
  // {
  //   identifier: "isSystem",
  //   label: "System Role",
  //   allowedFilters: [
  //     {
  //       id: "$eq",
  //       name: "Equals",
  //       valueField: "select",
  //       selectOptions: {
  //         true: "YES",
  //         false: "NO",
  //       },
  //     },
  //   ],
  //   displayDefault: true,
  //   align: "center",
  //   render: (value, record, index) => {
  //     return (
  //       <Tag
  //         color={value ? "blue" : "default"}
  //         className="status-tag"
  //         style={{ margin: 0 }}
  //       >
  //         {value ? "Yes" : "No"}
  //       </Tag>
  //     );
  //   },
  // },
  {
    identifier: "permissions",
    label: "Permissions",
    allowedFilters: [],
    displayDefault: true,
    render: (value, record, index) => {
      const permissionCount = record.permissions?.length || 0;
      return (
        <span>
          {permissionCount} permission{permissionCount !== 1 ? "s" : ""}
        </span>
      );
    },
  },
  {
    identifier: "actions",
    label: "Actions",
    allowedFilters: [],
    displayDefault: true,
    align: "center",
    render: (value, record, index) => {
      return (
        <PermissionActionColumn
          record={record}
          module="roles"
          editRoute={routes.EDIT_ROLE.path}
          editPermission="roles.update"
          deletePermission="roles.delete"
          editTooltip="Edit Role"
          deleteTooltip="Delete Role"
          deleteConfirmTitle="Delete Role"
          deleteConfirmDescription="Are you sure you want to delete this role? This action cannot be undone."
          showDelete={false} // Removed delete option
        />
      );
    },
  },
];

export default role;
