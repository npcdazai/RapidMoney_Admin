import React from 'react';
import { Button, Space, Tooltip, Popconfirm } from 'antd';
import { FaRegEdit } from 'react-icons/fa';
import { RiDeleteBinLine } from 'react-icons/ri';
import { UserContext } from '../contexts/user'; 
import { Link } from 'react-router-dom';

const PermissionActionColumn = ({ 
  record, 
  module, 
  onEdit, 
  onDelete, 
  editRoute,
  showEdit = true,
  showDelete = true,
  editPermission = null,
  deletePermission = null,
  editTooltip = "Edit",
  deleteTooltip = "Delete",
  deleteConfirmTitle = "Are you sure you want to delete this item?",
  deleteConfirmDescription = "This action cannot be undone."
}) => {
  return (
    <UserContext.Consumer>
      {(context) => {
        const { user } = context;
        
        // If no user or no roles, don't show any actions
        if (!user || !user.roles || user.roles.length === 0) {
          return null;
        }

        // Extract all permissions from user's roles
        const userPermissions = user.roles.reduce((permissions, role) => {
          if (role.permissions && Array.isArray(role.permissions)) {
            role.permissions.forEach(permission => {
              permissions.push(permission.slug);
            });
          }
          return permissions;
        }, []);

        // Check if user has specific permission
        const hasPermission = (permission) => {
          if (!permission) return true; // If no permission specified, allow
          return userPermissions.includes(permission) || userPermissions.includes('*');
        };

        // Determine permissions based on module if not explicitly provided
        const getEditPermission = () => {
          if (editPermission) return editPermission;
          return `${module}.update`;
        };

        const getDeletePermission = () => {
          if (deletePermission) return deletePermission;
          return `${module}.delete`;
        };

        const canEdit = hasPermission(getEditPermission());
        const canDelete = hasPermission(getDeletePermission());

        return (
          <Space size="small">
            {showEdit && (
              <Tooltip title={canEdit ? editTooltip : "You don't have permission to edit"}>
                {editRoute ? (
                  canEdit ? (
                    <Link to={editRoute.replace(':id', record.id)}>
                      <Button 
                        type="text" 
                        size="small" 
                        icon={<FaRegEdit size={14} />}
                      />
                    </Link>
                  ) : (
                    <Button 
                      type="text" 
                      size="small" 
                      icon={<FaRegEdit size={14} />}
                      disabled
                    />
                  )
                ) : (
                  <Button 
                    type="text" 
                    size="small" 
                    icon={<FaRegEdit size={14} />}
                    onClick={() => canEdit && onEdit && onEdit(record)}
                    disabled={!canEdit}
                  />
                )}
              </Tooltip>
            )}
            
            {showDelete && (
              <Tooltip title={canDelete ? deleteTooltip : "You don't have permission to delete"}>
                {canDelete ? (
                  <Popconfirm
                    title={deleteConfirmTitle}
                    description={deleteConfirmDescription}
                    onConfirm={() => onDelete && onDelete(record)}
                    okText="Yes"
                    cancelText="No"
                  >
                    <Button 
                      type="text" 
                      size="small" 
                      danger
                      icon={<RiDeleteBinLine size={14} />}
                    />
                  </Popconfirm>
                ) : (
                  <Button 
                    type="text" 
                    size="small" 
                    danger
                    icon={<RiDeleteBinLine size={14} />}
                    disabled
                  />
                )}
              </Tooltip>
            )}
          </Space>
        );
      }}
    </UserContext.Consumer>
  );
};

export default PermissionActionColumn; 