// import AuthChecker from "../../components/authChecker";
import { Tag, Avatar, Flex } from "antd";
import routes from "../../constants/routes";
// import roleAndPermissions from "../../constants/permissions";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import PermissionActionColumn from "../../components/PermissionActionColumn";
dayjs.extend(relativeTime);

// const formatDate = (date) => {
//   const createdDate = dayjs(date);
//   const currentDate = dayjs();
//   const diffHours = currentDate.diff(createdDate, "hour");

//   if (diffHours < 24) {
//     return createdDate.fromNow();
//   } else {
//     return createdDate.format("MMMM D, YYYY");
//   }
// };

const user = [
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
    label: "User Name",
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
      const randomColor = "#BFBFBF";
    //   console.log(record);
      return (
        // <Link
        //   to={routes.EDIT_USER.path.replace(":id", record.id)}
        //   className="table-cell-link"
        // >
          <Flex align="center" gap={12}>
            {record?.profileImg?.[0]?.url  ? (
              <Avatar src={record?.profileImg?.[0]?.url} />
            ) : (
              <Avatar style={{ backgroundColor: randomColor }}>
                {record?.firstName?.charAt(0).toUpperCase()}
                {record?.lastName?.charAt(0).toUpperCase()}
              </Avatar>
            )}
            <b>{record?.firstName + " " + record?.lastName}</b>
          </Flex>
        // </Link>
      );
    },
  },
  
  {
    identifier: "email",
    label: "Email",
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
      return <span>{record.email}</span>;
    },
  },
  {
    identifier: "roles",
    label: "Role",
    allowedFilters: [],
    displayDefault: true,
    align: "center",
    render: (value, record, index) => {
      const roles = record.roles || [];
      if (roles.length === 0) {
        return <span style={{ color: '#999' }}>No roles assigned</span>;
      }
      
      const getRoleColor = (roleName) => {
        switch (roleName) {
          case 'Super Admin':
            return 'red';
          case 'Admin':
            return 'orange';
          case 'Content Manager':
            return 'purple';
          default:
            return 'blue'; // Custom roles
        }
      };

      return (
        <Flex gap={4} wrap align="center" justify="center">
          {roles.map((role, idx) => (
            <Tag key={idx} color={getRoleColor(role.name)} style={{ margin: 0 }}>
              {role.name}
            </Tag>
          ))}
        </Flex>
      );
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
          InActive: "INACTIVE",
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
          module="users"
          editRoute={routes.EDIT_USER.path}
          editPermission="users.update"
          deletePermission="users.delete"
          editTooltip="Edit User"
          deleteTooltip="Delete User"
          deleteConfirmTitle="Delete User"
          deleteConfirmDescription="Are you sure you want to delete this user? This action cannot be undone."
          showEdit={true}
          showDelete={false}
        />
      );
    },
  },
  
];

export default user;
