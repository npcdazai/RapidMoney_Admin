import { message } from 'antd';

/**
 * Utility functions for handling CMS approval workflow
 */

/**
 * Shows appropriate message based on user's approval permission
 * @param {boolean} hasApprovalPermission - Whether user can approve changes
 * @param {string} action - The action being performed (create, update, etc.)
 */
export const showApprovalMessage = (hasApprovalPermission, action = 'update') => {
  if (hasApprovalPermission) {
    message.success(`${action} completed successfully!`);
  } else {
    message.success(`${action} saved for approval. Changes will be applied once approved by an authorized user.`);
  }
};

/**
 * Shows error message for approval-related issues
 * @param {string} error - Error message
 * @param {boolean} isApprovalError - Whether this is an approval-specific error
 */
export const showApprovalError = (error, isApprovalError = false) => {
  if (isApprovalError) {
    message.error(`Approval Error: ${error}`);
  } else {
    message.error(error);
  }
};

/**
 * Gets the approval status display text
 * @param {string} status - Approval status
 * @returns {string} Display text
 */
export const getApprovalStatusText = (status) => {
  switch (status) {
    case 'Approved':
      return 'Approved';
    case 'Pending':
      return 'Pending Approval';
    case 'Rejected':
      return 'Rejected';
    default:
      return 'Unknown';
  }
};

/**
 * Gets the approval status color for UI elements
 * @param {string} status - Approval status
 * @returns {string} Color value
 */
export const getApprovalStatusColor = (status) => {
  switch (status) {
    case 'Approved':
      return 'success';
    case 'Pending':
      return 'warning';
    case 'Rejected':
      return 'error';
    default:
      return 'default';
  }
};

/**
 * Checks if a page can be edited based on approval status
 * @param {Object} page - Page object
 * @returns {boolean} Whether page can be edited
 */
export const canEditPage = (page) => {
  return page.approvalStatus !== 'Pending';
};

/**
 * Gets tooltip text for edit button based on page status and user permissions
 * @param {Object} page - Page object
 * @param {boolean} hasEditPermission - Whether user has edit permission
 * @returns {string} Tooltip text
 */
export const getEditButtonTooltip = (page, hasEditPermission) => {
  if (!hasEditPermission) {
    return "You don't have permission to edit";
  }
  
  if (page.approvalStatus === 'Pending') {
    return "Page is pending approval - cannot edit";
  }
  
  return "Edit Page";
};

/**
 * Formats the approval request information for display
 * @param {Object} pendingChanges - Pending changes object
 * @returns {string} Formatted text
 */
export const formatApprovalRequest = (pendingChanges) => {
  if (!pendingChanges) return '';
  
  const { requestedByUser, requestedAt, changes } = pendingChanges;
  const date = requestedAt ? new Date(requestedAt).toLocaleString() : 'Unknown time';
  
  return `Requested by ${requestedByUser || 'Unknown user'} on ${date}`;
};

/**
 * Gets the number of pending changes
 * @param {Object} pendingChanges - Pending changes object
 * @returns {number} Number of changes
 */
export const getPendingChangesCount = (pendingChanges) => {
  if (!pendingChanges || !pendingChanges.changes) return 0;
  return Array.isArray(pendingChanges.changes) ? pendingChanges.changes.length : 0;
}; 