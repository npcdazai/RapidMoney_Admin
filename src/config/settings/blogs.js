import {  Button, Tag } from "antd";
import routes from "../../constants/routes";
import { useNavigate } from "react-router-dom";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import PermissionActionColumn from "../../components/PermissionActionColumn";

dayjs.extend(relativeTime);

const formatDate = (date) => {
  const createdDate = dayjs(date);
  const currentDate = dayjs();
  const diffHours = currentDate.diff(createdDate, "hour");

  if (diffHours < 24) {
    return createdDate.fromNow();
  } else {
    return createdDate.format("MMMM D, YYYY");
  }
};

export function NavButton({ record }) {
  const navigate = useNavigate();
  const handleNavigate = (brand) => {
    const data = {
      fieldName: "brands.name",
      relation: "$eqc",
      value: brand.name,
    };
    navigate(routes.PRODUCTS.path, { state: { data } });
  };

  return (
    <Button
      onClick={() => {
        handleNavigate(record);
      }}
      type="link"
    >
      <strong>
        {record?.products_count
          ? [
            record?.products_count,
            record?.products_count > 1 ? "products" : "product",
          ].join(" ")
          : "0 products"}
      </strong>
    </Button>
  );
}

const blogs = [
  {
    identifier: "id",
    label: "ID",
    allowedFilters: [
      {
        id: "$eq",
        name: "Equals",
        valueField: "text",
      },
      {
        id: "$ne",
        name: "Not Equals",
        valueField: "text",
      },
      {
        id: "$lt",
        name: "Less than",
        valueField: "text",
      },
      {
        id: "$gt",
        name: "Greater than",
        valueField: "text",
      },
      {
        id: "$lte",
        name: "Less than or equal to",
        valueField: "text",
      },
      {
        id: "$gte",
        name: "Greater than or equal to",
        valueField: "text",
      },
      {
        id: "$between",
        name: "Is Between",
        valueField: "text",
      },
    ],
    displayDefault: true,
    render: (value, record, index) => {
      return (
        // <AuthChecker
        //   notPermissionCase={value}
        //   permissions={[roleAndPermissions.BlogManagement.update]}
        //   // permissions={[roleAndPermissions.PageManagement.update]}
        // <Link
        //   to={routes.EDITBLOG.path.replace(":id", record.id)}
        //   className="table-cell-link"
        // >
          <b>{value}</b>
        // </Link>
        // </AuthChecker>
      );
    },
  },
  {
    identifier: "title",
    label: "Title",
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
        //   to={routes.EDITBLOG.path.replace(":id", record.id)}
        //   className="table-cell-link"
        // >
          <b>{value}</b>
        // </Link>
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
          Visible: "VISIBLE",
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
            (value ?? "").toLowerCase() === "visible"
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
    identifier: "publishedAt",
    label: "Published At",
    allowedFilters: [
      {
        id: "equal",
        name: "Equals",
        valueField: "datepicker",
      },
      {
        id: "not_equal",
        name: "Not Equals",
        valueField: "datepicker",
      },
      {
        id: "less_than",
        name: "Less than",
        valueField: "datepicker",
      },
      {
        id: "greater_than",
        name: "Greater than",
        valueField: "datepicker",
      },
      {
        id: "less_than_or_equal_to",
        name: "Less than or equal to",
        valueField: "datepicker",
      },
      {
        id: "greater_than_or_equal_to",
        name: "Greater than or equal to",
        valueField: "datepicker",
      },
      {
        id: "between",
        name: "Is Between",
        valueField: "rangepicker",
      },
    ],
    displayDefault: true,
    render: (value, record, index) => {
      return <span>{formatDate(value)}</span>;
    },
  },
  {
    identifier: "actions",
    label: "Actions",
    align: "center",
    allowedFilters: [],
    displayDefault: true,
    render: (value, record, index) => {
      return (
        <PermissionActionColumn
          record={record}
          module="blogs"
          editRoute={routes.EDITBLOG.path}
          editPermission="blogs.update"
          deletePermission="blogs.delete"
          editTooltip="Edit Blog"
          deleteTooltip="Delete Blog"
          deleteConfirmTitle="Delete Blog"
          deleteConfirmDescription="Are you sure you want to delete this blog? This action cannot be undone."
          showDelete={false}
        />
      );
    },
  },
];

export default blogs;
