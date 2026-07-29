import React from "react";
import { Form, Input, Button, Typography, message } from "antd";
import withRouter from "../../utilities/withRouter";
import routes from "../../constants/routes";
import requests from "../../utilities/api";
import endpoints from "../../constants/endpoints";
// import Cookies from "js-cookie";
import { UserContext } from "../../contexts/user";
import FullLogo from "../../images/logo-dark.png";
// import FullLogo from "../../images/logo-dark.svg";

class PasswordReset extends React.Component {
  state = {
    loading: false,
    userEmail: null,
    resetToken: null,
  };
  componentDidMount() {
    let urlParams = new URLSearchParams(this.props.location.search);
    // let userEmail = urlParams.get("email");
    let resetToken = urlParams.get("token");
    if ([null, undefined, ""].includes(resetToken)) {
      message.error("Invalid Token");
      this.props.navigate(routes.LOGIN.path);
    } else {
      this.setState({
        // userEmail: userEmail,
        resetToken: resetToken,
      });
    }
  }
  handleSubmit = async (values) => {
    const api = requests();
    this.setState({ loading: true });
    try {
      let response = await api.post(
        endpoints.create_password,
        {
          token: this.state.resetToken,
          password: values.password,
          confirmPassword: values.confirm,
        },
        true
      );
      message.success(response.message);
    //   let result = await api.post(endpoints.login, {
    //     email: this.state.userEmail,
    //     password: values.password,
    //   });
    //   Cookies.set("infotainment-token", result.data.token);
    //   this.context.fetchUser(result.data.token);
      this.props.navigate(routes.LOGIN.path);
      this.setState({ loading: false });
    } catch (e) {
    //   message.error(e.message);
      this.setState({ loading: false });
    }
  };
  componentDidUpdate() {
    if (this.context.status === "loggedin") {
      this.props.navigate(routes.USERS.path);
    }
  }
  render() {
    return (
      <>
        <div className="login-container">
          <div className="login-card">
            <div>
              <img src={FullLogo} alt="logo" className="img-fluid logo"></img>
              <Typography.Title level={3} className="mt30 mb0">
                Create Password
              </Typography.Title>
              <Typography.Text type="secondary">
                set a new password for your account here
              </Typography.Text>
            </div>
            <Form
              layout="vertical"
              className="mt30"
              requiredMark="optional"
              onFinish={this.handleSubmit}
            >
              <Form.Item
                name="password"
                label="Password"
                rules={[
                  { required: true },
                  {
                    pattern:
                      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                    message:
                      "New Password must be at least 8 characters and include uppercase, lowercase, number, and special character!",
                  },
                ]}
                hasFeedback
              >
                <Input.Password
                  placeholder="Enter your password"
                  disabled={this.state.loading}
                  size="large"
                />
              </Form.Item>
              <Form.Item
                name="confirm"
                label="Confirm Password"
                dependencies={["password"]}
                hasFeedback
                rules={[
                  {
                    required: true,
                    message: "Please confirm your password!",
                  },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      if (!value || getFieldValue("password") === value) {
                        return Promise.resolve();
                      }
                      return Promise.reject(
                        new Error(
                          "The new password that you entered do not match!"
                        )
                      );
                    },
                  }),
                ]}
              >
                <Input.Password
                  placeholder="Confirm your password"
                  disabled={this.state.loading}
                  size="large"
                />
              </Form.Item>
              <Form.Item noStyle>
                <Button
                  loading={this.state.loading}
                  type="primary"
                  htmlType="submit"
                  block
                  className="mt10"
                >
                  Create Password
                </Button>
              </Form.Item>
            </Form>
          </div>
        </div>
      </>
    );
  }
}
PasswordReset.contextType = UserContext;
export default withRouter(PasswordReset);
