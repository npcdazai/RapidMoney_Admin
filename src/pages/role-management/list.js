import React from "react";
import endpoints from "../../constants/endpoints";
import routes from "../../constants/routes";
import { UserContext } from "../../contexts/user";
import PageListing from "../../components/pageListing";
import roleSettings from "../../config/settings/role";

class Roles extends React.Component {
  
  render() {
    return (
      <>
        <PageListing
          pageHeader={{ 
            title: 'Roles', 
            addButton: true, 
            addButtonLabel: 'Add Role',
            addButtonPermissions: ['roles.create']
          }}
          listingOptions={{ showFilter: false, showSorter: false, showExport: false }}
          listingSettings={roleSettings}
          endpoints={{ getListing: endpoints.get_roles }}
          routes={{ add: routes.ADD_ROLE.path }}
        />
      </>
    );
  }
}

Roles.contextType = UserContext;
export default Roles; 