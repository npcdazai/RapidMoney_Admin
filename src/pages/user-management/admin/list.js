import React from "react";
import endpoints from "../../../constants/endpoints";
import routes from "../../../constants/routes";
import { UserContext } from "../../../contexts/user";
// import roleAndPermissions from "../../../constants/permissions"
import PageListing from "../../../components/pageListing";
import userSettings from "../../../config/settings/user";

class Users extends React.Component {
  
  render() {
    return (
      <>
        <PageListing
          pageHeader={{ 
            title: 'Users', 
            addButton: true, 
            addButtonLabel: 'Add User',
            addButtonPermissions: ['users.create']
          }}
          listingOptions={{ showFilter: false, showSorter: false, showExport: false }}
          listingSettings={userSettings}
          endpoints={{ getListing: endpoints.get_user }}
          routes={{ add: routes.ADD_USER.path }}
          // permissions={{ view: roleAndPermissions.AdminUserManagement.view, create: roleAndPermissions.AdminUserManagement.create }}
        />
      </>
    );
  }
}

Users.contextType = UserContext;
export default Users;
