import React, { useContext } from "react";
import { Result, Typography } from "antd";
import { SmileOutlined } from "@ant-design/icons";
import { UserContext } from "../../contexts/user";

const { Paragraph, Title } = Typography;

function getGreetingMessage() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good Morning";
  if (hour < 17) return "Good Afternoon";
  if (hour < 20) return "Good Evening";
  return "Hello";
}

export default function Dashboard() {
  const { user } = useContext(UserContext);
  const greeting = getGreetingMessage();
  const fullName = user ? `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim() : "";

  return (
    <div
      style={{
        height: "70vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
      }}
    >
      <Result
        icon={<SmileOutlined style={{ color: "#000000" }} />}
        title={
          <Title level={3}>
            {greeting}
            {fullName ? `, ${fullName}` : ""}!
          </Title>
        }
        subTitle={
          <Paragraph style={{ maxWidth: 600, margin: "0 auto" }}>
            Welcome back to <b>Rapid Money</b> — easy, and transparent financial solutions.
          </Paragraph>
        }
      />
    </div>
  );
}
