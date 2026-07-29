import React from "react";
import routes from "../../constants/routes";
import endpoints from "../../constants/endpoints";
import { UserContext } from "../../contexts/user";
import PageListing from "../../components/pageListing";
import blogs from "../../config/settings/blogs";


class Blog extends React.Component {
  render() {
    return (
      <PageListing
          pageHeader={{ 
            title: 'Blogs', 
            addButton: true, 
            addButtonLabel: 'Add a Blog',
            addButtonPermissions: ['blogs.create']
          }}
          listingOptions={{ showFilter: false, showSorter: false, showExport: false }}
          listingSettings={blogs}
          endpoints={{ getListing: endpoints.get_blogs }}
          routes={{ add: routes.ADDBLOG.path }}
          // permissions={{ view: roleAndPermissions.BlogManagement.view, create: roleAndPermissions.BlogManagement.create }}
        />
    );
  }
}

Blog.contextType = UserContext;
export default Blog;
