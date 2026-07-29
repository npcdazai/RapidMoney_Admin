import React from 'react';
import { UserContext } from '../contexts/user';

const PermissionChecker = ({ 
  children, 
  requiredPermissions = [], 
  fallback = null,
  requireAll = false 
}) => {
  return (
    <UserContext.Consumer>
      {(context) => {
        const { user } = context;
        
        // If no user or no roles, show fallback
        if (!user || !user.roles || user.roles.length === 0) {
          return fallback;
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

        // Check if user has required permissions
        const hasPermission = (requiredPerms) => {
          if (requiredPerms.includes('*')) {
            return true; // Super admin or wildcard permission
          }

          if (requireAll) {
            // User must have ALL required permissions
            return requiredPerms.every(perm => userPermissions.includes(perm));
          } else {
            // User must have AT LEAST ONE of the required permissions
            return requiredPerms.some(perm => userPermissions.includes(perm));
          }
        };

        // Debug logging (remove in production)
        if (requiredPermissions.length > 0) {
          console.log('PermissionChecker Debug:', {
            requiredPermissions,
            userPermissions,
            hasPermission: hasPermission(requiredPermissions)
          });
        }

        // Check permissions
        if (hasPermission(requiredPermissions)) {
          return children;
        }

        return fallback;
      }}
    </UserContext.Consumer>
  );
};

export default PermissionChecker; 