import React, { useEffect, useState } from "react";
import PageHeader from "../../components/pageHeader";
import { Row, Col, Button, List, Spin, message, Tooltip, Tag, Badge, Typography, Card, Statistic } from "antd";
import { 
  EditOutlined, 
  EyeOutlined, 
  CheckCircleOutlined, 
  ClockCircleOutlined,
  ExclamationCircleOutlined,
  FileTextOutlined 
} from '@ant-design/icons';
import { formList } from "../../constants/formList";
import requests from "../../utilities/api";
import endpoints from "../../constants/endpoints";
import { UserContext } from "../../contexts/user";
import DiffChecker from "../../components/DiffChecker";

const { Text } = Typography;

// Example static data for pages
// const STATIC_PAGES = [
//   { id: 1, slug: "header", title: "Header" },
//   { id: 2, slug: "home", title: "Home Page" },
//   { id: 3, slug: "about-us", title: "About Us" },
//   { id: 4, slug: "product", title: "Product" },
//   { id: 5, slug: "contact-us", title: "Contact Us" },
//   { id: 6, slug: "lending-partners", title: "Lending Partners" },
//   { id: 7, slug: "career", title: "Career" },
//   { id: 8, slug: "faq", title: "FAQ" },
//   { id: 9, slug: "privacy-policy", title: "Privacy Policy" },
//   { id: 10, slug: "term-conditions", title: "Term & Conditions" },
//   { id: 11, slug: "footer", title: "Footer" },
// ];

const CMSlist = () => {
  const [selectedPage, setSelectedPage] = useState(null);
  const [listLoading, setListLoading] = useState(false);
  const [singlePageLoading, setSinglePageLoading] = useState(true);
  const [mode, setMode] = useState("");
  const [pages, setPages] = useState([]);
  const [slug, setSlug] = useState("")
  const [title, setTitle] = useState("")
  const [formFor, setFormFor] = useState("");
  
  // Approval workflow states
  const [diffModalVisible, setDiffModalVisible] = useState(false);
  const [selectedPageForApproval, setSelectedPageForApproval] = useState(null);
  const [diffData, setDiffData] = useState(null);
  const [approvalLoading, setApprovalLoading] = useState(false);

  // Permission checking functions
  const hasEditPermission = (user) => {
    if (!user || !user.roles || user.roles.length === 0) {
      return false;
    }
    
    const userPermissions = user.roles.reduce((permissions, role) => {
      if (role.permissions && Array.isArray(role.permissions)) {
        role.permissions.forEach(permission => {
          permissions.push(permission.slug);
        });
      }
      return permissions;
    }, []);
    
    return userPermissions.includes('cms.update') || userPermissions.includes('*');
  };

  const hasApprovalPermission = (user) => {
    if (!user || !user.roles || user.roles.length === 0) {
      return false;
    }
    
    const userPermissions = user.roles.reduce((permissions, role) => {
      if (role.permissions && Array.isArray(role.permissions)) {
        role.permissions.forEach(permission => {
          permissions.push(permission.slug);
        });
      }
      return permissions;
    }, []);
    
    return userPermissions.includes('cms.approve') || userPermissions.includes('*');
  };

  const getCMSPages = async () => {
    try {
      const api = requests();
      setListLoading(true);
      const response = await api.get(endpoints.get_cms_pages_list, { limit: -1 }, true);
      const sortedPages = response?.data?.sort((a, b) => a.id - b.id);
      setPages(sortedPages);
    } catch (error) {
      console.log(error);
      message.error('Failed to fetch CMS pages');
    } finally {
      setListLoading(false);
    }
  };

  const getCMSSinglePages = async (id) => {
    try {
      setSinglePageLoading(true);
      const api = requests();
      let response = await api.get([endpoints.get_cms_single_page_id, id].join("/"))
      console.log(response, "response from get single page");
      if (response.status === 200) {
        setFormFor(response?.data);
        setSinglePageLoading(false);
      } else {
        setFormFor("")
        setSinglePageLoading(false)
      }
    } catch (error) {
      setSinglePageLoading(false);
      message.error('Failed to fetch page details');
    }
  };

  const editLayout = async (data, title) => {
    try {
      console.log('=== EDIT LAYOUT DEBUG ===');
      console.log('Updating page ID:', formFor.id);
      console.log('New pageData:', data);
      console.log('Current formFor:', formFor);
      
      const api = requests();
      let response = await api.put(
        endpoints.update_cms_single_page.replace("id", formFor.id),
        {
          status: "Active",
          pageData: data,
        },
        true
      );

      console.log('Response from edit layout:', response);
      console.log('Response data:', response?.data);
      console.log('Response pageData:', response?.data?.pageData);
      
      if (response.status === 200) {
        // message.success(response.message);
        setPages(
          pages.map((i) => {
            if (i.id === response?.data.id) {
              // Update all relevant fields including pageData
              const updatedPage = {
                ...i,
                ...response.data,
                pageData: response.data.pageData,
                approvalStatus: response.data.approvalStatus,
                lastApprovedBy: response.data.lastApprovedBy,
                lastApprovedAt: response.data.lastApprovedAt
              };
              console.log('Updated page in state:', updatedPage);
              console.log('Updated pageData in state:', updatedPage.pageData);
              return updatedPage;
            }
            return i;
          })
        );
        setFormFor(response?.data);
        setMode("");
        
        // Check if the update was saved for approval or applied directly
        if (response?.data?.approvalStatus === 'Pending') {
          message.success('Changes saved for approval! The page is now pending review.');
        } else {
          message.success('Page updated successfully!');
        }
        
        // Refresh the page list to show updated approval status and Review button
        message.loading('Refreshing page list to show updated status...', 1.5);
        
        // Small delay to ensure backend has processed the update
        setTimeout(() => {
          getCMSPages();
          // Show additional info about what happened
          if (response?.data?.approvalStatus === 'Pending') {
            message.info('Page is now pending approval. Review button will appear shortly.');
          }
        }, 500);
      } else {
        // message.error(response.message);
        setMode("");
        setFormFor("");
      }
    } catch (error) {
      console.log(error);
      message.error('Failed to update page');
    }
  };

  // Approval workflow functions
  const handleViewDiff = async (page) => {
    try {
      setSelectedPageForApproval(page);
      setApprovalLoading(true);
      
      const api = requests();
      const response = await api.get([endpoints.get_cms_change_diff, page.id].join("/"), {}, true);
      
      console.log('API Response for diff:', response); // Debug log
      
      if (response.status === 200 && response.data) {
        setDiffData(response.data);
        setDiffModalVisible(true);
      } else {
        message.error('Failed to fetch change details: Invalid response format');
      }
    } catch (error) {
      console.error('Error fetching diff:', error);
      message.error('Failed to fetch change details: ' + (error.message || 'Unknown error'));
    } finally {
      setApprovalLoading(false);
    }
  };

      const handleApprove = async () => {
    try {
      setApprovalLoading(true);
      
      const api = requests();
      const response = await api.post(
        [endpoints.approve_cms_changes, selectedPageForApproval.id].join("/"),
        {},
        true
      );
      
      if (response.status === 200) {
        message.success('Changes approved successfully!');
        setDiffModalVisible(false);
        setDiffData(null);
        setSelectedPageForApproval(null);
        getCMSPages(); // Refresh the list
      } else {
        message.error(response.message || 'Failed to approve changes');
      }
    } catch (error) {
      console.error('Error approving changes:', error);
      message.error('Failed to approve changes');
    } finally {
      setApprovalLoading(false);
    }
  };

  const handleReject = async () => {
    try {
      setApprovalLoading(true);
      
      const api = requests();
      const response = await api.post(
        [endpoints.reject_cms_changes, selectedPageForApproval.id].join("/"),
        {},
        true
      );
      
      if (response.status === 200) {
        message.success('Changes rejected successfully!');
        setDiffModalVisible(false);
        setDiffData(null);
        setSelectedPageForApproval(null);
        getCMSPages(); // Refresh the list
      } else {
        message.error(response.message || 'Failed to reject changes');
      }
    } catch (error) {
      console.error('Error rejecting changes:', error);
      message.error('Failed to reject changes');
    } finally {
      setApprovalLoading(false);
    }
  };

  const closeDiffModal = () => {
    setDiffModalVisible(false);
    setDiffData(null);
    setSelectedPageForApproval(null);
  };

  const getApprovalStatusTag = (page) => {
    if (page.approvalStatus === 'Pending') {
      return (
        <Tag icon={<ClockCircleOutlined />} color="warning">
          Pending Approval
        </Tag>
      );
    } else if (page.approvalStatus === 'Rejected') {
      return (
        <Tag icon={<ExclamationCircleOutlined />} color="error">
          Rejected
        </Tag>
      );
    } else {
      return (
        <Tag icon={<CheckCircleOutlined />} color="success">
          Approved
        </Tag>
      );
    }
  };

  const canEditPage = (page, user) => {
    // Can't edit if page is pending approval
    if (page.approvalStatus === 'Pending') {
      return false;
    }
    return hasEditPermission(user);
  };

  // Calculate statistics
  const getPageStats = () => {
    const total = pages.length;
    const pending = pages.filter(p => p.approvalStatus === 'Pending').length;
    const approved = pages.filter(p => p.approvalStatus === 'Approved').length;
    const rejected = pages.filter(p => p.approvalStatus === 'Rejected').length;
    
    return { total, pending, approved, rejected };
  };

  useEffect(() => {
    getCMSPages();
  }, []);

  return (
    <UserContext.Consumer>
      {(context) => {
        const { user } = context;
        // const canEdit = hasEditPermission(user);
        const canApprove = hasApprovalPermission(user);
        const stats = getPageStats();
        
        return (
          <>
            <PageHeader title="CMS Pages List" />
            
            {/* Statistics Cards */}
            <Row gutter={[16, 16]} className="mt-4" style={{ marginBottom: "24px" }}>
              <Col span={6}>
                <Card>
                  <Statistic
                    title="Total Pages"
                    value={stats.total}
                    prefix={<FileTextOutlined />}
                    valueStyle={{ color: '#1890ff' }}
                  />
                </Card>
              </Col>
              <Col span={6}>
                <Card>
                  <Statistic
                    title="Pending Approval"
                    value={stats.pending}
                    prefix={<ClockCircleOutlined />}
                    valueStyle={{ color: '#faad14' }}
                  />
                </Card>
              </Col>
              <Col span={6}>
                <Card>
                  <Statistic
                    title="Approved"
                    value={stats.approved}
                    prefix={<CheckCircleOutlined />}
                    valueStyle={{ color: '#52c41a' }}
                  />
                </Card>
              </Col>
              <Col span={6}>
                <Card>
                  <Statistic
                    title="Rejected"
                    value={stats.rejected}
                    prefix={<ExclamationCircleOutlined />}
                    valueStyle={{ color: '#ff4d4f' }}
                  />
                </Card>
              </Col>
            </Row>

            <Row gutter={[24, 24]} className="mt-4">
              <Col span={8}>
                <List
                  size="small"
                  itemLayout="horizontal"
                  bordered
                  dataSource={pages}
                  header={
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <strong>Pages List</strong>
                      {stats.pending > 0 && canApprove && (
                        <Badge count={stats.pending} style={{ backgroundColor: '#faad14' }}>
                          <Tag color="warning">Pending</Tag>
                        </Badge>
                      )}
                    </div>
                  }
                  loading={listLoading}
                  renderItem={(item) => {
                    const isPending = item.approvalStatus === 'Pending';
                    const canEditThisPage = canEditPage(item, user);
                    
                    return (
                      <List.Item
                        style={item.slug === slug ? { background: "rgb(245 247 248)" } : {}}
                        actions={[
                          <Button
                            type="text"
                            size="small"
                            key="view"
                            icon={<EyeOutlined />}
                            onClick={() => {
                              setMode("View");
                              setSlug(item.slug)
                              setTitle(item.title)
                              getCMSSinglePages(item.id)
                              setSelectedPage(item);
                            }}
                            disabled={mode === "View" && selectedPage?.slug === item.slug}
                          >
                            View
                          </Button>,
                          
                          // Edit button - disabled for pending pages
                          <Tooltip 
                            title={
                              !canEditThisPage 
                                ? isPending 
                                  ? "Page is pending approval - cannot edit" 
                                  : "You don't have permission to edit"
                                : "Edit Page"
                            }
                          >
                            <Button
                              type="text"
                              size="small"
                              key="edit"
                              icon={<EditOutlined />}
                              onClick={() => {
                                if (canEditThisPage) {
                                  // Double-check that the page is still editable
                                  if (item.approvalStatus === 'Pending') {
                                    message.warning('This page is now pending approval and cannot be edited.');
                                    getCMSPages(); // Refresh to get latest status
                                    return;
                                  }
                                  
                                  setMode("Edit");
                                  setSlug(item.slug)
                                  setTitle(item.title)
                                  getCMSSinglePages(item.id)
                                  setSelectedPage(item);
                                }
                              }}
                              disabled={
                                (mode === "Edit" && selectedPage?.slug === item.slug) || 
                                !canEditThisPage
                              }
                            >
                              Edit
                            </Button>
                          </Tooltip>,

                          // Approval button - only for pending pages and users with approval permission
                          isPending && canApprove && (
                            <Button
                              type="primary"
                              size="small"
                              key="approve"
                              icon={<CheckCircleOutlined />}
                              onClick={() => handleViewDiff(item)}
                              loading={approvalLoading && selectedPageForApproval?.id === item.id}
                            >
                              Review
                            </Button>
                          )
                        ].filter(Boolean)}
                      >
                        <div style={{ width: '100%' }}>
                          <div style={{ marginBottom: 4 }}>
                            <strong>{item.title}</strong>
                          </div>
                          <div style={{ marginBottom: 4 }}>
                            <Text type="secondary" style={{ fontSize: '12px' }}>
                              Slug: {item.slug}
                            </Text>
                          </div>
                          <div>
                            {getApprovalStatusTag(item)}
                          </div>
                        </div>
                      </List.Item>
                    );
                  }}
                />
              </Col>
              <Col span={16}>
                {mode && slug && (
                  <Row>
                    <Col span={24}>
                      <FormToRender
                        key={formFor.id}
                        formFor={formFor || {}}
                        mode={mode}
                        editLayout={editLayout}
                        slug={slug}
                        title={title}
                        singlePageLoading={singlePageLoading}
                      />
                    </Col>
                  </Row>
                )}
              </Col>
            </Row>

            {/* Diff Checker Modal */}
            <DiffChecker
              visible={diffModalVisible}
              onClose={closeDiffModal}
              diffData={diffData}
              onApprove={handleApprove}
              onReject={handleReject}
              loading={approvalLoading}
            />
          </>
        );
      }}
    </UserContext.Consumer>
  );
};

const FormToRender = ({ formFor, mode, editLayout, slug, singlePageLoading, title }) => {
  const Component = formList[slug?.toUpperCase()];
  
  if (!Component) return <div style={{ padding: 24 }}>No form found for this page.</div>;
  
  return (
    <Spin
      spinning={singlePageLoading}
      size="large"
      style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "70vh" }}
    >
      <Component mode={mode} title={title} formFor={formFor || {}} editLayout={editLayout} />
    </Spin>
  );
};

export default CMSlist;